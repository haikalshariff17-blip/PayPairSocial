import { Navigation, TopBar } from "@/components/Navigation";
import { PayPairCard } from "@/components/PayPairCard";
import { Button } from "@/components/ui/button";
import { Send, ArrowDownLeft, ArrowLeftRight, Plus, QrCode } from "lucide-react";
import { motion } from "framer-motion";

export default function Wallet() {
  const actions = [
    { icon: QrCode, label: "Receive" },
    { icon: Send, label: "Send" },
    { icon: ArrowLeftRight, label: "Swap" },
    { icon: Plus, label: "Buy" },
  ];

  return (
    <div className="min-h-screen bg-background pb-24">
      <TopBar title="Wallet" />
      <div className="max-w-2xl mx-auto px-4 pt-6 space-y-8">
        
        {/* Card Section */}
        <section className="-mx-2 sm:mx-0">
          <PayPairCard />
          <div className="mt-8 text-center">
            <div className="text-lg text-muted-foreground font-medium mb-1">Total Balance</div>
            <div className="font-display font-bold text-6xl text-foreground tracking-tight mt-[15px] mb-[15px]">****</div>
            <div className="text-sm text-green-400 font-medium mt-2 flex items-center justify-center gap-1">
              <span className="text-[15px] mt-[-8px] mb-[-8px]">+$240.50 (1.9%)</span>
              <span className="bg-green-400/10 text-green-400 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase">Today</span>
            </div>
          </div>
        </section>

        {/* Main Primary Action */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button className="inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover-elevate active-elevate-2 border border-primary-border min-h-9 px-4 py-2 w-full h-14 hover:bg-primary/90 text-primary-foreground rounded-xl font-bold text-lg shadow-lg shadow-primary/20 bg-[#05090fe6]">
            Buy USDC
          </Button>
        </motion.div>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button variant="secondary" className="w-full h-14 bg-secondary hover:bg-secondary/80 text-foreground rounded-xl font-semibold text-lg">
            Deposit Crypto
          </Button>
        </motion.div>

        {/* Grid Actions */}
        <div className="grid grid-cols-4 gap-3">
          {actions.map((action, i) => (
            <motion.button
              key={action.label}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="w-16 h-16 rounded-3xl bg-secondary hover:bg-secondary/80 flex items-center justify-center text-primary transition-colors">
                <action.icon className="w-7 h-7" strokeWidth={2.5} />
              </div>
              <span className="text-xs font-medium text-muted-foreground">{action.label}</span>
            </motion.button>
          ))}
        </div>

        {/* Recent Transactions */}
        <div className="space-y-2">
          <div className="bg-secondary/50 rounded-2xl p-4 flex items-center justify-between border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                CB
              </div>
              <div className="text-sm font-medium text-foreground">
                <div>Received 250 USDC from Coinbase</div>
                <div className="text-xs text-muted-foreground">Today</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-sm text-primary">+250.00</div>
              <div className="text-xs text-muted-foreground">USDC</div>
            </div>
          </div>

          <div className="bg-secondary/50 rounded-2xl p-4 flex items-center justify-between border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 font-bold text-sm">
                ☕
              </div>
              <div className="text-sm font-medium text-foreground">
                <div>Coffee at Brew Haven</div>
                <div className="text-xs text-muted-foreground">Today</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-sm text-foreground">-5.75</div>
              <div className="text-xs text-muted-foreground">USDC</div>
            </div>
          </div>

          <div className="bg-secondary/50 rounded-2xl p-4 flex items-center justify-between border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 font-bold text-sm">
                🍔
              </div>
              <div className="text-sm font-medium text-foreground">
                <div>Lunch at The Grill</div>
                <div className="text-xs text-muted-foreground">Yesterday</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-sm text-foreground">-24.50</div>
              <div className="text-xs text-muted-foreground">USDC</div>
            </div>
          </div>

          <div className="rounded-2xl p-4 flex items-center justify-between border border-gray-200 font-bold bg-[#00000000]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center text-red-400 font-bold text-sm">
                🍕
              </div>
              <div className="text-sm font-medium text-foreground">
                <div className="text-[#000000]">Dinner - Pizza Palace</div>
                <div className="text-xs text-muted-foreground">2 days ago</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-sm text-[#ffffff]">-32.00</div>
              <div className="text-xs text-muted-foreground">USDC</div>
            </div>
          </div>

          <div className="bg-secondary/50 rounded-2xl p-4 flex items-center justify-between border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-sm">
                AS
              </div>
              <div className="text-sm font-medium text-foreground">
                <div>Sent 100 USDC to Alice</div>
                <div className="text-xs text-muted-foreground">2 days ago</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-sm text-foreground">-100.00</div>
              <div className="text-xs text-muted-foreground">USDC</div>
            </div>
          </div>

          <div className="bg-secondary/50 rounded-2xl p-4 flex items-center justify-between border border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-400 font-bold text-sm">
                🍜
              </div>
              <div className="text-sm font-medium text-foreground">
                <div>Ramen - Tokyo Express</div>
                <div className="text-xs text-muted-foreground">3 days ago</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-sm text-foreground">-18.99</div>
              <div className="text-xs text-muted-foreground">USDC</div>
            </div>
          </div>
        </div>
        
      </div>
      <Navigation />
    </div>
  );
}
