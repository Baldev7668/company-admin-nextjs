
"use client";

import { useMemo, useState } from "react";

// Document ke possible approval statuses.
type DocumentStatus = "Pending" | "Approved" | "Rejected";

// Ek company document ka data structure.
type CompanyDocument = {
  id: number;
  name: string;
  employee: string;
  category: string;
  uploadedAt: string;
  status: DocumentStatus;
};

// Demo documents.
// Real company project mein ye data database/API se aayega.
const initialDocuments: CompanyDocument[] = [
  {
    id: 1,
    name: "Aadhaar Card",
    employee: "Rahul Sharma",
    category: "Identity Proof",
    uploadedAt: "2026-12-01",
    status: "Approved",
  },
  {
    id: 2,
    name: "PAN Card",
    employee: "Amit Verma",
    category: "Identity Proof",
    uploadedAt: "2026-12-03",
    status: "Pending",
  },
  {
    id: 3,
    name: "Salary Slip",
    employee: "Priya Singh",
    category: "Financial",
    uploadedAt: "2026-12-04",
    status: "Pending",
  },
  {
    id: 4,
    name: "Bank Statement",
    employee: "Neha Gupta",
    category: "Financial",
    uploadedAt: "2026-12-05",
    status: "Rejected",
  },
  {
    id: 5,
    name: "Passport",
    employee: "Rohit Kumar",
    category: "Identity Proof",
    uploadedAt: "2026-12-06",
    status: "Approved",
  },
  {
    id: 6,
    name: "Employment Agreement",
    employee: "Anjali Mehta",
    category: "Employment",
    uploadedAt: "2026-12-08",
    status: "Pending",
  },
];

// Status ke according badge ka design.
function getStatusClasses(status: DocumentStatus) {
  switch (status) {
    case "Approved":
      return "bg-green-100 text-green-700";

    case "Rejected":
      return "bg-red-100 text-red-700";

    case "Pending":
      return "bg-yellow-100 text-yellow-800";
  }
}

