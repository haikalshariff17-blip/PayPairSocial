import { Home, CreditCard, ArrowLeftRight, LineChart, User, Send, ArrowDownLeft, Plus } from "lucide-react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import logo from '@assets/logo_1764366103620.png';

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
    <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-gray-100 pb-safe pt-2 px-4 z-50">
      <div className="flex justify-between items-center max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = location === item.path;
          return (
            <Link key={item.path} href={item.path}>
              <div className={cn(
                "flex flex-col items-center justify-center p-2 transition-all duration-200",
                isActive ? "text-primary" : "text-gray-400 hover:text-gray-600"
              )}>
                <item.icon className={cn("h-6 w-6 mb-1", isActive && "fill-current opacity-20")} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] font-medium">{item.label}</span>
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
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-50 px-4 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        {!title ? (
            <img src={logo} alt="PayPair" className="h-8 w-auto" />
        ) : (
            <div className="font-display font-bold text-xl tracking-tight text-primary">{title}</div>
        )}
      </div>
      <div className="flex gap-2">
        {/* Placeholder for notifications or user avatar if needed later */}
      </div>
    </header>
  );
}
