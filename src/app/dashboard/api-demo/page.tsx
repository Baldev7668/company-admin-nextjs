// API demo component import kar rahe hain
import UsersApiDemo from "./UsersApiDemo";

export default function Page() {
  return (
    <div className="p-6">

      <h1 className="mb-6 text-2xl font-bold">
        Next.js API Demo
      </h1>

      {/* API se users load karna */}
      <UsersApiDemo />

    </div>
  );
}