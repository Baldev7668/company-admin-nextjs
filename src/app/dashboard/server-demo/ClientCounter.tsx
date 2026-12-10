
// Ye directive component ko Client Component banata hai
"use client";

// React ka useState hook import kar rahe hain
import { useState } from "react";

export default function ClientCounter() {

  // count ki initial value 0 hai
  const [count, setCount] = useState(0);

  return (
    <div className="mt-8 rounded-xl bg-white p-6 shadow">

      {/* Component heading */}
      <h2 className="text-xl font-bold text-gray-800">
        Employee Counter
      </h2>

      {/* Current employee count */}
      <p className="my-5 text-4xl font-bold text-blue-600">
        {count}
      </p>

      {/* Buttons */}
      <div className="flex gap-3">

        {/* Count increase */}
        <button
          onClick={() => setCount(count + 1)}
          className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700"
        >
          Increase
        </button>

        {/* Count decrease */}
        <button
          onClick={() => setCount(count - 1)}
          disabled={count === 0}
          className="rounded-lg bg-red-600 px-5 py-2 text-white hover:bg-red-700 disabled:opacity-50"
        >
          Decrease
        </button>

        {/* Count reset */}
        <button
          onClick={() => setCount(0)}
          className="rounded-lg bg-gray-600 px-5 py-2 text-white hover:bg-gray-700"
        >
          Reset
        </button>

      </div>

    </div>
  );
}
