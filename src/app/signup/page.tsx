// Signup form component import kar rahe hain
import SignupForm from "@/components/auth/SignupForm";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-5">

      {/* Signup form display karna */}
      <SignupForm />

    </div>
  );
}