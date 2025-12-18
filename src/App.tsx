// src/App.tsx
import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation";
import AuthModal from "./components/AuthModal";
import Homepage from "./pages/Homepage";
import CompanyDetail from "./pages/CompanyDetail";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";
import Feedback from "./pages/Feedback";
import About from "./pages/About";
import NotFound from "./pages/NotFound";
import { AuthProvider } from "@/context/AuthContext";

const queryClient = new QueryClient();

const App = () => {
  const [authModal, setAuthModal] = useState<{
    isOpen: boolean;
    mode: "login" | "signup";
  }>({
    isOpen: false,
    mode: "login",
  });

  const handleLoginClick = () => {
    setAuthModal({ isOpen: true, mode: "login" });
  };

  const handleSignupClick = () => {
    setAuthModal({ isOpen: true, mode: "signup" });
  };

  const handleAuthClose = () => {
    setAuthModal({ isOpen: false, mode: "login" });
  };

  return (
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
              <Navigation
                onLoginClick={handleLoginClick}
                onSignupClick={handleSignupClick}
              />
              <Routes>
                <Route path="/" element={<Homepage />} />
                <Route
                  path="/company/:companyId"
                  element={<CompanyDetail />}
                />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/feedback" element={<Feedback />} />
                <Route path="/about" element={<About />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
              <AuthModal
                isOpen={authModal.isOpen}
                onClose={handleAuthClose}
                mode={authModal.mode}
              />
            </div>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </AuthProvider>
  );
};

export default App;
