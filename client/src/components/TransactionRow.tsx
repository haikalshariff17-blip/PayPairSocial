import { ArrowDownLeft, ArrowUpRight, DollarSign } from "lucide-react";
import { cn } from "@/lib/utils";

interface TransactionProps {
  type: "incoming" | "outgoing" | "swap";
  amount: string;
  currency: string;
  counterparty: string;
  date: string;
  status?: "completed" | "pending";
}

export function TransactionRow({ type, amount, currency, counterparty, date, status = "completed" }: TransactionProps) {
  const isIncoming = type === "incoming";
  
  return (
    <div className="flex items-center justify-between p-4 border-b border-gray-200 last:border-0 hover:bg-secondary/20 transition-colors">
      <div className="flex items-center gap-3">
        <div className={cn(
          "w-10 h-10 rounded-full flex items-center justify-center",
          isIncoming ? "bg-primary/20 text-primary" : "bg-secondary text-muted-foreground"
        )}>
          {isIncoming ? <ArrowDownLeft className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
        </div>
        <div>
          <div className="font-medium text-sm text-foreground">{counterparty}</div>
          <div className="text-xs text-muted-foreground">{date}</div>
        </div>
      </div>
      <div className="text-right">
        <div className={cn(
          "font-semibold text-sm",
          isIncoming ? "text-primary" : "text-foreground"
        )}>
          {isIncoming ? "+" : "-"}{amount} {currency}
        </div>
        <div className="text-xs text-muted-foreground capitalize">{status}</div>
      </div>
    </div>
  );
}
