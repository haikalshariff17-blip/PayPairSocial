import { Navigation, TopBar } from "@/components/Navigation";
import { PayPairCard } from "@/components/PayPairCard";
import { Button } from "@/components/ui/button";
import { Send, ArrowDownLeft, Plus } from "lucide-react";
import { motion } from "framer-motion";

export default function Wallet() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <TopBar title="Wallet" />
      
      <div className="max-w-2xl mx-auto px-4 pt-6 space-y-8">
        
        {/* Card Section */}
        <section className="-mx-2 sm:mx-0">
          <PayPairCard />
          <div className="mt-6 text-center">
            <div className="text-sm text-gray-500 font-medium mb-1">Total Balance</div>
            <div className="font-display font-bold text-4xl text-gray-900 tracking-tight">$12,450.00</div>
            <div className="text-sm text-green-500 font-medium mt-1 flex items-center justify-center gap-1">
              <span>+$240.50 (1.9%)</span>
              <span className="bg-green-100 text-green-700 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase">Today</span>
            </div>
          </div>
        </section>

        {/* Actions */}
        <section className="flex gap-4">
          <Button className="flex-1 h-14 bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 rounded-2xl shadow-xs flex flex-col items-center justify-center gap-1">
            <Send className="w-5 h-5 text-blue-600" />
            <span className="text-xs font-semibold">Send</span>
          </Button>
          <Button className="flex-1 h-14 bg-white hover:bg-gray-50 text-gray-900 border border-gray-200 rounded-2xl shadow-xs flex flex-col items-center justify-center gap-1">
            <ArrowDownLeft className="w-5 h-5 text-blue-600" />
            <span className="text-xs font-semibold">Request</span>
          </Button>
        </section>

        {/* Buy USDC - Main Action */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button className="w-full h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl shadow-lg shadow-blue-600/20 flex items-center justify-between px-6 group">
            <div className="flex flex-col items-start">
              <span className="font-bold text-lg">Buy USDC</span>
              <span className="text-blue-100 text-xs font-medium">Zero fees for first time</span>
            </div>
            <div className="bg-white/20 rounded-full p-2 group-hover:bg-white/30 transition-colors">
              <Plus className="w-6 h-6" />
            </div>
          </Button>
        </motion.div>

        {/* Recent Transactions Preview (Optional, but requested to remove from card page in favor of dedicated page, keeping it minimal here if needed or just removing. Instructions said "This page should ONLY include Card, Send/Request, Buy". So I will omit the list here to strictly follow instructions.) */}
        
      </div>

      <Navigation />
    </div>
  );
}
