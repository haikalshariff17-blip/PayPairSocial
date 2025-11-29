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
            <div className="text-sm text-muted-foreground font-medium mb-1">Total Balance</div>
            <div className="font-display font-bold text-4xl text-foreground tracking-tight">$12,450.00</div>
            <div className="text-sm text-green-400 font-medium mt-2 flex items-center justify-center gap-1">
              <span>+$240.50 (1.9%)</span>
              <span className="bg-green-400/10 text-green-400 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase">Today</span>
            </div>
          </div>
        </section>

        {/* Main Primary Action */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-bold text-lg shadow-lg shadow-primary/20">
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
          <div className="bg-secondary/50 rounded-2xl p-4 flex items-center justify-between border border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                AS
              </div>
              <div className="text-sm font-medium text-white">
                <div>Sent 100 USDC to Alice</div>
                <div className="text-xs text-muted-foreground">2 hours ago</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-sm text-foreground">-100.00</div>
              <div className="text-xs text-muted-foreground">USDC</div>
            </div>
          </div>

          <div className="bg-secondary/50 rounded-2xl p-4 flex items-center justify-between border border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 font-bold text-sm">
                CB
              </div>
              <div className="text-sm font-medium text-white">
                <div>Received 250 USDC from Coinbase</div>
                <div className="text-xs text-muted-foreground">Today</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-sm text-primary">+250.00</div>
              <div className="text-xs text-muted-foreground">USDC</div>
            </div>
          </div>

          <div className="bg-secondary/50 rounded-2xl p-4 flex items-center justify-between border border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 font-bold text-sm">
                JD
              </div>
              <div className="text-sm font-medium text-white">
                <div>Swapped 50 USDC for SOL</div>
                <div className="text-xs text-muted-foreground">Yesterday</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-sm text-foreground">-50.00</div>
              <div className="text-xs text-muted-foreground">USDC</div>
            </div>
          </div>
        </div>

        {/* Banner */}
        <div className="bg-secondary/50 rounded-2xl p-4 flex items-center justify-between border border-white/5">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                    S
                </div>
                <div className="text-sm font-medium text-white">
                    Earn up to 8% APY by staking your SOL
                </div>
            </div>
            <button className="text-muted-foreground hover:text-white">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
        </div>
        
      </div>

      <Navigation />
    </div>
  );
}
