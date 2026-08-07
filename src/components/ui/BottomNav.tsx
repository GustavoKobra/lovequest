"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Store, Flame, Trophy, Gamepad2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export function BottomNav() {
  const pathname = usePathname();
  const { user } = useAuth();

  const hiddenRoutes = ["/login", "/onboarding"];
  if (hiddenRoutes.includes(pathname) || !user) {
    return null;
  }

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/missions", label: "Missões", icon: Trophy },
    { href: "/games", label: "Jogos", icon: Gamepad2 },
    { href: "/store", label: "Loja", icon: Store },
    { href: "/hot", label: "Hot", icon: Flame },
  ];

  return (
    <nav className="fixed bottom-0 w-full glass border-t border-white/10 p-2.5 flex justify-around items-center z-50 shadow-2xl">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        const Icon = item.icon;

        return (
          <Link 
            key={item.href}
            href={item.href} 
            className={`flex flex-col items-center py-1 px-3 rounded-xl transition-all duration-300 ${
              isActive 
                ? "text-[var(--color-love-neon)] bg-pink-500/10 border border-pink-500/20 shadow-[0_0_12px_rgba(244,63,94,0.25)]" 
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            <Icon size={20} className={isActive ? "scale-110" : ""} />
            <span className="text-[10px] mt-1 font-bold">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
