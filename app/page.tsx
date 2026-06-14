import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { WalletProvider } from "@/lib/WalletContext";
import WalletConnect from "@/components/WalletConnect";
import SendTransaction from "@/components/SendTransaction";
import InfoCard from "@/components/InfoCard";

export default function Home() {
  return (
    <WalletProvider>
      <Box sx={{ minHeight: "100%", bgcolor: "background.default" }}>
        <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
          <Stack
            direction="row"
            sx={{
              mb: { xs: 6, md: 10 },
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              variant="h6"
              component="span"
              sx={{ letterSpacing: "0.2em" }}
            >
              Crypto Wallet Project, for more check:
              https://github.com/rfrabasile
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ letterSpacing: "0.1em" }}
            >
              NON-CUSTODIAL · ETHEREUM
            </Typography>
          </Stack>

          <Divider sx={{ mb: { xs: 6, md: 8 } }} />

          <Grid
            container
            spacing={{ xs: 6, md: 10 }}
            sx={{ mb: { xs: 8, md: 12 } }}
          >
            <Grid size={{ xs: 12, md: 5 }}>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Wallet
              </Typography>
              <Typography variant="h2" sx={{ mb: 3 }}>
                Connect
              </Typography>
              <WalletConnect />
            </Grid>

            <Grid size={{ xs: 12, md: 7 }}>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                Transfer
              </Typography>
              <Typography variant="h2" sx={{ mb: 3 }}>
                Send ETH
              </Typography>
              <SendTransaction />
            </Grid>
          </Grid>

          <Divider sx={{ mb: { xs: 6, md: 8 } }} />

          <InfoCard />
        </Container>
      </Box>
    </WalletProvider>
  );
}
