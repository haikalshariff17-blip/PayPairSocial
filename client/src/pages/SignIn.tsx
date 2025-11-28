import { motion } from "framer-motion";
import { useLocation } from "wouter";
import generatedImage from '@assets/generated_images/abstract_modern_fintech_background_with_blue_and_white_gradients.png';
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
          <div className="h-16 w-16 bg-blue-600 rounded-2xl shadow-lg shadow-blue-600/30 flex items-center justify-center mx-auto mb-6">
             <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
               <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
               <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
               <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
               <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
             </svg>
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
            onClick={() => setLocation("/home")}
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
