import { Navigation, TopBar } from "@/components/Navigation";
import { motion } from "framer-motion";
import btc from '@assets/stock_images/bitcoin_cryptocurren_de41de1a.jpg';
import eth from '@assets/stock_images/ethereum_cryptocurre_8088c9bf.jpg';
import sol from '@assets/stock_images/solana_cryptocurrenc_5dde0575.jpg';
import usdc from '@assets/stock_images/usd_coin_cryptocurre_d32c34b9.jpg';
import doge from '@assets/stock_images/dogecoin_cryptocurre_dcabeb0d.jpg';

interface CoinData {
  symbol: string;
  name: string;
  price: string;
  change: string;
  logo: string;
  changeColor: string;
}

const coins: CoinData[] = [
  { symbol: "BTC", name: "Bitcoin", price: "$98,450.00", change: "+4.2%", logo: btc, changeColor: "text-green-400" },
  { symbol: "ETH", name: "Ethereum", price: "$3,450.00", change: "+2.1%", logo: eth, changeColor: "text-green-400" },
  { symbol: "SOL", name: "Solana", price: "$145.00", change: "+8.5%", logo: sol, changeColor: "text-green-400" },
  { symbol: "USDC", name: "USD Coin", price: "$1.00", change: "+0.01%", logo: usdc, changeColor: "text-green-400" },
  { symbol: "DOGE", name: "Dogecoin", price: "$0.12", change: "-1.2%", logo: doge, changeColor: "text-red-400" },
];

function CoinCard({ coin, index }: { coin: CoinData, index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.05 }}
      className="bg-secondary/50 rounded-3xl p-6 border border-white/5 hover:border-primary/30 transition-all cursor-pointer backdrop-blur-sm"
    >
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="w-24 h-24 rounded-2xl overflow-hidden bg-secondary flex items-center justify-center">
          <img 
            src={coin.logo} 
            alt={coin.name}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h3 className="text-lg font-bold text-foreground">{coin.name}</h3>
          <p className="text-xs text-muted-foreground font-medium">{coin.symbol}</p>
        </div>
        <div className="w-full pt-2 border-t border-white/5">
          <p className="text-xl font-bold text-foreground mb-1">{coin.price}</p>
          <p className={`text-sm font-semibold ${coin.changeColor}`}>{coin.change}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function Markets() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <TopBar title="Markets" />
      
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="grid grid-cols-2 gap-4 auto-rows-max">
          {coins.map((coin, index) => (
            <CoinCard key={coin.symbol} coin={coin} index={index} />
          ))}
        </div>
      </div>

      <Navigation />
    </div>
  );
}
