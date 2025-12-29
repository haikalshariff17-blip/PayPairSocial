import { Home, CreditCard, ArrowLeftRight, LineChart, User } from "lucide-react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import logo from '@assets/blue-log-_1764383269273.png';

import logo3 from "@assets/targeted_element_1767020264215.png";

export function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { icon: CreditCard, label: "Wallet", path: "/wallet" },
    { icon: Home, label: "Timeline", path: "/home" },
    { icon: ArrowLeftRight, label: "Transact", path: "/send-request" },
    { icon: LineChart, label: "Markets", path: "/markets" },
    { icon: User, label: "Profile", path: "/profile" },
  ];

  // Don't show nav on sign-in
  if (location === "/") return null;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background/90 backdrop-blur-xl border-t border-gray-200 pb-safe pt-2 px-4 z-50">
      <div className="flex justify-between items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = location === item.path;
          return (
            <Link key={item.path} href={item.path}>
              <div className={cn(
                "flex flex-col items-center justify-center p-2 transition-all duration-200",
                isActive ? "text-primary" : "text-gray-400 hover:text-gray-600"
              )}>
                <item.icon className={cn("h-6 w-6 mb-1", isActive && "fill-current opacity-100")} strokeWidth={isActive ? 2.5 : 2} />
                {/* <span className="text-[10px] font-medium">{item.label}</span> */} 
                {/* Removed labels for cleaner look similar to screenshot bottom nav */}
              </div>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function TopBar({ title, showBack = false }: { title?: string, showBack?: boolean }) {
  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-gray-200 px-4 py-4 flex items-center justify-between pt-[1px] pb-[1px]">
      <div className="flex items-center gap-2">
        <img src={logo3} alt="PayPair" className="h-24 w-auto" />
      </div>
      <div className="flex gap-4 text-foreground">
        <button className="hover:bg-secondary rounded-full p-1 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
        </button>
        <button className="hover:bg-secondary rounded-full p-1 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </button>
      </div>
    </header>
  );
}
