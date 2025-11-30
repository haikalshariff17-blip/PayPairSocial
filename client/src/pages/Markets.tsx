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
    <div className="flex items-center justify-between p-6 border-b border-gray-200 hover:bg-secondary/30 transition-colors flex-1">
      <div className="flex items-center gap-4 w-1/3">
        <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center font-bold text-muted-foreground text-sm">
            {symbol[0]}
        </div>
        <div>
          <div className="font-bold text-foreground text-base">{name}</div>
          <div className="text-sm text-muted-foreground">{symbol}</div>
        </div>
      </div>
      
      <div className="w-1/3 h-16">
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
                <defs>
                    <linearGradient id={`color-${symbol}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={chartColor} stopOpacity={0.3}/>
                        <stop offset="95%" stopColor={chartColor} stopOpacity={0}/>
                    </linearGradient>
                </defs>
                <Area type="monotone" dataKey="value" stroke={chartColor} fillOpacity={1} fill={`url(#color-${symbol})`} strokeWidth={2.5} />
            </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="w-1/3 text-right">
        <div className="font-bold text-foreground text-lg">{price}</div>
        <div className={`text-base font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {change}
        </div>
      </div>
    </div>
  );
}

export default function Markets() {
  return (
    <div className="min-h-screen bg-background pb-20 flex flex-col">
      <TopBar title="Markets" />
      
      <div className="bg-background flex-1 flex flex-col">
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
