// EmployeePreview component ko employee ka data Props se milega

// Employee ke Props ka structure
type EmployeePreviewProps = {
  name: string;
  role: string;
};

// Reusable Employee Preview component
function EmployeePreview({ name, role }: EmployeePreviewProps) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">

      {/* Employee name */}
      <h2 className="text-xl font-bold text-gray-800">
        {name || "Employee Name"}
      </h2>

      {/* Employee role */}
      <p className="mt-2 text-gray-500">
        {role || "Employee Role"}
      </p>

    </div>
  );
}

export default EmployeePreview;