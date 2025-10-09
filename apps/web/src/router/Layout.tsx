import Footer from "@/components/footer/Footer";
import Navbar from "@/components/navbar/Navbar";
import { Outlet } from "react-router-dom";


export default function RootLayout() {
  return (
    <div className="min-h-dvh flex flex-col py-8 px-8">
      <Navbar />
      <main className="flex-1 flex items-stretch justify-center px-4">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
