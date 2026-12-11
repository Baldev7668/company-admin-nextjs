// Next.js optimized Image component
import Image from "next/image";

export default function EmployeeAvatar() {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">

      {/* Employee ki optimized profile image */}
      <Image
        src="https://dummyjson.com/icon/emilys/128"
        alt="Employee Emily profile photo"
        width={80}
        height={80}
        className="rounded-full"
      />

      {/* Employee details */}
      <div>
        <h2 className="font-semibold text-gray-900">
          Emily Johnson
        </h2>

        <p className="text-sm text-gray-500">
          Senior HR Manager
        </p>

        <p className="mt-1 text-xs text-green-600">
          Active Employee
        </p>
      </div>
    </div>
  );
}