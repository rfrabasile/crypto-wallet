import { render, screen, fireEvent } from "@testing-library/react";
import WalletConnect from "@/components/WalletConnect";
import { useWalletContext } from "@/lib/WalletContext";
import type { UseWalletResult } from "@/lib/useWallet";

jest.mock("@/lib/WalletContext", () => ({
  useWalletContext: jest.fn(),
}));

const mockUseWalletContext = useWalletContext as jest.MockedFunction<typeof useWalletContext>;

function buildWalletState(overrides: Partial<UseWalletResult> = {}): UseWalletResult {
  return {
    address: null,
    balance: null,
    chainId: null,
    isConnecting: false,
    error: null,
    isMetaMaskInstalled: true,
    connect: jest.fn(),
    disconnect: jest.fn(),
    sendTransaction: jest.fn(),
    refreshBalance: jest.fn(),
    ...overrides,
  };
}

describe("WalletConnect", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("warns when MetaMask is not installed", () => {
    mockUseWalletContext.mockReturnValue(buildWalletState({ isMetaMaskInstalled: false }));

    render(<WalletConnect />);

    expect(screen.getByText(/MetaMask not detected/i)).toBeInTheDocument();
  });

  it("shows a connect button when no wallet is connected", () => {
    const connect = jest.fn();
    mockUseWalletContext.mockReturnValue(buildWalletState({ connect }));

    render(<WalletConnect />);

    const button = screen.getByRole("button", { name: /connect metamask/i });
    fireEvent.click(button);

    expect(connect).toHaveBeenCalledTimes(1);
  });

  it("shows a loading state while connecting", () => {
    mockUseWalletContext.mockReturnValue(buildWalletState({ isConnecting: true }));

    render(<WalletConnect />);

    expect(screen.getByRole("button", { name: /connecting/i })).toBeDisabled();
  });

  it("displays the connection error returned by the wallet", () => {
    mockUseWalletContext.mockReturnValue(
      buildWalletState({ error: "Failed to connect wallet." })
    );

    render(<WalletConnect />);

    expect(screen.getByText("Failed to connect wallet.")).toBeInTheDocument();
  });

  it("shows the truncated address, balance, and a disconnect button when connected", () => {
    const disconnect = jest.fn();
    mockUseWalletContext.mockReturnValue(
      buildWalletState({
        address: "0x1234567890123456789012345678901234567890",
        balance: "1.23456",
        disconnect,
      })
    );

    render(<WalletConnect />);

    expect(screen.getByText("0x1234…7890")).toBeInTheDocument();
    expect(screen.getByText("1.2346 ETH")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: /disconnect/i }));
    expect(disconnect).toHaveBeenCalledTimes(1);
  });
});
