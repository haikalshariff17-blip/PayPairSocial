import { motion } from "framer-motion";
import cardImage from '@assets/card_1764366103634.png';

import card_2 from "@assets/card 2.png";

export function PayPairCard() {
  return (
    <div className="w-full perspective-1000 scale-200 origin-top">
      <motion.div 
        initial={{ rotateY: 10, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="relative rounded-2xl shadow-xl aspect-[1.58/1] flex flex-col justify-between"
      >
        <img src={card_2} alt="PayPair Card" className="w-full h-full object-contain rounded-2xl" />
      </motion.div>
    </div>
  );
}
