import { motion } from "framer-motion";
import cardImage from '@assets/card_1764366103634.png';



export function PayPairCard() {
  return (
    <div className="w-full perspective-1000 scale-140 origin-top">
      <motion.div 
        initial={{ rotateY: 10, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="relative rounded-2xl shadow-xl aspect-[1.58/1] flex flex-col justify-between"
      >
        
      </motion.div>
    </div>
  );
}
