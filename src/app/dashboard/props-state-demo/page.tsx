// Client component import kar rahe hain
import PropsStateDemo from "./PropsStateDemo";

export default function Page() {
  return (
    <div className="p-6">

      <h1 className="mb-6 text-2xl font-bold">
        Props and State Demo
      </h1>

      {/* Interactive component */}
      <PropsStateDemo />

    </div>
  );
}