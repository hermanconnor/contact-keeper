import { Outlet } from "react-router";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const AppLayout = () => {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default AppLayout;
