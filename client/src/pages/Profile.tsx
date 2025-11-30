import { Navigation, TopBar } from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Settings, Bell, Shield, HelpCircle, LogOut, ChevronRight } from "lucide-react";

function ProfileLink({ icon: Icon, label, value }: { icon: any, label: string, value?: string }) {
    return (
        <button className="w-full flex items-center justify-between p-4 bg-background hover:bg-secondary/20 border-b border-gray-200 last:border-0 transition-colors">
            <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                    <Icon className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium text-foreground">{label}</span>
            </div>
            <div className="flex items-center gap-2">
                {value && <span className="text-xs text-muted-foreground">{value}</span>}
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </div>
        </button>
    )
}

export default function Profile() {
  return (
      <div className="min-h-screen bg-background pb-20">
          <TopBar title="Profile" />
          <div className="p-6 flex flex-col items-center bg-background border-b border-gray-200">
            <Avatar className="w-24 h-24 mb-4 border-4 border-secondary">
                <AvatarImage src="https://github.com/shadcn.png" />
                <AvatarFallback>AJ</AvatarFallback>
            </Avatar>
            <h2 className="text-xl font-display font-bold text-foreground">Amin H</h2>
            <p className="text-muted-foreground text-sm">@aminh• PayPair Member</p>
            
            <div className="flex gap-8 mt-6 w-full justify-center border-t border-gray-200 pt-4">
                <div className="text-center">
                    <div className="font-bold text-foreground">342</div>
                    <div className="text-xs text-muted-foreground">Following</div>
                </div>
                <div className="text-center">
                    <div className="font-bold text-foreground">8.5k</div>
                    <div className="text-xs text-muted-foreground">Followers</div>
                </div>
            </div>
          </div>
          <div className="mt-4 bg-background border-y border-gray-200">
            <ProfileLink icon={Settings} label="Account Settings" />
            <ProfileLink icon={Bell} label="Notifications" value="On" />
            <ProfileLink icon={Shield} label="Security" />
            <ProfileLink icon={HelpCircle} label="Help & Support" />
          </div>
          <div className="p-6">
            <Button variant="outline" className="w-full text-red-500 hover:text-red-600 hover:bg-red-500/10 border-red-500/20 bg-transparent">
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
            </Button>
          </div>
          <Navigation />
      </div>
  );
}
