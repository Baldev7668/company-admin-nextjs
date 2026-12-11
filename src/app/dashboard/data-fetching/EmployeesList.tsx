// Server Component mein async function use kar sakte hain

// Employee data ka structure
type Employee = {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
};

// API se employees fetch karne wala component
async function EmployeesList() {

// API request bhej rahe hain
const response = await fetch(
  "https://jsonplaceholder.typicode.com/users",
  {
    // Fresh data fetch karne ke liye
    cache: "no-store",
  }
);

// API response successful nahi hai toh error throw karo
if (!response.ok) {
  throw new Error("Failed to fetch employees");
}

// Response ko JSON mein convert karo
const employees: Employee[] = await response.json();

  return (
    <div className="grid gap-4 md:grid-cols-2">

      {/* Employees array ke har item ka card banega */}
      {employees.map((employee) => (

        <div
          key={employee.id}
          className="rounded-xl border bg-white p-5 shadow-sm"
        >

          {/* Employee name */}
          <h2 className="text-lg font-bold text-gray-800">
            {employee.name}
          </h2>

          {/* Employee email */}
          <p className="mt-2 text-sm text-gray-600">
            {employee.email}
          </p>

          {/* Employee phone */}
          <p className="mt-1 text-sm text-gray-600">
            {employee.phone}
          </p>

          {/* Employee website */}
          <p className="mt-1 text-sm text-blue-600">
            {employee.website}
          </p>

        </div>

      ))}

    </div>
  );
}

export default EmployeesList;