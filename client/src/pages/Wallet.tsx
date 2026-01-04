import { Navigation, TopBar } from "@/components/Navigation";
import { PayPairCard } from "@/components/PayPairCard";
import { Button } from "@/components/ui/button";
import { Send, ArrowDownLeft, ArrowLeftRight, Plus, QrCode } from "lucide-react";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { useUser } from "@/lib/user-context";
import { formatDistanceToNow } from "date-fns";

interface Transaction {
  id: string;
  type: string;
  amount: string;
  description: string;
  emoji: string | null;
  recipient: string | null;
  createdAt: string;
}

interface WalletData {
  wallet: {
    id: string;
    balance: string;
    currency: string;
  };
  transactions: Transaction[];
}

async function fetchWallet(userId: string): Promise<WalletData> {
  const response = await fetch(`/api/wallet/${userId}`);
  if (!response.ok) {
    throw new Error("Failed to fetch wallet");
  }
  return response.json();
}

export default function Wallet() {
  const { user } = useUser();
  const { data: walletData, isLoading } = useQuery({
    queryKey: ["wallet", user?.id],
    queryFn: () => fetchWallet(user!.id),
    enabled: !!user,
  });

  const actions = [
    { icon: QrCode, label: "Receive" },
    { icon: Send, label: "Send" },
    { icon: ArrowLeftRight, label: "Swap" },
    { icon: Plus, label: "Buy" },
  ];

  const balance = walletData?.wallet.balance || "0";
  const todayGain = "240.50";

  return (
    <div className="min-h-screen bg-background pb-24">
      <TopBar title="Wallet" />
      <div className="max-w-2xl mx-auto px-4 pt-6 space-y-8">
        
        <section className="-mx-2 sm:mx-0">
          <PayPairCard />
          <div className="mt-8 text-center">
            <div className="text-lg text-muted-foreground font-medium mb-1">Total Balance</div>
            <div className="font-display font-bold text-6xl text-foreground tracking-tight mt-[15px] mb-[15px]">
              {isLoading ? "****" : `$${parseFloat(balance).toFixed(2)}`}
            </div>
            <div className="text-sm text-green-400 font-medium mt-2 flex items-center justify-center gap-1">
              <span className="text-[15px] mt-[-8px] mb-[-8px]">+${todayGain} (1.9%)</span>
              <span className="bg-green-400/10 text-green-400 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase">Today</span>
            </div>
          </div>
        </section>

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

        <div className="space-y-2">
          {isLoading ? (
            <div className="p-8 text-center text-muted-foreground text-sm">
              Loading transactions...
            </div>
          ) : walletData?.transactions && walletData.transactions.length > 0 ? (
            walletData.transactions.map((tx) => {
              const isCredit = tx.type === "credit";
              const timeAgo = formatDistanceToNow(new Date(tx.createdAt), { addSuffix: false });
              
              const emojiMap: Record<string, { emoji: string; bg: string; text: string }> = {
                "CB": { emoji: "CB", bg: "bg-primary/20", text: "text-primary" },
                "☕": { emoji: "☕", bg: "bg-orange-500/20", text: "text-orange-400" },
                "🍔": { emoji: "🍔", bg: "bg-green-500/20", text: "text-green-400" },
                "🍕": { emoji: "🍕", bg: "bg-red-500/20", text: "text-red-400" },
                "🍜": { emoji: "🍜", bg: "bg-yellow-500/20", text: "text-yellow-400" },
              };

              const displayEmoji = tx.emoji || (tx.recipient ? tx.recipient.substring(0, 2).toUpperCase() : "TX");
              const emojiStyle = emojiMap[displayEmoji] || { emoji: displayEmoji, bg: "bg-blue-500/20", text: "text-blue-400" };

              return (
                <div key={tx.id} className="bg-secondary/50 rounded-2xl p-4 flex items-center justify-between border border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full ${emojiStyle.bg} flex items-center justify-center ${emojiStyle.text} font-bold text-sm`}>
                      {emojiStyle.emoji}
                    </div>
                    <div className="text-sm font-medium text-foreground">
                      <div>{tx.description}</div>
                      <div className="text-xs text-muted-foreground">{timeAgo}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className={`font-semibold text-sm ${isCredit ? "text-primary" : "text-foreground"}`}>
                      {isCredit ? "+" : "-"}{parseFloat(tx.amount).toFixed(2)}
                    </div>
                    <div className="text-xs text-muted-foreground">{walletData.wallet.currency}</div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center text-muted-foreground text-sm">
              No transactions yet.
            </div>
          )}
        </div>
        
      </div>
      <Navigation />
    </div>
  );
}
