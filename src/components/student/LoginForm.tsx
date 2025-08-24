
import { motion } from "framer-motion";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

interface LoginFormProps {
  isLogin: boolean;
  onSubmit: (e: React.FormEvent) => void;
  showPassword: boolean;
  onTogglePassword: () => void;
  formData: FormData;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const LoginForm = ({ 
  isLogin, 
  onSubmit, 
  showPassword, 
  onTogglePassword, 
  formData, 
  onInputChange 
}: LoginFormProps) => {
  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {!isLogin && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.3 }}
          className="space-y-4"
        >
          <div className="space-y-2">
            <Label htmlFor="name" className="text-white font-medium">Full Name</Label>
            <motion.div whileFocus={{ scale: 1.02 }}>
              <Input 
                id="name" 
                value={formData.name}
                onChange={onInputChange}
                placeholder="Enter your full name" 
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-teal-400 focus:ring-teal-400/50 h-12 text-lg"
              />
            </motion.div>
          </div>
        </motion.div>
      )}
      
      <div className="space-y-2">
        <Label htmlFor="email" className="text-white font-medium">Email</Label>
        <motion.div whileFocus={{ scale: 1.02 }}>
          <Input 
            id="email" 
            type="email" 
            value={formData.email}
            onChange={onInputChange}
            placeholder="student@college.edu" 
            className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-teal-400 focus:ring-teal-400/50 h-12 text-lg"
          />
        </motion.div>
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="password" className="text-white font-medium">Password</Label>
        <div className="relative">
          <motion.div whileFocus={{ scale: 1.02 }}>
            <Input 
              id="password" 
              type={showPassword ? "text" : "password"}
              value={formData.password}
              onChange={onInputChange}
              placeholder="Enter password" 
              className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-teal-400 focus:ring-teal-400/50 h-12 text-lg pr-12"
            />
          </motion.div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            type="button"
            onClick={onTogglePassword}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </motion.button>
        </div>
      </div>

      {!isLogin && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="space-y-2"
        >
          <Label htmlFor="confirmPassword" className="text-white font-medium">Confirm Password</Label>
          <motion.div whileFocus={{ scale: 1.02 }}>
            <Input 
              id="confirmPassword" 
              type="password" 
              value={formData.confirmPassword}
              onChange={onInputChange}
              placeholder="Confirm password" 
              className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-teal-400 focus:ring-teal-400/50 h-12 text-lg"
            />
          </motion.div>
        </motion.div>
      )}

      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Button 
          type="submit"
          className="w-full bg-gradient-to-r from-teal-500 to-teal-700 hover:from-teal-600 hover:to-teal-800 text-white border-0 h-14 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
        >
          {isLogin ? "Access Dashboard" : "Join Community"}
        </Button>
      </motion.div>
    </form>
  );
};
