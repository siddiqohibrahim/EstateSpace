


import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

const BUCKET = "property-images";
const MAX_IMAGES = 8;
const MAX_FILE_SIZE = 10 * 1024 * 1024;

const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

const ALLOWED_ROLES = [
  "property-owner",
  "agent",
  "representative",
];

const ALLOWED_PURPOSES = ["buy", "rent"];

const ALLOWED_RENTAL_PERIODS = ["monthly", "yearly"];

const ALLOWED_PROPERTY_TYPES = [
  "house",
  "apartment",
  "mansion",
  "bungalow",
  "land",
  "commercial",
  "office",
  "other",
];

type UploadFile = {
  name: string;
  type: string;
  size: number;
};

type SessionFile = {
  path: string;
  type: string;
  size: number;
};

function validateImages(files: unknown[]) {
  if (files.length === 0 || files.length > MAX_IMAGES) {
    throw new Error("Please upload between 1 and 8 images.");
  }

  for (const file of files) {
    if (
      !file ||
      typeof file !== "object" ||
      !("name" in file) ||
      !("type" in file) ||
      !("size" in file)
    ) {
      throw new Error("Invalid image information.");
    }

    const image = file as UploadFile;

    if (
      typeof image.name !== "string" ||
      !image.name.trim() ||
      typeof image.type !== "string" ||
      typeof image.size !== "number"
    ) {
      throw new Error("Invalid image information.");
    }

    if (!ALLOWED_TYPES.includes(image.type)) {
      throw new Error("Only JPEG, PNG and WebP images are allowed.");
    }

    if (
      !Number.isSafeInteger(image.size) ||
      image.size <= 0 ||
      image.size > MAX_FILE_SIZE
    ) {
      throw new Error("Each image must be 10 MB or smaller.");
    }
  }
}

function isValidOptionalNumber(
  value: unknown,
  allowDecimal = false
) {
  if (value === null || value === undefined || value === "") {
    return true;
  }

  const number = Number(value);

  if (!Number.isFinite(number) || number < 0) {
    return false;
  }

  return allowDecimal || Number.isInteger(number);
}

function isValidSubmission(submission: any) {
  if (
    !submission ||
    typeof submission !== "object" ||
    Array.isArray(submission)
  ) {
    return false;
  }

  const requiredFields = [
    "full_name",
    "email",
    "phone",
    "property_name",
    "state",
    "city",
    "full_address",
    "description",
  ];

  const requiredFieldsValid = requiredFields.every(
    (field) =>
      typeof submission[field] === "string" &&
      submission[field].trim().length > 0
  );

  if (!requiredFieldsValid) {
    return false;
  }

  if (
    submission.full_name.length > 150 ||
    submission.email.length > 254 ||
    submission.phone.length > 30 ||
    submission.property_name.length > 200 ||
    submission.state.length > 100 ||
    submission.city.length > 100 ||
    submission.full_address.length > 500 ||
    submission.description.length > 10000
  ) {
    return false;
  }

  const email = submission.email.trim();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return false;
  }

  if (
    !ALLOWED_ROLES.includes(submission.submitter_role) ||
    !ALLOWED_PURPOSES.includes(submission.purpose) ||
    !ALLOWED_PROPERTY_TYPES.includes(submission.property_type)
  ) {
    return false;
  }

  if (submission.purpose === "rent") {
  if (!ALLOWED_RENTAL_PERIODS.includes(submission.rental_period)) {
    return false;
  }
}

if (
  submission.purpose === "buy" &&
  submission.rental_period != null &&
  submission.rental_period !== ""
) {
  return false;
}

  const price = Number(submission.price);

  if (
    !Number.isFinite(price) ||
    price <= 0
  ) {
    return false;
  }

  if (
    !isValidOptionalNumber(submission.bedrooms) ||
    !isValidOptionalNumber(submission.bathrooms) ||
    !isValidOptionalNumber(submission.property_size, true)
  ) {
    return false;
  }

  return true;
}

