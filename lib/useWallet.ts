"use client";

import { useCallback, useEffect, useState } from "react";
import {
  BrowserProvider,
  formatEther,
  parseEther,
  type Eip1193Provider,
  type TransactionResponse,
} from "ethers";

type EthereumProvider = Eip1193Provider & {
  on?: (event: string, handler: (...args: unknown[]) => void) => void;
  removeListener?: (event: string, handler: (...args: unknown[]) => void) => void;
};

declare global {
  interface Window {
    ethereum?: EthereumProvider;
  }
}

export interface WalletState {
  address: string | null;
  balance: string | null;
  chainId: string | null;
  isConnecting: boolean;
  error: string | null;
}

const initialState: WalletState = {
  address: null,
  balance: null,
  chainId: null,
  isConnecting: false,
  error: null,
};

export interface UseWalletResult extends WalletState {
  isMetaMaskInstalled: boolean;
  connect: () => Promise<void>;
  disconnect: () => void;
  sendTransaction: (to: string, amountEth: string) => Promise<TransactionResponse>;
  refreshBalance: (address: string) => Promise<void>;
}

export function useWallet(): UseWalletResult {
  const [state, setState] = useState<WalletState>(initialState);
  const [isMetaMaskInstalled, setIsMetaMaskInstalled] = useState(false);

  useEffect(() => {
    if (window.ethereum) {
      setIsMetaMaskInstalled(true);
      return;
    }

    // MetaMask injects window.ethereum asynchronously, so a single check on
    // mount can run before it's ready. Re-check once it announces itself,
    // with a timeout fallback in case no wallet is installed at all.
    const handleInitialized = () => setIsMetaMaskInstalled(!!window.ethereum);
    window.addEventListener("ethereum#initialized", handleInitialized, { once: true });
    const timer = setTimeout(handleInitialized, 3000);

    return () => {
      window.removeEventListener("ethereum#initialized", handleInitialized);
      clearTimeout(timer);
    };
  }, []);

  const refreshBalance = useCallback(async (address: string) => {
    if (!window.ethereum) return;
    const provider = new BrowserProvider(window.ethereum);
    const balance = await provider.getBalance(address);
    setState((prev) => ({ ...prev, balance: formatEther(balance) }));
  }, []);

  const connect = useCallback(async () => {
    if (!window.ethereum) {
      setState((prev) => ({ ...prev, error: "MetaMask is not installed." }));
      return;
    }
    setState((prev) => ({ ...prev, isConnecting: true, error: null }));
    try {
      const provider = new BrowserProvider(window.ethereum);
      const accounts = (await provider.send("eth_requestAccounts", [])) as string[];
      const network = await provider.getNetwork();
      const address = accounts[0];
      const balance = await provider.getBalance(address);
      setState({
        address,
        balance: formatEther(balance),
        chainId: `0x${network.chainId.toString(16)}`,
        isConnecting: false,
        error: null,
      });
    } catch (err) {
      setState((prev) => ({
        ...prev,
        isConnecting: false,
        error: err instanceof Error ? err.message : "Failed to connect wallet.",
      }));
    }
  }, []);

  const disconnect = useCallback(() => {
    setState(initialState);
  }, []);

  const sendTransaction = useCallback(async (to: string, amountEth: string) => {
    if (!window.ethereum) {
      throw new Error("MetaMask is not installed.");
    }
    const provider = new BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    return signer.sendTransaction({
      to,
      value: parseEther(amountEth),
    });
  }, []);

  useEffect(() => {
    const ethereum = window.ethereum;
    if (!ethereum?.on) return;

    const handleAccountsChanged = (...args: unknown[]) => {
      const accounts = args[0] as string[];
      if (accounts.length === 0) {
        disconnect();
      } else {
        setState((prev) => ({ ...prev, address: accounts[0] }));
        void refreshBalance(accounts[0]);
      }
    };

    const handleChainChanged = (...args: unknown[]) => {
      const chainId = args[0] as string;
      setState((prev) => ({ ...prev, chainId }));
    };

    ethereum.on("accountsChanged", handleAccountsChanged);
    ethereum.on("chainChanged", handleChainChanged);

    return () => {
      ethereum.removeListener?.("accountsChanged", handleAccountsChanged);
      ethereum.removeListener?.("chainChanged", handleChainChanged);
    };
  }, [disconnect, refreshBalance]);

  return {
    ...state,
    isMetaMaskInstalled,
    connect,
    disconnect,
    sendTransaction,
    refreshBalance,
  };
}
