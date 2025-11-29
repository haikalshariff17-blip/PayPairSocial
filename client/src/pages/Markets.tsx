import { Navigation, TopBar } from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { AreaChart, Area, ResponsiveContainer, YAxis } from "recharts";

const data = [
  { value: 4000 }, { value: 3000 }, { value: 2000 }, { value: 2780 },
  { value: 1890 }, { value: 2390 }, { value: 3490 }, { value: 4000 },
  { value: 4500 }, { value: 4200 }, { value: 5000 }, { value: 5500 },
];

function MarketRow({ symbol, name, price, change, chartColor }: { symbol: string, name: string, price: string, change: string, chartColor: string }) {
  const isPositive = change.startsWith("+");
  
  return (
    <div className="flex items-center justify-between p-4 border-b border-white/5 hover:bg-secondary/20 transition-colors">
      <div className="flex items-center gap-3 w-1/3">
        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-bold text-muted-foreground text-xs">
            {symbol[0]}
        </div>
        <div>
          <div className="font-bold text-foreground text-sm">{name}</div>
          <div className="text-xs text-muted-foreground">{symbol}</div>
        </div>
      </div>
      
      <div className="w-1/3 h-10">
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
                <defs>
                    <linearGradient id={`color-${symbol}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={chartColor} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={chartColor} stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <Area type="monotone" dataKey="value" stroke={chartColor} fillOpacity={1} fill={`url(#color-${symbol})`} strokeWidth={2} />
            </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="w-1/3 text-right">
        <div className="font-bold text-foreground text-sm">{price}</div>
        <div className={`text-xs font-medium ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {change}
        </div>
      </div>
    </div>
  );
}

export default function Markets() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <TopBar title="Markets" />
      
      <div className="bg-background min-h-[calc(100vh-60px)]">
        <MarketRow symbol="BTC" name="Bitcoin" price="$98,450.00" change="+4.2%" chartColor="#F7931A" />
        <MarketRow symbol="ETH" name="Ethereum" price="$3,450.00" change="+2.1%" chartColor="#627EEA" />
        <MarketRow symbol="SOL" name="Solana" price="$145.00" change="+8.5%" chartColor="#14F195" />
        <MarketRow symbol="USDC" name="USD Coin" price="$1.00" change="+0.01%" chartColor="#2775CA" />
        <MarketRow symbol="DOGE" name="Dogecoin" price="$0.12" change="-1.2%" chartColor="#C2A633" />
      </div>

      <Navigation />
    </div>
  );
}
