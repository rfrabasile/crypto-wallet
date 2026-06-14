import { act, renderHook, waitFor } from "@testing-library/react";
import { BrowserProvider } from "ethers";
import { useWallet } from "@/lib/useWallet";

jest.mock("ethers", () => {
  const actual = jest.requireActual("ethers");
  return {
    ...actual,
    BrowserProvider: jest.fn(),
  };
});

const ADDRESS = "0x1234567890123456789012345678901234567890";

function mockEthereumProvider({
  send = jest.fn().mockResolvedValue([ADDRESS]),
  getBalance = jest.fn().mockResolvedValue(1_500_000_000_000_000_000n),
  getNetwork = jest.fn().mockResolvedValue({ chainId: 1n }),
  sendTransaction = jest.fn().mockResolvedValue({ hash: "0xabc" }),
} = {}) {
  const getSigner = jest.fn().mockResolvedValue({ sendTransaction });
  (BrowserProvider as unknown as jest.Mock).mockImplementation(() => ({
    send,
    getBalance,
    getNetwork,
    getSigner,
  }));
  return { send, getBalance, getNetwork, getSigner, sendTransaction };
}

describe("useWallet", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // @ts-expect-error - test override of window.ethereum
    delete window.ethereum;
  });

  it("reports MetaMask as unavailable when window.ethereum is missing", async () => {
    const { result } = renderHook(() => useWallet());
    await waitFor(() => expect(result.current.isMetaMaskInstalled).toBe(false));
    expect(result.current.address).toBeNull();
  });

  it("connects and stores address, balance, and chain id", async () => {
    window.ethereum = { on: jest.fn(), removeListener: jest.fn() } as never;
    mockEthereumProvider();

    const { result } = renderHook(() => useWallet());
    await waitFor(() => expect(result.current.isMetaMaskInstalled).toBe(true));

    await act(async () => {
      await result.current.connect();
    });

    expect(result.current.address).toBe(ADDRESS);
    expect(result.current.balance).toBe("1.5");
    expect(result.current.chainId).toBe("0x1");
    expect(result.current.error).toBeNull();
  });

  it("sets an error when connecting without MetaMask installed", async () => {
    const { result } = renderHook(() => useWallet());

    await act(async () => {
      await result.current.connect();
    });

    expect(result.current.error).toBe("MetaMask is not installed.");
    expect(result.current.address).toBeNull();
  });

  it("resets state on disconnect", async () => {
    window.ethereum = { on: jest.fn(), removeListener: jest.fn() } as never;
    mockEthereumProvider();

    const { result } = renderHook(() => useWallet());
    await act(async () => {
      await result.current.connect();
    });
    expect(result.current.address).toBe(ADDRESS);

    act(() => {
      result.current.disconnect();
    });

    expect(result.current.address).toBeNull();
    expect(result.current.balance).toBeNull();
  });

  it("sends a transaction using the connected signer", async () => {
    window.ethereum = { on: jest.fn(), removeListener: jest.fn() } as never;
    const { sendTransaction } = mockEthereumProvider();

    const { result } = renderHook(() => useWallet());
    await act(async () => {
      await result.current.connect();
    });

    const to = "0x000000000000000000000000000000000000dead";
    await act(async () => {
      await result.current.sendTransaction(to, "0.5");
    });

    expect(sendTransaction).toHaveBeenCalledWith({
      to,
      value: 500000000000000000n,
    });
  });

  it("throws when sending a transaction without MetaMask", async () => {
    const { result } = renderHook(() => useWallet());

    await expect(result.current.sendTransaction("0xabc", "1")).rejects.toThrow(
      "MetaMask is not installed."
    );
  });
});
