"use client";

// Error component Client Component hona zaroori hai
import { useEffect } from "react";

// Next.js error object ka basic structure
type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

function ErrorPage({ error, reset }: ErrorProps) {

  // Error ko console mein log karenge
  useEffect(() => {
    console.error("Employees page error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[300px] flex-col items-center justify-center p-6">

      {/* Error heading */}
      <h2 className="text-2xl font-bold text-red-600">
        Something went wrong!
      </h2>

      {/* Error message */}
      <p className="mt-3 text-gray-600">
        Unable to load employees. Please try again.
      </p>

      {/* Retry button */}
      <button
        onClick={() => reset()}
        className="mt-5 rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
      >
        Try Again
      </button>

    </div>
  );
}

export default ErrorPage;