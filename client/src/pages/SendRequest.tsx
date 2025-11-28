import { Navigation, TopBar } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowDownLeft, ArrowUpRight, QrCode, Copy } from "lucide-react";

export default function SendRequest() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <TopBar title="Transact" showBack />

      <div className="p-4">
        <Tabs defaultValue="send" className="w-full">
          <TabsList className="w-full grid grid-cols-2 h-12 bg-white p-1 rounded-xl border border-gray-100 shadow-xs mb-6">
            <TabsTrigger value="send" className="rounded-lg data-[state=active]:bg-blue-600 data-[state=active]:text-white">Send</TabsTrigger>
            <TabsTrigger value="request" className="rounded-lg data-[state=active]:bg-blue-600 data-[state=active]:text-white">Request</TabsTrigger>
          </TabsList>
          
          <TabsContent value="send" className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center justify-center py-10">
                <div className="text-gray-400 text-sm font-medium mb-2">Enter Amount</div>
                <div className="flex items-baseline justify-center text-5xl font-display font-bold text-gray-900 tracking-tight">
                    <span className="text-3xl text-gray-300 mr-1">$</span>
                    <input 
                        type="text" 
                        className="bg-transparent w-40 text-center focus:outline-none placeholder:text-gray-200" 
                        placeholder="0.00"
                        autoFocus
                    />
                </div>
                <div className="mt-4 flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full text-xs font-bold text-gray-600">
                    <div className="w-4 h-4 rounded-full bg-blue-500"></div>
                    USDC
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 ml-1">To</label>
                <Input placeholder="@username or address" className="h-12 bg-white rounded-xl border-gray-200" />
            </div>

            <Button className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-lg shadow-lg shadow-blue-600/20 mt-4">
                Send Money
            </Button>
          </TabsContent>

          <TabsContent value="request" className="space-y-6">
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col items-center text-center">
                <div className="w-48 h-48 bg-gray-900 rounded-xl mb-6 flex items-center justify-center text-white">
                    <QrCode className="w-24 h-24" />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-1">@alexj</h3>
                <p className="text-gray-500 text-sm mb-6">Scan to pay me</p>
                
                <div className="flex items-center gap-2 bg-gray-50 px-4 py-3 rounded-lg w-full border border-gray-100">
                    <code className="flex-1 text-xs text-gray-500 truncate">0x71C...9A23</code>
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-blue-600">
                        <Copy className="w-4 h-4" />
                    </Button>
                </div>
            </div>
            
            <Button className="w-full h-14 bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 rounded-xl text-lg font-bold mt-4">
                Share Payment Link
            </Button>
          </TabsContent>
        </Tabs>
      </div>

      <Navigation />
    </div>
  );
}
