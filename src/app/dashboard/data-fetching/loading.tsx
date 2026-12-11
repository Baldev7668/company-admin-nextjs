// Ye UI tab show hogi jab page ka content load ho raha hoga

export default function Loading() {
  return (
    <div className="p-6">

      {/* Page heading ka loading placeholder */}
      <div className="mb-6 h-8 w-48 animate-pulse rounded bg-gray-200"></div>

      {/* Employee cards ke loading placeholders */}
      <div className="grid gap-4 md:grid-cols-2">

        {/* Pehla loading card */}
        <div className="rounded-xl border p-5">
          <div className="mb-3 h-5 w-40 animate-pulse rounded bg-gray-200"></div>
          <div className="mb-2 h-4 w-full animate-pulse rounded bg-gray-200"></div>
          <div className="h-4 w-32 animate-pulse rounded bg-gray-200"></div>
        </div>

        {/* Doosra loading card */}
        <div className="rounded-xl border p-5">
          <div className="mb-3 h-5 w-40 animate-pulse rounded bg-gray-200"></div>
          <div className="mb-2 h-4 w-full animate-pulse rounded bg-gray-200"></div>
          <div className="h-4 w-32 animate-pulse rounded bg-gray-200"></div>
        </div>

      </div>

      <p className="mt-5 text-sm text-gray-500">
        Loading employees...
      </p>

    </div>
  );
}