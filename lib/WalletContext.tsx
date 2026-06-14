"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useWallet, type UseWalletResult } from "./useWallet";

const WalletContext = createContext<UseWalletResult | null>(null);

export function WalletProvider({ children }: { children: ReactNode }) {
  const wallet = useWallet();
  return <WalletContext.Provider value={wallet}>{children}</WalletContext.Provider>;
}

export function useWalletContext(): UseWalletResult {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error("useWalletContext must be used within a WalletProvider");
  }
  return context;
}
