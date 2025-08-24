
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UniversalAIChat } from "@/components/ai/UniversalAIChat";
import { EnhancedAIProvider } from "@/contexts/EnhancedAIContext";
import { AuthProvider } from "@/hooks/useAuth";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import Index from "./pages/Index";
import LoginStudentUpdated from "./pages/LoginStudentUpdated";
import LoginStartupUpdated from "./pages/LoginStartupUpdated";
import LoginOfficial from "./pages/LoginOfficial";
import DashboardStudent from "./pages/DashboardStudent";
import DashboardStartup from "./pages/DashboardStartup";
import DashboardOfficial from "./pages/DashboardOfficial";
import MyApplications from "./pages/MyApplications";
import ApplicationTracker from "./pages/ApplicationTracker";
import ProfileSettings from "./pages/ProfileSettings";
import StartupProfileCreator from "./pages/StartupProfileCreator";
import SchemeManager from "./pages/SchemeManager";
import StudentList from "./pages/StudentList";
import ChatbotPage from "./pages/ChatbotPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <EnhancedAIProvider>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/login/student" element={<LoginStudentUpdated />} />
              <Route path="/login/startup" element={<LoginStartupUpdated />} />
              <Route path="/login/official" element={<LoginOfficial />} />
              <Route 
                path="/dashboard/student" 
                element={
                  <ProtectedRoute requiredRole="student">
                    <DashboardStudent />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/dashboard/startup" 
                element={
                  <ProtectedRoute requireOrgEmail>
                    <DashboardStartup />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/dashboard/official" 
                element={
                  <ProtectedRoute requiredRole="official">
                    <DashboardOfficial />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/my-applications" 
                element={
                  <ProtectedRoute>
                    <MyApplications />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/application-tracker" 
                element={
                  <ProtectedRoute>
                    <ApplicationTracker />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/profile-settings" 
                element={
                  <ProtectedRoute>
                    <ProfileSettings />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/startup-profile" 
                element={
                  <ProtectedRoute>
                    <StartupProfileCreator />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/scheme-manager" 
                element={
                  <ProtectedRoute requiredRole="official">
                    <SchemeManager />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/student-list" 
                element={
                  <ProtectedRoute>
                    <StudentList />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/chatbot" 
                element={
                  <ProtectedRoute>
                    <ChatbotPage />
                  </ProtectedRoute>
                } 
              />
            </Routes>
            <UniversalAIChat />
          </EnhancedAIProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
