import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import SendTransaction from "@/components/SendTransaction";
import { useWalletContext } from "@/lib/WalletContext";
import type { UseWalletResult } from "@/lib/useWallet";

jest.mock("@/lib/WalletContext", () => ({
  useWalletContext: jest.fn(),
}));

const mockUseWalletContext = useWalletContext as jest.MockedFunction<typeof useWalletContext>;

const CONNECTED_ADDRESS = "0x1111111111111111111111111111111111111111";
const RECIPIENT = "0x2222222222222222222222222222222222222222";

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

describe("SendTransaction", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("disables inputs and prompts to connect when no wallet is connected", () => {
    mockUseWalletContext.mockReturnValue(buildWalletState());

    render(<SendTransaction />);

    expect(screen.getByLabelText(/recipient address/i)).toBeDisabled();
    expect(screen.getByLabelText(/amount/i)).toBeDisabled();
    expect(screen.getByRole("button", { name: /send transaction/i })).toBeDisabled();
    expect(screen.getByText(/connect your wallet to send a transaction/i)).toBeInTheDocument();
  });

  it("shows a validation message for an invalid recipient address", () => {
    mockUseWalletContext.mockReturnValue(buildWalletState({ address: CONNECTED_ADDRESS }));

    render(<SendTransaction />);

    fireEvent.change(screen.getByLabelText(/recipient address/i), {
      target: { value: "not-an-address" },
    });

    expect(screen.getByText(/enter a valid ethereum address/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /send transaction/i })).toBeDisabled();
  });

  it("sends a transaction and shows the resulting hash on success", async () => {
    const sendTransaction = jest.fn().mockResolvedValue({ hash: "0xdeadbeefdeadbeefdeadbeef" });
    const refreshBalance = jest.fn().mockResolvedValue(undefined);
    mockUseWalletContext.mockReturnValue(
      buildWalletState({ address: CONNECTED_ADDRESS, sendTransaction, refreshBalance })
    );

    render(<SendTransaction />);

    fireEvent.change(screen.getByLabelText(/recipient address/i), {
      target: { value: RECIPIENT },
    });
    fireEvent.change(screen.getByLabelText(/amount/i), { target: { value: "0.5" } });

    const submitButton = screen.getByRole("button", { name: /send transaction/i });
    expect(submitButton).toBeEnabled();
    fireEvent.click(submitButton);

    await waitFor(() => expect(sendTransaction).toHaveBeenCalledWith(RECIPIENT, "0.5"));
    expect(await screen.findByText(/transaction submitted/i)).toBeInTheDocument();
    expect(refreshBalance).toHaveBeenCalledWith(CONNECTED_ADDRESS);
  });

  it("shows an error alert when the transaction fails", async () => {
    const sendTransaction = jest.fn().mockRejectedValue(new Error("user rejected"));
    mockUseWalletContext.mockReturnValue(
      buildWalletState({ address: CONNECTED_ADDRESS, sendTransaction })
    );

    render(<SendTransaction />);

    fireEvent.change(screen.getByLabelText(/recipient address/i), {
      target: { value: RECIPIENT },
    });
    fireEvent.change(screen.getByLabelText(/amount/i), { target: { value: "1" } });
    fireEvent.click(screen.getByRole("button", { name: /send transaction/i }));

    expect(await screen.findByText("user rejected")).toBeInTheDocument();
  });
});
