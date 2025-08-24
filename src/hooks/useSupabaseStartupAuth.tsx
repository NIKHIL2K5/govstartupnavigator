
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/hooks/useAuth";

interface FormData {
  name: string;
  startup: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export const useSupabaseStartupAuth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    startup: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const navigate = useNavigate();
  const { signIn, signUp } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate that email ends with "org.in" for startup access
    if (!formData.email.toLowerCase().endsWith('org.in')) {
      toast.error("Only official organization emails ending with 'org.in' are allowed!");
      return;
    }

    if (!isLogin && formData.password !== formData.confirmPassword) {
      toast.error("Passwords don't match!");
      return;
    }

    try {
      if (isLogin) {
        const { error } = await signIn(formData.email, formData.password);
        if (error) {
          if (error.message.includes('Invalid login credentials')) {
            toast.error("Invalid email or password. Please check your credentials.");
          } else {
            toast.error(error.message || "Login failed. Please try again.");
          }
          return;
        }
        toast.success("Welcome back!");
        setTimeout(() => {
          navigate("/dashboard/startup");
        }, 1000);
      } else {
        const { error } = await signUp(formData.email, formData.password, formData.name || formData.startup, 'startup');
        if (error) {
          if (error.message.includes('User already registered')) {
            toast.error("This email is already registered. Please sign in instead.");
            setIsLogin(true);
          } else {
            toast.error(error.message || "Registration failed. Please try again.");
          }
          return;
        }
        // Success message is handled in the signUp function
        toast.success("Account created successfully! You can now sign in.");
        setIsLogin(true);
      }
    } catch (error) {
      console.error('Auth error:', error);
      toast.error("An unexpected error occurred. Please try again.");
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    });
  };

  return {
    isLogin,
    setIsLogin,
    showPassword,
    setShowPassword,
    formData,
    handleSubmit,
    handleInputChange
  };
};
