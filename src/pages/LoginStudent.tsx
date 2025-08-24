
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Canvas } from "@react-three/fiber";
import { AnimatedTorus } from "@/components/student/AnimatedTorus";
import { LoginForm } from "@/components/student/LoginForm";
import { AuthToggle } from "@/components/student/AuthToggle";
import { LoginHeader } from "@/components/student/LoginHeader";
import { useStudentAuth } from "@/hooks/useStudentAuth";

const LoginStudent = () => {
  const {
    isLogin,
    setIsLogin,
    showPassword,
    setShowPassword,
    formData,
    handleSubmit,
    handleInputChange
  } = useStudentAuth();

  const togglePassword = () => setShowPassword(!showPassword);

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-900 via-teal-700 to-teal-500 flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <AnimatedTorus />
        </Canvas>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 50, rotateY: -30 }}
        animate={{ opacity: 1, y: 0, rotateY: 0 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="w-full max-w-md relative z-10"
      >
        <Link to="/" className="inline-flex items-center text-white hover:text-teal-200 mb-6 group">
          <motion.div whileHover={{ x: -5 }} className="flex items-center">
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
            Back to Home
          </motion.div>
        </Link>

        <motion.div whileHover={{ scale: 1.02 }} className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl shadow-2xl overflow-hidden">
          <Card className="bg-transparent border-0 shadow-none">
            <LoginHeader isLogin={isLogin} />
            
            <CardContent className="space-y-6 px-8 pb-8">
              <LoginForm 
                isLogin={isLogin} 
                onSubmit={handleSubmit}
                showPassword={showPassword}
                onTogglePassword={togglePassword}
                formData={formData}
                onInputChange={handleInputChange}
              />
              <AuthToggle isLogin={isLogin} onToggle={() => setIsLogin(!isLogin)} />
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default LoginStudent;
