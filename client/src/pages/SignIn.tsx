import { motion } from "framer-motion";
import { useLocation } from "wouter";
import generatedImage from '@assets/generated_images/abstract_modern_fintech_background_with_blue_and_white_gradients.png';
import logo from '@assets/logo_1764366103620.png';
import { Button } from "@/components/ui/button";

export default function SignIn() {
  const [, setLocation] = useLocation();

  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center p-6 overflow-hidden bg-white">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img 
          src={generatedImage} 
          alt="Background" 
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-linear-to-b from-white/0 via-white/50 to-white" />
      </div>

      <div className="z-10 w-full max-w-sm flex flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-8"
        >
          <div className="flex items-center justify-center mx-auto mb-6">
             <img src={logo} alt="PayPair Logo" className="h-20 w-auto" />
          </div>
          <h1 className="font-display text-4xl font-bold text-gray-900 mb-2 tracking-tight">PayPair</h1>
          <p className="text-lg text-gray-600 font-medium">Sign in to access the community.</p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="w-full space-y-3"
        >
          <Button 
            onClick={() => setLocation("/wallet")}
            className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-base shadow-lg shadow-blue-600/20 transition-all active:scale-95"
          >
            Connect Wallet
          </Button>
          <Button 
            variant="ghost"
            className="w-full h-12 text-gray-500 hover:text-gray-800 font-medium"
          >
            Create an account
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
