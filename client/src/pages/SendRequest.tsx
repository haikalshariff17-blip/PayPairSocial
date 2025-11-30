import { Navigation, TopBar } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowDownLeft, ArrowUpRight, QrCode, Copy } from "lucide-react";

export default function SendRequest() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <TopBar title="Transact" showBack />

      <div className="p-4">
        <Tabs defaultValue="send" className="w-full">
          <TabsList className="w-full grid grid-cols-2 h-12 bg-secondary p-1 rounded-xl border border-gray-200 shadow-xs mb-6">
            <TabsTrigger value="send" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-muted-foreground">Send</TabsTrigger>
            <TabsTrigger value="request" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-muted-foreground">Request</TabsTrigger>
          </TabsList>
          
          <TabsContent value="send" className="space-y-6">
            <div className="bg-secondary/30 p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col items-center justify-center py-10">
                <div className="text-muted-foreground text-sm font-medium mb-2">Enter Amount</div>
                <div className="flex items-baseline justify-center text-5xl font-display font-bold text-foreground tracking-tight">
                    <span className="text-3xl text-muted-foreground mr-1">$</span>
                    <input 
                        type="text" 
                        className="bg-transparent w-40 text-center focus:outline-none text-foreground placeholder:text-muted-foreground/50" 
                        placeholder="0.00"
                        autoFocus
                    />
                </div>
                <div className="mt-4 flex items-center gap-2 px-3 py-1 bg-secondary rounded-full text-xs font-bold text-muted-foreground">
                    <div className="w-4 h-4 rounded-full bg-primary"></div>
                    USDC
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-muted-foreground ml-1">To</label>
                <Input placeholder="@username or address" className="h-12 bg-secondary rounded-xl border-transparent text-foreground placeholder:text-muted-foreground" />
            </div>

            <Button className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl text-lg shadow-lg shadow-primary/20 mt-4">
                Send Money
            </Button>
          </TabsContent>

          <TabsContent value="request" className="space-y-6">
            <div className="bg-secondary/30 p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col items-center text-center">
                <div className="w-48 h-48 bg-white rounded-xl mb-6 flex items-center justify-center text-black">
                    <QrCode className="w-24 h-24" />
                </div>
                <h3 className="font-bold text-foreground text-lg mb-1">@alexj</h3>
                <p className="text-muted-foreground text-sm mb-6">Scan to pay me</p>
                
                <div className="flex items-center gap-2 bg-secondary px-4 py-3 rounded-lg w-full border border-gray-200">
                    <code className="flex-1 text-xs text-muted-foreground truncate">0x71C...9A23</code>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                        <Copy className="w-4 h-4" />
                    </Button>
                </div>
            </div>
            
            <Button className="w-full h-14 bg-secondary border-2 border-primary text-primary hover:bg-primary/10 rounded-xl text-lg font-bold mt-4">
                Share Payment Link
            </Button>
          </TabsContent>
        </Tabs>
      </div>

      <Navigation />
    </div>
  );
}
