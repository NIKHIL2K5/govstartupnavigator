
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { CardHeader, CardTitle } from "@/components/ui/card";

interface LoginHeaderProps {
  isLogin: boolean;
}

export const LoginHeader = ({ isLogin }: LoginHeaderProps) => {
  return (
    <CardHeader className="text-center pb-4">
      <motion.div
        whileHover={{ scale: 1.1, rotateY: 180 }}
        transition={{ duration: 0.6 }}
        className="w-20 h-20 bg-gradient-to-r from-teal-400 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg"
      >
        <GraduationCap className="w-10 h-10 text-white" />
      </motion.div>
      <CardTitle className="text-3xl font-bold text-white mb-2">
        {isLogin ? "Student Portal" : "Join Our Community"}
      </CardTitle>
      <p className="text-white/80 text-lg">
        {isLogin ? "Access your learning dashboard" : "Start your journey with us"}
      </p>
    </CardHeader>
  );
};
