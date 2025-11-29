import { Navigation, TopBar } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Settings, Bell, Shield, HelpCircle, LogOut, ChevronRight } from "lucide-react";

function ProfileLink({ icon: Icon, label, value }: { icon: any, label: string, value?: string }) {
    return (
        <button className="w-full flex items-center justify-between p-4 bg-white hover:bg-gray-50 border-b border-gray-50 last:border-0 transition-colors">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                    <Icon className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium text-gray-700">{label}</span>
            </div>
            <div className="flex items-center gap-2">
                {value && <span className="text-xs text-gray-400">{value}</span>}
                <ChevronRight className="w-4 h-4 text-gray-300" />
            </div>
        </button>
    )
}

export default function Profile() {
  return (
      <div className="min-h-screen pb-20 bg-[#ffffff]">
          <TopBar title="Profile" />
          <div className="p-6 flex flex-col items-center bg-white border-b border-gray-100">
            <Avatar className="w-24 h-24 mb-4 border-4 border-blue-50">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>AJ</AvatarFallback>
            </Avatar>
            <h2 className="text-xl font-display font-bold text-gray-900">AMIN H</h2>
            <p className="text-gray-500 text-sm">@alexj • PayPair Member</p>
            
            <div className="flex gap-8 mt-6 w-full justify-center border-t border-gray-50 pt-4">
                <div className="text-center">
                    <div className="font-bold text-gray-900">342</div>
                    <div className="text-xs text-gray-500">Following</div>
                </div>
                <div className="text-center">
                    <div className="font-bold text-gray-900">8.5k</div>
                    <div className="text-xs text-gray-500">Followers</div>
                </div>
            </div>
          </div>
          <div className="mt-4 bg-white border-y border-gray-100">
            <ProfileLink icon={Settings} label="Account Settings" />
            <ProfileLink icon={Bell} label="Notifications" value="On" />
            <ProfileLink icon={Shield} label="Security" />
            <ProfileLink icon={HelpCircle} label="Help & Support" />
          </div>
          <div className="p-6">
            <Button variant="outline" className="w-full text-red-500 hover:text-red-600 hover:bg-red-50 border-red-100">
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
            </Button>
          </div>
          <Navigation />
      </div>
  );
}
