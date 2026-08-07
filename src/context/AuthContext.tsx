"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { getOrCreateUser, getCoupleData } from "@/app/actions/authActions";
import { useRouter, usePathname } from "next/navigation";

interface AuthUser {
  id: string;
  email: string;
  name: string;
  coupleId: string | null;
  lastSpinDate?: Date | string | null;
  loveCoins: number;
}

interface CoupleData {
  id: string;
  level: number;
  jointXp: number;
  loveCoins: number;
  streakDays: number;
  lastSpinDate?: Date | string | null;
  users?: any[];
}

interface AuthContextType {
  user: AuthUser | null;
  couple: CoupleData | null;
  loading: boolean;
  loginAs: (email: string, name: string) => Promise<void>;
  logout: () => void;
  refreshAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [couple, setCouple] = useState<CoupleData | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  const syncUserAndCouple = async (email: string, name: string) => {
    // Sincroniza com Prisma no banco de dados do Supabase
    const res = await getOrCreateUser(email, name);
    
    if (res.success && res.user) {
      setUser({
        id: res.user.id,
        email: res.user.email,
        name: res.user.name,
        coupleId: res.user.coupleId,
        lastSpinDate: res.user.lastSpinDate,
        loveCoins: res.user.loveCoins,
      });

      if (res.user.coupleId) {
        const coupleRes = await getCoupleData(res.user.coupleId);
        if (coupleRes.success && coupleRes.couple) {
          setCouple(coupleRes.couple);
        }
      } else {
        setCouple(null);
      }
    }
    setLoading(false);
  };

  const refreshAuth = async () => {
    const savedEmail = typeof window !== "undefined" ? localStorage.getItem("current_user_email") : null;
    const savedName = typeof window !== "undefined" ? localStorage.getItem("current_user_name") : null;
    
    if (savedEmail && savedName) {
      await syncUserAndCouple(savedEmail, savedName);
    } else {
      setUser(null);
      setCouple(null);
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshAuth();
  }, []);

  // Proteger rotas
  useEffect(() => {
    if (loading) return;

    const publicPaths = ["/login"];
    const isPublic = publicPaths.includes(pathname);

    if (!user && !isPublic) {
      router.push("/login");
    } else if (user && !user.coupleId && pathname !== "/onboarding") {
      router.push("/onboarding");
    } else if (user && user.coupleId && (pathname === "/login" || pathname === "/onboarding")) {
      router.push("/");
    }
  }, [user, loading, pathname]);

  const loginAs = async (email: string, name: string) => {
    setLoading(true);
    localStorage.setItem("current_user_email", email);
    localStorage.setItem("current_user_name", name);
    await syncUserAndCouple(email, name);
  };

  const logout = () => {
    localStorage.removeItem("current_user_email");
    localStorage.removeItem("current_user_name");
    setUser(null);
    setCouple(null);
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, couple, loading, loginAs, logout, refreshAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  }
  return context;
}
