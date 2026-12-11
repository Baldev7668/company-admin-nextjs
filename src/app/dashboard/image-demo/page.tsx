import EmployeeAvatar from "@/components/users/EmployeeAvatar";

export default function ImageDemoPage() {
  return (
    <div className="space-y-6 p-6">

      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Image Optimization
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Employee profile image using Next.js Image.
        </p>
      </div>

      {/* Reusable employee avatar component */}
      <EmployeeAvatar />

    </div>
  );
}