export default {
  fetch: withSupabase(
    { auth: ["publishable", "secret"] },
    async (req, ctx) => {
      try {
        if (req.method !== "POST") {
          return Response.json(
            { error: "Method not allowed." },
            { status: 405 }
          );
        }

        if (ctx.authMode !== "publishable") {
          return Response.json(
            { error: "Invalid request." },
            { status: 401 }
          );
        }

        const body = await req.json();

        if (
          !body ||
          typeof body !== "object" ||
          Array.isArray(body)
        ) {
          return Response.json(
            { error: "Invalid request." },
            { status: 400 }
          );
        }

        // =====================================
        // ACTION 1: CREATE UPLOAD SESSION
        // =====================================

        if (body.action === "create-upload-session") {
          if (!Array.isArray(body.files)) {
            return Response.json(
              { error: "Please provide your property images." },
              { status: 400 }
            );
          }

          try {
            validateImages(body.files);
          } catch (validationError) {
            return Response.json(
              {
                error:
                  validationError instanceof Error
                    ? validationError.message
                    : "Invalid images.",
              },
              { status: 400 }
            );
          }

          const files = body.files as UploadFile[];
          const submissionId = crypto.randomUUID();

          const extensions: Record<string, string> = {
            "image/jpeg": "jpg",
            "image/png": "png",
            "image/webp": "webp",
          };

          const sessionFiles: SessionFile[] = files.map((file) => {
            const extension = extensions[file.type];

            return {
              path: `${submissionId}/${crypto.randomUUID()}.${extension}`,
              type: file.type,
              size: file.size,
            };
          });

          // Save the upload session before creating upload tokens.

          const { error: sessionError } =
            await ctx.supabaseAdmin
              .from("property_upload_sessions")
              .insert({
                id: submissionId,
                files: sessionFiles,
                expires_at: new Date(
                  Date.now() + 2 * 60 * 60 * 1000
                ).toISOString(),
              });

          if (sessionError) {
            console.error("Upload session error:", sessionError);

            return Response.json(
              {
                error:
                  "Could not prepare image uploads. Please try again.",
              },
              { status: 500 }
            );
          }

          // Generate signed upload URLs.

          const uploads = await Promise.all(
            sessionFiles.map(async (file) => {
              const { data, error } =
                await ctx.supabaseAdmin.storage
                  .from(BUCKET)
                  .createSignedUploadUrl(file.path);

              if (error || !data) {
                throw error || new Error("Could not create upload URL.");
              }

              return {
                path: file.path,
                token: data.token,
              };
            })
          );

          return Response.json({
            submissionId,
            uploads,
          });
        }

        // =====================================
        // ACTION 2: FINALIZE PROPERTY SUBMISSION
        // =====================================

        if (body.action === "finalize") {
          const { submissionId, submission } = body;

          if (
            typeof submissionId !== "string" ||
            !submission ||
            typeof submission !== "object" ||
            Array.isArray(submission)
          ) {
            return Response.json(
              { error: "Invalid submission details." },
              { status: 400 }
            );
          }

          if (!isValidSubmission(submission)) {
            return Response.json(
              { error: "Please provide valid property details." },
              { status: 400 }
            );
          }

          // Find the upload session.

          const { data: session, error: sessionError } =
            await ctx.supabaseAdmin
              .from("property_upload_sessions")
              .select("*")
              .eq("id", submissionId)
              .single();

          if (sessionError || !session) {
            return Response.json(
              { error: "Upload session not found." },
              { status: 400 }
            );
          }

          if (
            new Date(session.expires_at).getTime() < Date.now()
          ) {
            return Response.json(
              {
                error:
                  "Your image upload session has expired. Please try again.",
              },
              { status: 400 }
            );
          }

          if (session.consumed_at) {
            return Response.json(
              {
                error:
                  "This upload session has already been used. Please try again.",
              },
              { status: 409 }
            );
          }

          const sessionFiles = session.files as SessionFile[];

          if (
            !Array.isArray(sessionFiles) ||
            sessionFiles.length === 0 ||
            sessionFiles.length > MAX_IMAGES
          ) {
            return Response.json(
              { error: "Invalid image session." },
              { status: 400 }
            );
          }

          // Verify every uploaded image.

          for (const file of sessionFiles) {
            if (
              typeof file.path !== "string" ||
              !file.path.startsWith(`${submissionId}/`) ||
              !ALLOWED_TYPES.includes(file.type) ||
              !Number.isSafeInteger(file.size) ||
              file.size <= 0 ||
              file.size > MAX_FILE_SIZE
            ) {
              return Response.json(
                { error: "Invalid image session." },
                { status: 400 }
              );
            }

            const { data: storedFile, error: fileError } =
              await ctx.supabaseAdmin.storage
                .from(BUCKET)
                .info(file.path);

            if (
              fileError ||
              !storedFile ||
              storedFile.size !== file.size ||
              storedFile.size > MAX_FILE_SIZE ||
              storedFile.contentType !== file.type ||
              !ALLOWED_TYPES.includes(storedFile.contentType)
            ) {
              return Response.json(
                {
                  error:
                    "One or more property images are missing or invalid.",
                },
                { status: 400 }
              );
            }
          }

          // Claim the session so it cannot be reused.

          const { data: claimedSession, error: claimError } =
            await ctx.supabaseAdmin
              .from("property_upload_sessions")
              .update({
                consumed_at: new Date().toISOString(),
              })
              .eq("id", submissionId)
              .is("consumed_at", null)
              .select("id")
              .maybeSingle();

          if (claimError || !claimedSession) {
            return Response.json(
              {
                error:
                  "This upload session has already been used. Please try again.",
              },
              { status: 409 }
            );
          }

          // Prepare the database record.
          // The server controls image paths and submission status.

          const propertySubmission = {
            full_name: submission.full_name.trim(),
            email: submission.email.trim().toLowerCase(),
            phone: submission.phone.trim(),
            submitter_role: submission.submitter_role,
            property_name: submission.property_name.trim(),
           purpose: submission.purpose,
            rental_period:
              submission.purpose === "rent"
                ? submission.rental_period
                : null,
            property_type: submission.property_type,
            price: Number(submission.price),
            state: submission.state.trim(),
            city: submission.city.trim(),
            full_address: submission.full_address.trim(),
            bedrooms:
              submission.bedrooms === "" ||
              submission.bedrooms == null
                ? null
                : Number(submission.bedrooms),
            bathrooms:
              submission.bathrooms === "" ||
              submission.bathrooms == null
                ? null
                : Number(submission.bathrooms),
            property_size:
              submission.property_size === "" ||
              submission.property_size == null
                ? null
                : String(submission.property_size),
            description: submission.description.trim(),
            image_urls: sessionFiles.map((file) => file.path),
            status: "pending",
          };

          const { data: savedProperty, error: insertError } =
            await ctx.supabaseAdmin
              .from("property_submissions")
              .insert(propertySubmission)
              .select("id")
              .single();

          if (insertError) {
            console.error(
              "Property database insert error:",
              insertError
            );

            // Allow a retry if the database insert failed.

            await ctx.supabaseAdmin
              .from("property_upload_sessions")
              .update({ consumed_at: null })
              .eq("id", submissionId);

            return Response.json(
              {
                error:
                  "Could not save your property. Please try again.",
              },
              { status: 500 }
            );
          }

          return Response.json({
            message:
              "Your property has been submitted successfully.",
            submissionId: savedProperty.id,
          });
        }

        // =====================================
        // INVALID ACTION
        // =====================================

        return Response.json(
          { error: "Invalid action." },
          { status: 400 }
        );

      } catch (error) {
        console.error("Property function error:", error);

        return Response.json(
          { error: "Something went wrong. Please try again." },
          { status: 500 }
        );
      }
    }
  ),
};
