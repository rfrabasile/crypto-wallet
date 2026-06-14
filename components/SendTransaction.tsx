"use client";

import { useState, type FormEvent } from "react";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";
import { isAddress } from "ethers";
import { useWalletContext } from "@/lib/WalletContext";
import { truncateAddress } from "@/lib/format";

type Status = "idle" | "pending" | "success" | "error";

export default function SendTransaction() {
  const { address, sendTransaction, refreshBalance } = useWalletContext();
  const [to, setTo] = useState("");
  const [amount, setAmount] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [txHash, setTxHash] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const toTouched = to.length > 0;
  const amountTouched = amount.length > 0;
  const isToValid = !toTouched || isAddress(to);
  const isAmountValid = !amountTouched || (Number(amount) > 0 && !Number.isNaN(Number(amount)));
  const canSubmit = !!address && isAddress(to) && Number(amount) > 0 && status !== "pending";

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit) return;

    setStatus("pending");
    setErrorMessage(null);
    setTxHash(null);

    try {
      const tx = await sendTransaction(to, amount);
      setTxHash(tx.hash);
      setStatus("success");
      if (address) {
        await refreshBalance(address);
      }
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Transaction failed.");
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Stack spacing={2.5}>
        <TextField
          label="Recipient address"
          placeholder="0x..."
          value={to}
          onChange={(event) => setTo(event.target.value.trim())}
          error={!isToValid}
          helperText={!isToValid ? "Enter a valid Ethereum address" : " "}
          fullWidth
          disabled={!address}
          slotProps={{ inputLabel: { shrink: true } }}
        />
        <TextField
          label="Amount (ETH)"
          type="number"
          placeholder="0.01"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          error={!isAmountValid}
          helperText={!isAmountValid ? "Enter an amount greater than 0" : " "}
          fullWidth
          disabled={!address}
          slotProps={{
            inputLabel: { shrink: true },
            htmlInput: { step: "0.0001", min: 0 },
          }}
        />
        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={!canSubmit}
          startIcon={status === "pending" ? undefined : <SendOutlinedIcon />}
        >
          {status === "pending" ? <CircularProgress size={22} color="inherit" /> : "Send transaction"}
        </Button>

        {!address && (
          <Typography variant="body2" color="text.secondary">
            Connect your wallet to send a transaction.
          </Typography>
        )}
        {status === "success" && txHash && (
          <Alert severity="success" variant="outlined" sx={{ borderRadius: 2 }}>
            Transaction submitted: {truncateAddress(txHash, 6)}
          </Alert>
        )}
        {status === "error" && errorMessage && (
          <Alert severity="error" variant="outlined" sx={{ borderRadius: 2 }}>
            {errorMessage}
          </Alert>
        )}
      </Stack>
    </Box>
  );
}
