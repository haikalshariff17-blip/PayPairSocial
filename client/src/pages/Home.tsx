import { Navigation, TopBar } from "@/components/Navigation";
import { Post } from "@/components/Post";
import { motion } from "framer-motion";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Home() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <TopBar title="Timeline" />
      
      <div className="sticky top-[73px] z-30 bg-background/90 backdrop-blur-sm border-b border-gray-200 px-4 py-2">
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="w-full bg-secondary p-1 rounded-lg h-9">
            <TabsTrigger value="all" className="flex-1 text-xs font-medium rounded-md data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-xs text-muted-foreground">All</TabsTrigger>
            <TabsTrigger value="following" className="flex-1 text-xs font-medium rounded-md data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-xs text-muted-foreground">Following</TabsTrigger>
            <TabsTrigger value="popular" className="flex-1 text-xs font-medium rounded-md data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-xs text-muted-foreground">Popular</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="max-w-md mx-auto bg-background min-h-[calc(100vh-110px)]">
        <div className="p-4 border-b border-gray-200">
           <div className="flex gap-3">
             <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">You</div>
             <div className="flex-1 bg-secondary rounded-2xl px-4 py-2.5 text-muted-foreground text-sm cursor-text">
               What's happening in crypto?
             </div>
           </div>
        </div>

        <Post 
          author="Vitalik Buterin"
          handle="@VitalikButerin"
          avatar="https://github.com/shadcn.png" // placeholder
          time="2h"
          content="Ethereum's roadmap is centering around rollups. The next phase will be crucial for scalability."
          likes={2400}
          comments={182}
          reposts={540}
        />

        <Post 
          author="Bitcoin Archive"
          handle="@BTC_Archive"
          avatar="https://github.com/shadcn.png"
          time="4h"
          content="Bitcoin just broke $98k! 🚀 The momentum is undeniable."
          likes={5200}
          comments={890}
          reposts={1200}
          image="https://images.unsplash.com/photo-1518546305927-5a555bb7020d?q=80&w=2069&auto=format&fit=crop"
        />

        <Post 
          author="Solana Legend"
          handle="@SolanaLegend"
          avatar="https://github.com/shadcn.png"
          time="5h"
          content="Just shipped a new feature for my dApp. Transaction speeds are looking instant."
          likes={850}
          comments={45}
          reposts={120}
        />
        
        <Post 
          author="PayPair Official"
          handle="@paypair"
          avatar="https://github.com/shadcn.png"
          time="1d"
          content="Welcome to the future of social finance. We're live! 💙"
          likes={10000}
          comments={2000}
          reposts={5000}
        />
      </div>

      <Navigation />
    </div>
  );
}
