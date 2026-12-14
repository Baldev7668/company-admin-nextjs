
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/layout/Sidebar";

// Dashboard ke andar aane wale sabhi pages ka common layout
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Top Navbar - har dashboard route par dikhega */}
      <Navbar />

      <div className="mx-auto flex max-w-[1600px] flex-col md:flex-row">

        {/* Left Sidebar - dashboard navigation */}
        <Sidebar />

        {/* Current route ka page content yahan render hoga */}
        <main className="min-w-0 flex-1 p-5 sm:p-8">
          {children}
        </main>

      </div>
    </div>
  );
}
