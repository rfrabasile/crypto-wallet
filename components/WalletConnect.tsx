"use client";

import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import { useWalletContext } from "@/lib/WalletContext";
import { truncateAddress } from "@/lib/format";

export default function WalletConnect() {
  const {
    address,
    balance,
    isConnecting,
    error,
    isMetaMaskInstalled,
    connect,
    disconnect,
  } = useWalletContext();

  if (!isMetaMaskInstalled) {
    return (
      <Alert severity="warning" variant="outlined" sx={{ borderRadius: 2 }}>
        MetaMask not detected. Install the MetaMask browser extension to connect a wallet.
      </Alert>
    );
  }

  if (address) {
    return (
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        data-testid="wallet-connected"
        sx={{ alignItems: { xs: "flex-start", sm: "center" } }}
      >
        <Chip
          icon={<AccountBalanceWalletOutlinedIcon />}
          label={truncateAddress(address)}
          variant="outlined"
          color="primary"
          sx={{ fontSize: "0.95rem", py: 2.5, px: 0.5 }}
        />
        <Typography variant="body1" color="text.secondary">
          {balance ? `${Number(balance).toFixed(4)} ETH` : "—"}
        </Typography>
        <Button variant="outlined" color="secondary" onClick={disconnect}>
          Disconnect
        </Button>
      </Stack>
    );
  }

  return (
    <Stack spacing={1.5} sx={{ alignItems: "flex-start" }}>
      <Button
        variant="contained"
        size="large"
        onClick={connect}
        disabled={isConnecting}
        startIcon={<AccountBalanceWalletOutlinedIcon />}
      >
        {isConnecting ? "Connecting…" : "Connect MetaMask"}
      </Button>
      {error && (
        <Alert severity="error" variant="outlined" sx={{ borderRadius: 2 }}>
          {error}
        </Alert>
      )}
    </Stack>
  );
}