export default function DocumentsManagement() {
  // Documents ki current list.
  const [documents, setDocuments] = useState(initialDocuments);

  // Search aur filter ki states.
  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  // Preview ke liye selected document.
  const [selectedDocument, setSelectedDocument] =
    useState<CompanyDocument | null>(null);

  // Success message.
  const [message, setMessage] = useState("");

  // Total, approved, pending aur rejected documents count.
  const documentStats = useMemo(() => {
    return {
      total: documents.length,
      approved: documents.filter(
        (document) => document.status === "Approved"
      ).length,
      pending: documents.filter(
        (document) => document.status === "Pending"
      ).length,
      rejected: documents.filter(
        (document) => document.status === "Rejected"
      ).length,
    };
  }, [documents]);

  // Search aur selected status ke according documents filter karo.
  const filteredDocuments = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    return documents.filter((document) => {
      const matchesSearch =
        document.name.toLowerCase().includes(searchText) ||
        document.employee.toLowerCase().includes(searchText) ||
        document.category.toLowerCase().includes(searchText);

      const matchesStatus =
        selectedStatus === "All" ||
        document.status === selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }, [documents, search, selectedStatus]);

  // Document ka status update karo.
  const handleStatusChange = (
    id: number,
    newStatus: DocumentStatus
  ) => {
    setDocuments((previousDocuments) =>
      previousDocuments.map((document) =>
        document.id === id
          ? { ...document, status: newStatus }
          : document
      )
    );

    setMessage(`Document marked as ${newStatus}.`);

    // Preview open hai to uska status bhi update karo.
    setSelectedDocument((previousDocument) =>
      previousDocument?.id === id
        ? { ...previousDocument, status: newStatus }
        : previousDocument
    );
  };

  // Document delete karo.
  const handleDelete = (id: number) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this document?"
    );

    if (!confirmed) return;

    setDocuments((previousDocuments) =>
      previousDocuments.filter((document) => document.id !== id)
    );

    setSelectedDocument((previousDocument) =>
      previousDocument?.id === id ? null : previousDocument
    );

    setMessage("Document deleted successfully.");
  };

  return (
    <div className="space-y-6">

      {/* Document statistics cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Total Documents</p>
          <p className="mt-2 text-3xl font-bold text-gray-900">
            {documentStats.total}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Approved</p>
          <p className="mt-2 text-3xl font-bold text-green-600">
            {documentStats.approved}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Pending Review</p>
          <p className="mt-2 text-3xl font-bold text-yellow-600">
            {documentStats.pending}
          </p>
        </div>

        <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Rejected</p>
          <p className="mt-2 text-3xl font-bold text-red-600">
            {documentStats.rejected}
          </p>
        </div>

      </section>

      {/* Search and filter section */}
      <section className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

        <div className="grid gap-4 md:grid-cols-2">

          <div>
            <label
              htmlFor="document-search"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Search Documents
            </label>

            <input
              id="document-search"
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, employee or category..."
              className="
                w-full rounded-lg border border-gray-300
                px-4 py-3 text-sm outline-none
                focus:border-blue-500 focus:ring-2 focus:ring-blue-100
              "
            />
          </div>

          <div>
            <label
              htmlFor="document-status"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Filter by Status
            </label>

            <select
              id="document-status"
              value={selectedStatus}
              onChange={(event) => setSelectedStatus(event.target.value)}
              className="
                w-full rounded-lg border border-gray-300
                bg-white px-4 py-3 text-sm outline-none
                focus:border-blue-500 focus:ring-2 focus:ring-blue-100
              "
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

        </div>
      </section>

      {/* Success message */}
      {message && (
        <div
          role="status"
          className="flex items-center justify-between rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700"
        >
          <span>{message}</span>

          <button
            type="button"
            onClick={() => setMessage("")}
            aria-label="Dismiss message"
            className="font-semibold"
          >
            ✕
          </button>
        </div>
      )}

      {/* Documents table */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

        <div className="border-b border-gray-200 p-5">
          <h2 className="text-lg font-semibold text-gray-900">
            Company Documents
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Showing {filteredDocuments.length} of {documents.length} documents.
          </p>
        </div>

        {filteredDocuments.length === 0 ? (
          <div className="p-10 text-center text-sm text-gray-500">
            No documents match your search or selected filter.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">

              <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                <tr>
                  <th className="px-5 py-4">Document</th>
                  <th className="px-5 py-4">Employee</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Uploaded</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">

                {filteredDocuments.map((document) => (
                  <tr
                    key={document.id}
                    className="transition hover:bg-gray-50"
                  >

                    <td className="whitespace-nowrap px-5 py-4">
                      <p className="font-semibold text-gray-900">
                        {document.name}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        DOC-{String(document.id).padStart(4, "0")}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                      {document.employee}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                      {document.category}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                      {new Date(
                        `${document.uploadedAt}T00:00:00`
                      ).toLocaleDateString("en-IN")}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(document.status)}`}
                      >
                        {document.status}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4">
                      <div className="flex flex-wrap items-center gap-3">

                        <button
                          type="button"
                          onClick={() => setSelectedDocument(document)}
                          className="font-medium text-blue-600 hover:text-blue-800"
                        >
                          View
                        </button>

                        {document.status === "Pending" && (
                          <>
                            <button
                              type="button"
                              onClick={() =>
                                handleStatusChange(document.id, "Approved")
                              }
                              className="font-medium text-green-600 hover:text-green-800"
                            >
                              Approve
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                handleStatusChange(document.id, "Rejected")
                              }
                              className="font-medium text-red-600 hover:text-red-800"
                            >
                              Reject
                            </button>
                          </>
                        )}

                        <button
                          type="button"
                          onClick={() => handleDelete(document.id)}
                          className="font-medium text-gray-500 hover:text-red-600"
                        >
                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

              </tbody>
            </table>
          </div>
        )}

      </section>

      {/* Selected document details modal */}
      {selectedDocument && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedDocument(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="document-modal-title"
            className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >

            <div className="flex items-center justify-between">
              <h2
                id="document-modal-title"
                className="text-xl font-bold text-gray-900"
              >
                Document Details
              </h2>

              <button
                type="button"
                onClick={() => setSelectedDocument(null)}
                aria-label="Close document details"
                className="rounded-lg px-3 py-1 text-xl text-gray-500 hover:bg-gray-100"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 space-y-4">

              <div>
                <p className="text-xs text-gray-500">Document Name</p>
                <p className="mt-1 font-semibold text-gray-900">
                  {selectedDocument.name}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Employee</p>
                <p className="mt-1 font-medium text-gray-900">
                  {selectedDocument.employee}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Category</p>
                <p className="mt-1 font-medium text-gray-900">
                  {selectedDocument.category}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Upload Date</p>
                <p className="mt-1 font-medium text-gray-900">
                  {new Date(
                    `${selectedDocument.uploadedAt}T00:00:00`
                  ).toLocaleDateString("en-IN")}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-500">Current Status</p>

                <span
                  className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${getStatusClasses(selectedDocument.status)}`}
                >
                  {selectedDocument.status}
                </span>
              </div>

            </div>

            {/* Pending document ke liye approval actions */}
            {selectedDocument.status === "Pending" && (
              <div className="mt-6 flex flex-wrap gap-3">

                <button
                  type="button"
                  onClick={() =>
                    handleStatusChange(selectedDocument.id, "Approved")
                  }
                  className="rounded-lg bg-green-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-green-700"
                >
                  Approve Document
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleStatusChange(selectedDocument.id, "Rejected")
                  }
                  className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-red-700"
                >
                  Reject Document
                </button>

              </div>
            )}

            <button
              type="button"
              onClick={() => setSelectedDocument(null)}
              className="mt-6 w-full rounded-lg border border-gray-300 px-4 py-2.5 font-medium text-gray-700 hover:bg-gray-50"
            >
              Close
            </button>

            <p className="mt-4 text-xs text-gray-400">
              Demo preview: original uploaded file is not connected yet.
            </p>

          </section>
        </div>
      )}

    </div>
  );
}
