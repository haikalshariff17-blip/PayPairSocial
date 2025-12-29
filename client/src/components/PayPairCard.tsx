import { motion } from "framer-motion";
import cardImage from '@assets/2_1767023715292.png';



export function PayPairCard() {
  return (
    <div className="w-full perspective-1000 scale-[1.5] origin-top mb-24 mt-8">
      <motion.div 
        initial={{ rotateY: 10, opacity: 0 }}
        animate={{ rotateY: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring" }}
        className="relative rounded-2xl shadow-xl aspect-[1.58/1] flex flex-col justify-between"
      >
        <img src={cardImage} alt="PayPair Card" className="w-full h-full object-contain rounded-2xl mt-[-39px] mb-[-39px] ml-[0px] mr-[0px] pl-[-1px] pr-[-1px]" />
      </motion.div>
    </div>
  );
}
