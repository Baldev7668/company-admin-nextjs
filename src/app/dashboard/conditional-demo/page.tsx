// UserAccess component import kar rahe hain
import UserAccess from "./UserAccess";

export default function Page() {
  return (
    <div className="p-6">

      <h1 className="mb-6 text-2xl font-bold">
        Conditional Rendering Demo
      </h1>

      {/* Interactive component */}
      <UserAccess />

    </div>
  );
}