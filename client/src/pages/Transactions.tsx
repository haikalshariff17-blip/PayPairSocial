import { Navigation, TopBar } from "@/components/Navigation";
import { TransactionRow } from "@/components/TransactionRow";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

export default function Transactions() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <TopBar title="Transactions" />
      
      <div className="bg-background sticky top-[73px] z-30 border-b border-gray-200 px-4 py-3">
        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search transactions" className="pl-9 bg-secondary border-transparent text-foreground placeholder:text-muted-foreground" />
        </div>
      </div>

      <div className="bg-background min-h-[calc(100vh-130px)]">
        <div className="px-4 py-3 bg-secondary/30 text-xs font-semibold text-muted-foreground uppercase tracking-wider sticky top-[126px] backdrop-blur-sm">
            Today
        </div>
        <TransactionRow type="incoming" amount="500.00" currency="USDC" counterparty="Alice Smith" date="2:30 PM" />
        <TransactionRow type="outgoing" amount="12.50" currency="USDC" counterparty="Starbucks" date="9:15 AM" />
        
        <div className="px-4 py-3 bg-secondary/30 text-xs font-semibold text-muted-foreground uppercase tracking-wider sticky top-[126px] backdrop-blur-sm">
            Yesterday
        </div>
        <TransactionRow type="incoming" amount="1,200.00" currency="USDC" counterparty="Coinbase" date="Nov 27" />
        <TransactionRow type="outgoing" amount="45.00" currency="USDC" counterparty="Uber" date="Nov 27" />
        <TransactionRow type="outgoing" amount="120.00" currency="USDC" counterparty="Amazon" date="Nov 27" />
        
        <div className="px-4 py-3 bg-secondary/30 text-xs font-semibold text-muted-foreground uppercase tracking-wider sticky top-[110px]">
            November 26
        </div>
        <TransactionRow type="incoming" amount="50.00" currency="USDC" counterparty="Bob Jones" date="Nov 26" />
        <TransactionRow type="outgoing" amount="9.99" currency="USDC" counterparty="Netflix" date="Nov 26" />
      </div>

      <Navigation />
    </div>
  );
}
