
import { motion } from "framer-motion";

interface AuthToggleProps {
  isLogin: boolean;
  onToggle: () => void;
}

export const AuthToggle = ({ isLogin, onToggle }: AuthToggleProps) => {
  return (
    <div className="text-center pt-6 border-t border-white/20">
      <p className="text-white/80">
        {isLogin ? "New to our platform? " : "Already have an account? "}
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={onToggle}
          className="text-teal-300 hover:text-teal-200 font-semibold underline"
        >
          {isLogin ? "Sign up" : "Sign in"}
        </motion.button>
      </p>
    </div>
  );
};
