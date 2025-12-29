import { motion } from "framer-motion";
import { useLocation } from "wouter";
import logo from '@assets/targeted_element_1767020564440.png';
import { Button } from "@/components/ui/button";

import paypairlogo from "@assets/paypairlogo.png";

export default function SignIn() {
  const [, setLocation] = useLocation();

  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center p-6 overflow-hidden bg-background">
      {/* Gradient background effect */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>
      <div className="z-10 w-full max-w-sm flex flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-12"
        >
          <div className="flex items-center justify-center mx-auto mb-8">
             <img src={logo} alt="PayPair Logo" className="w-96 h-auto" />
          </div>
          <p className="text-lg text-muted-foreground font-medium">Sign in to access the community.</p>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="w-full space-y-3"
        >
          <Button 
            onClick={() => setLocation("/wallet")}
            className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-bold text-base shadow-lg shadow-primary/20 transition-all active:scale-95"
          >
            Connect Wallet
          </Button>
          <Button 
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-secondary-border min-h-9 px-4 py-2 w-full h-14 hover:bg-secondary/80 text-foreground font-semibold bg-[#7d7d7dcc]"
          >
            Create an account
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
