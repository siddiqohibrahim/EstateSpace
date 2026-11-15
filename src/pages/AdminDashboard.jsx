

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabase";

function AdminDashboard() {
  const navigate = useNavigate();

  const [submissions, setSubmissions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [reviewingId, setReviewingId] = useState(null);
  const [removingId, setRemovingId] = useState(null);
  const [republishingId, setRepublishingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");
  const [rejectionId, setRejectionId] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    let isActive = true;

    const loadDashboard = async () => {
      try {
        const {
          data: { session },
          error: sessionError,
        } = await supabase.auth.getSession();

        if (sessionError || !session) {
          navigate("/admin/login", { replace: true });
          return;
        }

        const { data: verification, error: verificationError } =
          await supabase.functions.invoke("admin-property-review", {
            body: { action: "check-admin" },
          });

        if (verificationError || !verification?.authorized) {
          await supabase.auth.signOut();
          navigate("/admin/login", { replace: true });
          return;
        }

        const { data, error: submissionsError } =
          await supabase.functions.invoke("admin-property-review", {
            body: { action: "list-submissions" },
          });

        if (submissionsError) throw submissionsError;

        if (!data?.success) {
          throw new Error(
            data?.error || "Could not load property submissions."
          );
        }

        if (isActive) {
          setSubmissions(data.submissions || []);
        }
      } catch (err) {
        console.error("Dashboard error:", err);

        if (isActive) {
          setError(
            err.message || "Something went wrong while loading the dashboard."
          );
        }
      } finally {
        if (isActive) setIsLoading(false);
      }
    };

    loadDashboard();

    return () => {
      isActive = false;
    };
  }, [navigate]);

  const pendingCount = submissions.filter(
    (item) => item.status === "pending"
  ).length;

  const approvedCount = submissions.filter(
    (item) => item.status === "approved"
  ).length;

  const rejectedCount = submissions.filter(
    (item) => item.status === "rejected"
  ).length;

  const handleReview = async (submissionId, status, reason = "") => {
    setReviewingId(submissionId);
    setReviewError("");
    setReviewSuccess("");

    try {
      const { data, error } = await supabase.functions.invoke(
        "admin-property-review",
        {
          body: {
            action: "review-submission",
            submissionId,
            status,
            rejectionReason: reason,
          },
        }
      );

      if (error) throw error;

      if (!data?.success) {
        throw new Error(data?.error || "Property review failed.");
      }

      setSubmissions((previous) =>
        previous.map((property) =>
          property.id === submissionId
            ? {
                ...property,
                status,
                property_exists: status === "approved" ? true : null,
                is_published: status === "approved" ? true : null,
                rejection_reason: status === "rejected" ? reason : null,
              }
            : property
        )
      );

      setRejectionId(null);
      setRejectionReason("");
      setReviewSuccess(data.message || "Property review completed.");
    } catch (err) {
      setReviewError(err.message || "Something went wrong.");
    } finally {
      setReviewingId(null);
    }
  };

  const handleRemoveProperty = async (property) => {
    setRemovingId(property.id);
    setReviewError("");
    setReviewSuccess("");

    try {
      const { data, error } = await supabase.functions.invoke(
        "admin-property-review",
        {
          body: {
            action: "unpublish-property",
            submissionId: property.id,
          },
        }
      );

      if (error) throw error;

      if (!data?.success) {
        throw new Error(data?.error || "Could not remove this property.");
      }

      setSubmissions((previous) =>
        previous.map((item) =>
          item.id === property.id
            ? { ...item, property_exists: true, is_published: false }
            : item
        )
      );

      setReviewSuccess(data.message || "Property removed from the website.");
    } catch (err) {
      setReviewError(err.message || "Something went wrong.");
    } finally {
      setRemovingId(null);
    }
  };

  const handleRepublishProperty = async (property) => {
    setRepublishingId(property.id);
    setReviewError("");
    setReviewSuccess("");

    try {
      const { data, error } = await supabase.functions.invoke(
        "admin-property-review",
        {
          body: {
            action: "republish-property",
            submissionId: property.id,
          },
        }
      );

      if (error) throw error;

      if (!data?.success) {
        throw new Error(data?.error || "Could not republish this property.");
      }

      setSubmissions((previous) =>
        previous.map((item) =>
          item.id === property.id
            ? { ...item, property_exists: true, is_published: true }
            : item
        )
      );

      setReviewSuccess(data.message || "Property successfully republished.");
    } catch (err) {
      setReviewError(err.message || "Something went wrong.");
    } finally {
      setRepublishingId(null);
    }
  };

  const handlePermanentDelete = async (property) => {
    setDeletingId(property.id);
    setReviewError("");
    setReviewSuccess("");

    try {
      const { data, error } = await supabase.functions.invoke(
        "admin-property-review",
        {
          body: {
            action: "delete-property-permanently",
            submissionId: property.id,
          },
        }
      );

      if (error) throw error;

      if (!data?.success) {
        throw new Error(data?.error || "Could not delete this property.");
      }

      setSubmissions((previous) =>
        previous.map((item) =>
          item.id === property.id
            ? {
                ...item,
                property_exists: false,
                is_published: false,
              }
            : item
        )
      );

      setReviewSuccess(
        data.imageCleanupSuccessful === false
          ? `${data.message} Some published images may remain in storage and need cleanup.`
          : data.message
      );
    } catch (err) {
      setReviewError(err.message || "Something went wrong.");
    } finally {
      setDeletingId(null);
    }
  };

  const openConfirmation = (type, property) => {
    setReviewError("");
    setReviewSuccess("");
    setConfirmation({ type, property });
  };

  const handleConfirmation = async () => {
    if (!confirmation) return;

    const { type, property } = confirmation;

    setConfirmation(null);

    if (type === "remove") {
      await handleRemoveProperty(property);
    }

    if (type === "republish") {
      await handleRepublishProperty(property);
    }

    if (type === "delete") {
      await handlePermanentDelete(property);
    }
  };

  const confirmationContent = {
    remove: {
      title: "Remove Property",
      description:
        "This property will no longer appear on the public EstateSpace website. Its admin record and images will remain preserved, and you can republish it later.",
      button: "Remove Property",
      icon: "−",
      danger: false,
    },
    republish: {
      title: "Republish Property",
      description:
        "This will make the existing property listing visible on the public EstateSpace website again. Its existing record and images will be reused.",
      button: "Republish Property",
      icon: "↗",
      danger: false,
    },
    delete: {
      title: "Permanently Delete Property",
      description:
        "This action cannot be undone. The public listing and its published images will be deleted. The original submission record and private images will remain preserved.",
      button: "Delete Permanently",
      icon: "!",
      danger: true,
    },
  };

  if (isLoading) {
    return (
      <main className="min-h-screen bg-[#F8F8F5] flex items-center justify-center px-5">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-[#DCE7E1] border-t-[#173D35] rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#173D35] font-medium">
            Loading administrator dashboard...
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F8F5] px-5 py-10 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10">
          <p className="text-sm uppercase tracking-[0.2em] text-[#9B8058] mb-3">
            EstateSpace Administration
          </p>

          <h1 className="text-3xl sm:text-4xl font-semibold text-[#173D35]">
            Property Dashboard
          </h1>

          <p className="text-gray-600 mt-3">
            Review and manage property submissions.
          </p>
        </header>

        {/* SUCCESS NOTIFICATION */}
        {reviewSuccess && (
          <div
            role="status"
            className="flex items-start gap-4 bg-[#EDF5F0] border border-[#C9DED1] text-[#173D35] rounded-2xl p-5 mb-5 shadow-sm"
          >
            <div className="w-10 h-10 shrink-0 rounded-full bg-[#D7E9DC] flex items-center justify-center text-[#173D35] text-xl font-bold">
              ✓
            </div>

            <div className="flex-1 min-w-0">
              <p className="font-semibold">Action completed</p>
              <p className="text-sm text-[#48665A] mt-1 leading-relaxed">
                {reviewSuccess}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setReviewSuccess("")}
              aria-label="Dismiss success notification"
              className="text-[#48665A] hover:text-[#173D35] text-xl px-1"
            >
              ×
            </button>
          </div>
        )}

        {/* ERROR NOTIFICATION */}
        {reviewError && (
          <div
            role="alert"
            className="flex items-start gap-4 bg-[#FFF1EF] border border-[#F1D0CB] text-[#8D342B] rounded-2xl p-5 mb-5 shadow-sm"
          >
            <div className="w-10 h-10 shrink-0 rounded-full bg-[#F9DEDA] flex items-center justify-center font-bold text-lg">
              !
            </div>

            <div className="flex-1 min-w-0">
              <p className="font-semibold">Something went wrong</p>
              <p className="text-sm text-[#A34F46] mt-1 leading-relaxed">
                {reviewError}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setReviewError("")}
              aria-label="Dismiss error notification"
              className="text-[#A34F46] hover:text-[#8D342B] text-xl px-1"
            >
              ×
            </button>
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="bg-[#FFF1EF] border border-[#F1D0CB] text-[#8D342B] rounded-2xl p-5 mb-8"
          >
            {error}
          </div>
        )}

        {/* DASHBOARD STATISTICS */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <p className="text-gray-500 text-sm">Pending Review</p>
            <h2 className="text-3xl font-semibold text-[#173D35] mt-3">
              {pendingCount}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <p className="text-gray-500 text-sm">Approved Submissions</p>
            <h2 className="text-3xl font-semibold text-[#173D35] mt-3">
              {approvedCount}
            </h2>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <p className="text-gray-500 text-sm">Rejected</p>
            <h2 className="text-3xl font-semibold text-[#173D35] mt-3">
              {rejectedCount}
            </h2>
          </div>
        </section>

        {/* PROPERTY SUBMISSIONS */}
        <section className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
            <h2 className="text-xl font-semibold text-[#173D35]">
              Property Submissions
            </h2>

            <span className="text-sm text-gray-500">
              {submissions.length} total submissions
            </span>
          </div>

          {submissions.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-gray-600">
                No property submissions yet.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {submissions.map((property) => {
                const isDeleted =
                  property.status === "approved" &&
                  property.property_exists === false;

                const isRemoved =
                  property.status === "approved" &&
                  property.property_exists !== false &&
                  property.is_published === false;

                const isBusy =
                  reviewingId === property.id ||
                  removingId === property.id ||
                  republishingId === property.id ||
                  deletingId === property.id;

                return (
                  <article
                    key={property.id}
                    className={`border rounded-xl p-5 ${
                      isDeleted
                        ? "border-gray-200 bg-gray-50"
                        : "border-gray-100"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold text-[#173D35]">
                          {property.property_name}
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                          {property.city}, {property.state}
                        </p>

                        <p className="text-sm text-gray-600 mt-2">
                          Submitted by: {property.full_name}
                        </p>
                      </div>

                      <span
                        className={`text-sm px-3 py-1 rounded-full w-fit ${
                          isDeleted
                            ? "bg-gray-200 text-gray-700"
                            : isRemoved
                            ? "bg-amber-50 text-amber-800"
                            : property.status === "approved"
                            ? "bg-green-50 text-green-800"
                            : property.status === "rejected"
                            ? "bg-red-50 text-red-700"
                            : "bg-gray-100 text-gray-700"
                        }`}
                      >
                        {isDeleted
                          ? "Permanently Deleted"
                          : isRemoved
                          ? "Removed from Website"
                          : property.status}
                      </span>
                    </div>

                    <p className="text-sm text-gray-600 mt-4">
                      ₦{Number(property.price).toLocaleString("en-NG")}
                    </p>

                    <p className="text-sm text-gray-500 mt-2">
                      {property.property_type} · {property.purpose}
                    </p>

                    <p className="text-sm text-gray-600 mt-3">
                      {property.description}
                    </p>

                    {property.images?.length > 0 && (
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
                        {property.images.map((image, index) => (
                          <div key={`${property.id}-${index}`}>
                            {image.url ? (
                              <img
                                src={image.url}
                                alt={`${property.property_name} ${index + 1}`}
                                className="w-full h-32 object-cover rounded-lg"
                              />
                            ) : (
                              <div className="h-32 bg-gray-100 rounded-lg flex items-center justify-center text-xs text-gray-500">
                                Image unavailable
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {/* PENDING SUBMISSION ACTIONS */}
                    {property.status === "pending" && (
                      <div className="mt-6 border-t border-gray-100 pt-5">
                        <div className="flex flex-wrap gap-3">
                          <button
                            type="button"
                            onClick={() =>
                              handleReview(property.id, "approved")
                            }
                            disabled={isBusy}
                            className="bg-[#173D35] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#24594D] transition-colors disabled:opacity-50"
                          >
                            {reviewingId === property.id
                              ? "Processing..."
                              : "Approve Property"}
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setRejectionId(property.id);
                              setRejectionReason("");
                              setReviewError("");
                              setReviewSuccess("");
                            }}
                            disabled={isBusy}
                            className="border border-[#E4C7C3] text-[#9A4038] px-6 py-3 rounded-lg font-medium hover:bg-[#FFF5F3] transition-colors disabled:opacity-50"
                          >
                            Reject Property
                          </button>
                        </div>

                        {rejectionId === property.id && (
                          <div className="mt-5 bg-[#FAFAF7] border border-gray-100 rounded-xl p-5 space-y-3">
                            <label className="block text-sm font-medium text-[#173D35]">
                              Reason for rejecting this property
                            </label>

                            <textarea
                              value={rejectionReason}
                              onChange={(event) =>
                                setRejectionReason(event.target.value)
                              }
                              placeholder="Explain why this property cannot be approved..."
                              rows={4}
                              maxLength={1000}
                              className="w-full border border-gray-200 rounded-lg p-3 outline-none focus:border-[#173D35] bg-white"
                            />

                            <div className="flex flex-wrap gap-3">
                              <button
                                type="button"
                                onClick={() =>
                                  handleReview(
                                    property.id,
                                    "rejected",
                                    rejectionReason.trim()
                                  )
                                }
                                disabled={!rejectionReason.trim() || isBusy}
                                className="bg-[#963D35] text-white px-5 py-3 rounded-lg font-medium hover:bg-[#7F302A] disabled:opacity-50 transition-colors"
                              >
                                {reviewingId === property.id
                                  ? "Processing..."
                                  : "Confirm Rejection"}
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  setRejectionId(null);
                                  setRejectionReason("");
                                }}
                                className="border border-gray-300 text-gray-600 px-5 py-3 rounded-lg hover:bg-gray-100 transition-colors"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* APPROVED PROPERTY ACTIONS */}
                    {property.status === "approved" && (
                      <div className="mt-6 border-t border-gray-100 pt-5">
                        {isDeleted ? (
                          <p className="text-sm text-gray-600 bg-gray-100 rounded-lg p-4">
                            This public listing has been permanently deleted.
                            Its original submission and private images remain
                            preserved. It cannot be republished.
                          </p>
                        ) : (
                          <div className="flex flex-wrap gap-3">
                            {isRemoved ? (
                              <button
                                type="button"
                                onClick={() =>
                                  openConfirmation("republish", property)
                                }
                                disabled={isBusy}
                                className="bg-[#173D35] text-white px-6 py-3 rounded-lg font-medium hover:bg-[#24594D] transition-colors disabled:opacity-50"
                              >
                                {republishingId === property.id
                                  ? "Republishing..."
                                  : "Republish Property"}
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  openConfirmation("remove", property)
                                }
                                disabled={isBusy}
                                className="border border-[#D9BD8D] text-[#856638] px-6 py-3 rounded-lg font-medium hover:bg-[#FBF7EF] transition-colors disabled:opacity-50"
                              >
                                {removingId === property.id
                                  ? "Removing..."
                                  : "Remove Property"}
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() =>
                                openConfirmation("delete", property)
                              }
                              disabled={isBusy}
                              className="border border-[#E4C7C3] text-[#9A4038] px-6 py-3 rounded-lg font-medium hover:bg-[#FFF5F3] transition-colors disabled:opacity-50"
                            >
                              {deletingId === property.id
                                ? "Deleting..."
                                : "Delete Permanently"}
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* CUSTOM CONFIRMATION MODAL */}
      {confirmation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102B25]/60 backdrop-blur-sm px-4 py-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setConfirmation(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirmation-title"
            className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200"
          >
            <div
              className={`h-2 ${
                confirmation.type === "delete"
                  ? "bg-[#A13E35]"
                  : "bg-[#173D35]"
              }`}
            />

            <div className="p-6 sm:p-8">
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl font-semibold mb-5 ${
                  confirmation.type === "delete"
                    ? "bg-[#FCEBE8] text-[#A13E35]"
                    : confirmation.type === "remove"
                    ? "bg-[#F8F1E5] text-[#96733D]"
                    : "bg-[#EAF2EC] text-[#173D35]"
                }`}
              >
                {confirmationContent[confirmation.type].icon}
              </div>

              <p className="text-xs uppercase tracking-[0.18em] text-[#9B8058] font-semibold mb-2">
                EstateSpace Administration
              </p>

              <h2
                id="confirmation-title"
                className="text-2xl font-semibold text-[#173D35]"
              >
                {confirmationContent[confirmation.type].title}
              </h2>

              <p className="text-sm text-gray-600 leading-relaxed mt-3">
                {confirmationContent[confirmation.type].description}
              </p>

              <div className="mt-5 p-4 bg-[#F8F8F5] rounded-xl border border-gray-100">
                <p className="text-xs text-gray-500 mb-1">Selected property</p>
                <p className="font-semibold text-[#173D35]">
                  {confirmation.property.property_name}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {confirmation.property.city},{" "}
                  {confirmation.property.state}
                </p>
              </div>

              {confirmation.type === "delete" && (
                <p className="text-xs text-[#9A4038] mt-4 font-medium">
                  Please be certain. This operation cannot be reversed.
                </p>
              )}

              <div className="flex flex-col-reverse sm:flex-row gap-3 mt-7">
                <button
                  type="button"
                  onClick={() => setConfirmation(null)}
                  className="flex-1 border border-gray-200 text-gray-600 px-5 py-3 rounded-lg font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleConfirmation}
                  className={`flex-1 px-5 py-3 rounded-lg font-medium text-white transition-colors ${
                    confirmation.type === "delete"
                      ? "bg-[#A13E35] hover:bg-[#842F28]"
                      : "bg-[#173D35] hover:bg-[#24594D]"
                  }`}
                >
                  {confirmationContent[confirmation.type].button}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default AdminDashboard;
