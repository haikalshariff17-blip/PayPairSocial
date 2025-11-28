import { motion } from "framer-motion";

export function PayPairCard() {
  return (
    <div className="w-full max-w-md mx-auto perspective-1000">
      <motion.div 
        initial={{ rotateY: 10, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 text-white shadow-xl aspect-[1.58/1] p-6 flex flex-col justify-between"
      >
        {/* Abstract patterns */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-400/20 rounded-full translate-y-1/3 -translate-x-1/4 blur-xl pointer-events-none" />
        
        {/* Card Content */}
        <div className="flex justify-between items-start z-10">
          <div className="font-display font-bold text-lg tracking-wider">PayPair</div>
          <div className="text-white/80 font-mono">DEBIT</div>
        </div>

        <div className="z-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-6 bg-yellow-400/80 rounded flex overflow-hidden relative">
                <div className="w-1/2 h-full bg-red-400/80 absolute right-0 rounded-l-full mix-blend-multiply" />
            </div>
            <div className="w-6 h-6">
                {/* NFC icon */}
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-white/60">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                </svg>
            </div>
          </div>
          <div className="font-mono text-xl tracking-widest text-white/90 mb-2">
            •••• •••• •••• 4291
          </div>
          <div className="flex justify-between items-end">
            <div className="text-xs text-white/60 uppercase font-medium tracking-wider">
              Card Holder<br/>
              <span className="text-white text-sm normal-case">Alex Johnson</span>
            </div>
            <div className="text-xs text-white/60 uppercase font-medium tracking-wider">
              Exp<br/>
              <span className="text-white text-sm normal-case">12/28</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
