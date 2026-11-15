


import "@supabase/functions-js/edge-runtime.d.ts";
import { withSupabase } from "@supabase/server";

const PRIVATE_BUCKET = "property-images";
const PUBLIC_BUCKET = "published-property-images";

const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
];

function createSlug(name: string, id: number) {
  const cleanName = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `${cleanName || "property"}-${id}`;
}

function getImageType(path: string, blobType: string) {
  if (ALLOWED_IMAGE_TYPES.includes(blobType)) {
    return blobType;
  }

  const extension = path.split(".").pop()?.toLowerCase();

  const types: Record<string, string> = {
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    png: "image/png",
    webp: "image/webp",
  };

  return types[extension || ""] || null;
}

async function removePublishedAssets(
  supabaseAdmin: any,
  paths: string[],
): Promise<string | null> {
  const uniquePaths = [...new Set(paths)].filter(
    (path) => typeof path === "string" && path.trim(),
  );

  if (!uniquePaths.length) return null;

  const { error } = await supabaseAdmin.storage
    .from(PUBLIC_BUCKET)
    .remove(uniquePaths);

  if (error) {
    console.error("Published image cleanup error:", error);
    return error.message;
  }

  return null;
}

export default {
  fetch: withSupabase(
    { auth: "user" },
    async (req, ctx) => {
      let copiedImagePaths: string[] = [];

      try {
        if (req.method !== "POST") {
          return Response.json(
            { error: "Method not allowed." },
            { status: 405 },
          );
        }

        const userId = ctx.userClaims?.id;

        if (!userId) {
          return Response.json(
            { error: "Authentication required." },
            { status: 401 },
          );
        }

        const body = await req.json();

        if (!body || typeof body.action !== "string") {
          return Response.json(
            { error: "A valid action is required." },
            { status: 400 },
          );
        }

        // Verify administrator access for EVERY action.
        const { data: admin, error: adminError } =
          await ctx.supabaseAdmin
            .from("admin_users")
            .select("user_id")
            .eq("user_id", userId)
            .maybeSingle();

        if (adminError) {
          console.error("Admin verification error:", adminError);

          return Response.json(
            { error: "Could not verify administrator access." },
            { status: 500 },
          );
        }

        if (!admin) {
          return Response.json(
            { error: "You are not authorized to access this area." },
            { status: 403 },
          );
        }

        // ACTION 1: Verify administrator.
        if (body.action === "check-admin") {
          return Response.json({
            authorized: true,
            message: "Administrator access verified.",
          });
        }

        // ACTION 2: Retrieve submissions and publication status.
        if (body.action === "list-submissions") {
          const { data: submissions, error } =
            await ctx.supabaseAdmin
              .from("property_submissions")
              .select("*")
              .order("created_at", { ascending: false });

          if (error) {
            console.error("Submission retrieval error:", error);

            return Response.json(
              { error: "Could not retrieve property submissions." },
              { status: 500 },
            );
          }

          const { data: publicProperties, error: publicPropertiesError } =
            await ctx.supabaseAdmin
              .from("properties")
              .select("slug, is_published");

          if (publicPropertiesError) {
            console.error(
              "Public property status retrieval error:",
              publicPropertiesError,
            );

            return Response.json(
              { error: "Could not retrieve property publication status." },
              { status: 500 },
            );
          }

          const propertiesBySlug = new Map<string, any>(
            (publicProperties || []).map((property: any) => [
              property.slug,
              property,
            ]),
          );

          const submissionsWithImages = await Promise.all(
            (submissions || []).map(async (submission: any) => {
              const imagePaths = Array.isArray(submission.image_urls)
                ? submission.image_urls
                : [];

              const images = await Promise.all(
                imagePaths.map(async (path: string) => {
                  if (typeof path !== "string" || !path.trim()) {
                    return null;
                  }

                  const { data, error: imageError } =
                    await ctx.supabaseAdmin.storage
                      .from(PRIVATE_BUCKET)
                      .createSignedUrl(path, 3600);

                  if (imageError) {
                    console.error("Image URL error:", imageError);

                    return {
                      path,
                      url: null,
                    };
                  }

                  return {
                    path,
                    url: data.signedUrl,
                  };
                }),
              );

              const propertySlug = createSlug(
                submission.property_name,
                submission.id,
              );

              const publicProperty = propertiesBySlug.get(propertySlug);

              return {
                ...submission,

                property_exists:
                  submission.status === "approved"
                    ? Boolean(publicProperty)
                    : null,

                is_published:
                  submission.status === "approved"
                    ? publicProperty?.is_published ?? false
                    : null,

                images: images.filter(Boolean),
              };
            }),
          );

          return Response.json({
            success: true,
            submissions: submissionsWithImages,
          });
        }

        // ACTION 3: Unpublish an approved property.
        if (body.action === "unpublish-property") {
          const submissionId = Number(body.submissionId);

          if (!Number.isSafeInteger(submissionId) || submissionId < 1) {
            return Response.json(
              { error: "A valid submission ID is required." },
              { status: 400 },
            );
          }

          const { data: submission, error: submissionError } =
            await ctx.supabaseAdmin
              .from("property_submissions")
              .select("id, property_name")
              .eq("id", submissionId)
              .eq("status", "approved")
              .maybeSingle();

          if (submissionError || !submission) {
            return Response.json(
              { error: "Approved property submission not found." },
              { status: submissionError ? 500 : 404 },
            );
          }

          const slug = createSlug(
            submission.property_name,
            submission.id,
          );

          const { data: property, error: propertyError } =
            await ctx.supabaseAdmin
              .from("properties")
              .select("id, slug, is_published")
              .eq("slug", slug)
              .maybeSingle();

          if (propertyError || !property) {
            return Response.json(
              { error: "The public property listing could not be found." },
              { status: propertyError ? 500 : 404 },
            );
          }

          if (!property.is_published) {
            return Response.json({
              success: true,
              message: "This property has already been removed from the website.",
              property,
            });
          }

          const { data: updatedProperty, error: updateError } =
            await ctx.supabaseAdmin
              .from("properties")
              .update({ is_published: false })
              .eq("id", property.id)
              .select("id, slug, is_published")
              .single();

          if (updateError || !updatedProperty) {
            console.error("Property unpublishing error:", updateError);

            return Response.json(
              { error: "Could not remove this property from the website." },
              { status: 500 },
            );
          }

          return Response.json({
            success: true,
            message: "Property removed from the public website successfully.",
            property: updatedProperty,
          });
        }

        // ACTION 4: Republish an unpublished approved property.
        if (body.action === "republish-property") {
          const submissionId = Number(body.submissionId);

          if (!Number.isSafeInteger(submissionId) || submissionId < 1) {
            return Response.json(
              { error: "A valid submission ID is required." },
              { status: 400 },
            );
          }

          const { data: submission, error: submissionError } =
            await ctx.supabaseAdmin
              .from("property_submissions")
              .select("id, property_name")
              .eq("id", submissionId)
              .eq("status", "approved")
              .maybeSingle();

          if (submissionError || !submission) {
            return Response.json(
              { error: "Approved property submission not found." },
              { status: submissionError ? 500 : 404 },
            );
          }

          const slug = createSlug(
            submission.property_name,
            submission.id,
          );

          const { data: property, error: propertyError } =
            await ctx.supabaseAdmin
              .from("properties")
              .select("id, slug, is_published")
              .eq("slug", slug)
              .maybeSingle();

          if (propertyError || !property) {
            return Response.json(
              {
                error:
                  "The property cannot be found. It may have been permanently deleted.",
              },
              { status: propertyError ? 500 : 404 },
            );
          }

          if (property.is_published) {
            return Response.json({
              success: true,
              message: "This property is already published.",
              property,
            });
          }

          const { data: updatedProperty, error: updateError } =
            await ctx.supabaseAdmin
              .from("properties")
              .update({
                is_published: true,
                published_at: new Date().toISOString(),
              })
              .eq("id", property.id)
              .select("id, slug, is_published, published_at")
              .single();

          if (updateError || !updatedProperty) {
            console.error("Property republishing error:", updateError);

            return Response.json(
              { error: "Could not republish this property." },
              { status: 500 },
            );
          }

          return Response.json({
            success: true,
            message: "Property republished successfully.",
            property: updatedProperty,
          });
        }

        // ACTION 5: Permanently delete an unpublished public property.
        // The submission record and original private images are preserved.
        if (body.action === "delete-property-permanently") {
          const submissionId = Number(body.submissionId);

          if (!Number.isSafeInteger(submissionId) || submissionId < 1) {
            return Response.json(
              { error: "A valid submission ID is required." },
              { status: 400 },
            );
          }

          const { data: submission, error: submissionError } =
            await ctx.supabaseAdmin
              .from("property_submissions")
              .select("id, property_name")
              .eq("id", submissionId)
              .eq("status", "approved")
              .maybeSingle();

          if (submissionError || !submission) {
            return Response.json(
              { error: "Approved property submission not found." },
              { status: submissionError ? 500 : 404 },
            );
          }

          const slug = createSlug(
            submission.property_name,
            submission.id,
          );

          const { data: property, error: propertyError } =
            await ctx.supabaseAdmin
              .from("properties")
              .select(
                "id, slug, is_published, cover_image_path, gallery_image_paths",
              )
              .eq("slug", slug)
              .maybeSingle();

          if (propertyError) {
            console.error("Property lookup error:", propertyError);

            return Response.json(
              { error: "Could not retrieve the property." },
              { status: 500 },
            );
          }

          if (!property) {
            return Response.json(
              {
                error:
                  "This property has already been permanently deleted.",
              },
              { status: 404 },
            );
          }

          // Require unpublishing before permanent deletion.
          if (property.is_published) {
            return Response.json(
              {
                error:
                  "This property is still published. Remove it from the website before permanently deleting it.",
              },
              { status: 409 },
            );
          }

          const publishedImagePaths = [
            property.cover_image_path,
            ...(Array.isArray(property.gallery_image_paths)
              ? property.gallery_image_paths
              : []),
          ].filter(
            (path): path is string =>
              typeof path === "string" && path.trim().length > 0,
          );

          // Delete the public property database record.
          const { data: deletedProperty, error: deleteError } =
            await ctx.supabaseAdmin
              .from("properties")
              .delete()
              .eq("id", property.id)
              .select("id")
              .maybeSingle();

          if (deleteError) {
            console.error("Permanent property deletion error:", deleteError);

            return Response.json(
              { error: "Could not permanently delete this property." },
              { status: 500 },
            );
          }

          if (!deletedProperty) {
            return Response.json(
              { error: "The property could not be found for deletion." },
              { status: 404 },
            );
          }

          // Delete published image copies only.
          // Original private submission images are preserved.
          const cleanupError = await removePublishedAssets(
            ctx.supabaseAdmin,
            publishedImagePaths,
          );

          return Response.json({
            success: true,
            message: cleanupError
              ? "The public property was deleted, but some published images could not be removed. Please check the storage bucket."
              : "Property permanently deleted. Its submission history and original images have been preserved.",
            propertyId: deletedProperty.id,
            imageCleanupSuccessful: !cleanupError,
          });
        }

        // ACTION 6: Approve or reject a pending submission.
        if (body.action === "review-submission") {
          const submissionId = Number(body.submissionId);
          const status = body.status;

          if (!Number.isSafeInteger(submissionId) || submissionId < 1) {
            return Response.json(
              { error: "A valid submission ID is required." },
              { status: 400 },
            );
          }

          if (!["approved", "rejected"].includes(status)) {
            return Response.json(
              { error: "Status must be approved or rejected." },
              { status: 400 },
            );
          }

          const rejectionReason =
            typeof body.rejectionReason === "string"
              ? body.rejectionReason.trim()
              : "";

          if (status === "rejected" && !rejectionReason) {
            return Response.json(
              { error: "Please provide a rejection reason." },
              { status: 400 },
            );
          }

          if (rejectionReason.length > 1000) {
            return Response.json(
              { error: "The rejection reason is too long." },
              { status: 400 },
            );
          }

          // Retrieve the pending submission.
          const { data: submission, error: fetchError } =
            await ctx.supabaseAdmin
              .from("property_submissions")
              .select("*")
              .eq("id", submissionId)
              .eq("status", "pending")
              .maybeSingle();

          if (fetchError) {
            console.error("Submission lookup error:", fetchError);

            return Response.json(
              { error: "Could not retrieve this submission." },
              { status: 500 },
            );
          }

          if (!submission) {
            return Response.json(
              {
                error:
                  "Submission not found or it has already been reviewed.",
              },
              { status: 409 },
            );
          }

          // REJECTION: Keep the property private.
          if (status === "rejected") {
            const { data: updatedSubmission, error } =
              await ctx.supabaseAdmin
                .from("property_submissions")
                .update({
                  status: "rejected",
                  reviewed_at: new Date().toISOString(),
                  reviewed_by: userId,
                  rejection_reason: rejectionReason,
                })
                .eq("id", submissionId)
                .eq("status", "pending")
                .select(
                  "id, status, reviewed_at, reviewed_by, rejection_reason",
                )
                .maybeSingle();

            if (error) {
              console.error("Rejection error:", error);

              return Response.json(
                { error: "Could not reject this submission." },
                { status: 500 },
              );
            }

            if (!updatedSubmission) {
              return Response.json(
                { error: "This submission has already been reviewed." },
                { status: 409 },
              );
            }

            return Response.json({
              success: true,
              message: "Property submission rejected successfully.",
              submission: updatedSubmission,
            });
          }

          // APPROVAL: Validate the listing before publishing.
          const propertyName =
            typeof submission.property_name === "string"
              ? submission.property_name.trim()
              : "";

          const purpose = submission.purpose;
          const rentalPeriod = submission.rental_period;
          const price = Number(submission.price);

          if (
            !propertyName ||
            !["buy", "rent"].includes(purpose) ||
            !Number.isFinite(price) ||
            price < 0 ||
            !submission.property_type ||
            !submission.city ||
            !submission.state ||
            !submission.description
          ) {
            return Response.json(
              {
                error:
                  "This submission is missing required public listing information.",
              },
              { status: 400 },
            );
          }

          if (
            purpose === "rent" &&
            !["monthly", "yearly"].includes(rentalPeriod)
          ) {
            return Response.json(
              {
                error:
                  "This rental property must have a valid rental period.",
              },
              { status: 400 },
            );
          }

          if (purpose === "buy" && rentalPeriod) {
            return Response.json(
              {
                error:
                  "A property for sale cannot have a rental period.",
              },
              { status: 400 },
            );
          }

          const sourcePaths = Array.isArray(submission.image_urls)
            ? submission.image_urls
            : [];

          if (
            sourcePaths.length === 0 ||
            sourcePaths.length > 8 ||
            sourcePaths.some(
              (path: unknown) =>
                typeof path !== "string" ||
                !path.trim() ||
                path.startsWith("/") ||
                path.includes(".."),
            )
          ) {
            return Response.json(
              {
                error:
                  "This submission does not contain valid property images.",
              },
              { status: 400 },
            );
          }

          // Copy private images into the public bucket.
          const imageFolder =
            `submission-${submission.id}/${crypto.randomUUID()}`;

          for (let index = 0; index < sourcePaths.length; index++) {
            const sourcePath = sourcePaths[index];

            const { data: image, error: downloadError } =
              await ctx.supabaseAdmin.storage
                .from(PRIVATE_BUCKET)
                .download(sourcePath);

            if (downloadError || !image) {
              throw new Error(
                `Could not retrieve property image ${index + 1}.`,
              );
            }

            const contentType = getImageType(
              sourcePath,
              image.type,
            );

            if (!contentType || image.size > 10 * 1024 * 1024) {
              throw new Error(
                `Property image ${index + 1} has an unsupported format or size.`,
              );
            }

            const originalName =
              sourcePath.split("/").pop() || `image-${index + 1}`;

            const safeName = originalName.replace(
              /[^a-zA-Z0-9._-]/g,
              "-",
            );

            const destinationPath =
              `${imageFolder}/${index}-${safeName}`;

            const { error: uploadError } =
              await ctx.supabaseAdmin.storage
                .from(PUBLIC_BUCKET)
                .upload(destinationPath, image, {
                  contentType,
                  upsert: false,
                });

            if (uploadError) {
              throw new Error(
                `Could not publish property image ${index + 1}.`,
              );
            }

            copiedImagePaths.push(destinationPath);
          }

          // Create the public property listing.
          const slug = createSlug(propertyName, submission.id);

          const { data: publishedProperty, error: publishError } =
            await ctx.supabaseAdmin
              .from("properties")
              .insert({
                slug,
                name: propertyName,
                purpose,
                rental_period:
                  purpose === "rent" ? rentalPeriod : null,
                property_type: submission.property_type,
                price,
                state: submission.state,
                city: submission.city,
                bedrooms: submission.bedrooms,
                bathrooms: submission.bathrooms,
                property_size: submission.property_size,
                description: submission.description,
                features: [],
                cover_image_path: copiedImagePaths[0],
                gallery_image_paths: copiedImagePaths.slice(1),
                is_published: true,
                published_at: new Date().toISOString(),
              })
              .select("id, slug, name, purpose, rental_period")
              .single();

          if (publishError || !publishedProperty) {
            console.error("Public property creation error:", publishError);

            throw new Error(
              "Could not add this property to the public catalogue.",
            );
          }

          // Mark the private submission as approved only after publishing.
          const { data: updatedSubmission, error: approvalError } =
            await ctx.supabaseAdmin
              .from("property_submissions")
              .update({
                status: "approved",
                reviewed_at: new Date().toISOString(),
                reviewed_by: userId,
                rejection_reason: null,
              })
              .eq("id", submissionId)
              .eq("status", "pending")
              .select(
                "id, status, reviewed_at, reviewed_by, rejection_reason",
              )
              .maybeSingle();

          if (approvalError || !updatedSubmission) {
            console.error("Approval update error:", approvalError);

            // Roll back the public listing and copied images.
            const { error: deleteError } =
              await ctx.supabaseAdmin
                .from("properties")
                .delete()
                .eq("id", publishedProperty.id);

            if (deleteError) {
              console.error("Public listing rollback error:", deleteError);
            }

            await removePublishedAssets(
              ctx.supabaseAdmin,
              copiedImagePaths,
            );

            copiedImagePaths = [];

            throw new Error(
              "The property could not be marked as approved. Publication was rolled back.",
            );
          }

          return Response.json({
            success: true,
            message: "Property approved and published successfully.",
            submission: updatedSubmission,
            property: publishedProperty,
          });
        }

        return Response.json(
          { error: "Invalid action." },
          { status: 400 },
        );
      } catch (error) {
        console.error("Admin review function error:", error);

        // Clean up copied images if publishing failed.
        if (copiedImagePaths.length > 0) {
          await removePublishedAssets(
            ctx.supabaseAdmin,
            copiedImagePaths,
          );
        }

        return Response.json(
          {
            error:
              error instanceof Error
                ? error.message
                : "Something went wrong. Please try again.",
          },
          { status: 500 },
        );
      }
    },
  ),
};
