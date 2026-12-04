import { Outlet } from "react-router";
import { Header } from "@/components/navbar/Header";
import Footer from "@/components/Footer";

const AppLayout = () => {
  return (
    <div className="flex min-h-dvh flex-col bg-slate-50 text-slate-900">
      <Header />

      <main className="mx-auto w-full flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default AppLayout;
