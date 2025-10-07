import { JSX, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { I18nextProvider } from "react-i18next";
import i18n from "./i18n/config";
import { BrowserRouter } from "react-router-dom";
import { Routes, Route } from "react-router-dom";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import LandingPage from "@/pages/landingPage/LandingPage";
import NotFound from "./pages/notFound/NotFound";
import SignIn from "./pages/auth/SignIn";
import SignUp from "./pages/auth/SignUp";

const AppContent = (): JSX.Element => {
  return (
    <div className="min-h-dvh flex flex-col py-8 px-8">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          {/* <Route path="/board" element={<Board />} /> */} 
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

function App(): JSX.Element {
  const queryClient = new QueryClient();

  return (
    <I18nextProvider i18n={i18n}>
      <QueryClientProvider client={queryClient}>
        <AppContent />
      </QueryClientProvider>
    </I18nextProvider>
  );
}

export default App;
