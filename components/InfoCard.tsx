import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import LinkOutlinedIcon from "@mui/icons-material/LinkOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";

const features = [
  {
    icon: <LinkOutlinedIcon fontSize="small" />,
    title: "Connect",
    description:
      "Link your MetaMask wallet with a single click — no sign-up, no password, no custody of your keys.",
  },
  {
    icon: <VisibilityOutlinedIcon fontSize="small" />,
    title: "View",
    description:
      "See your connected address and live ETH balance, refreshed automatically after every transaction.",
  },
  {
    icon: <SendOutlinedIcon fontSize="small" />,
    title: "Send",
    description:
      "Transfer ETH to any wallet address. MetaMask signs and broadcasts the transaction — this app never touches your keys.",
  },
];

export default function InfoCard() {
  return (
    <Card
      elevation={0}
      sx={{
        borderRadius: 4,
        bgcolor: "background.paper",
        p: { xs: 1, sm: 2 },
      }}
    >
      <CardContent>
        <Typography variant="h6" color="primary" gutterBottom>
          What you can do here
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 640 }}>
          This is a lightweight, non-custodial interface for your MetaMask wallet. Everything
          happens client-side and every transaction is reviewed and signed inside MetaMask
          itself.
        </Typography>
        <Stack direction={{ xs: "column", md: "row" }} spacing={4}>
          {features.map((feature) => (
            <Stack key={feature.title} spacing={1} sx={{ flex: 1 }}>
              <Box
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  border: "1px solid",
                  borderColor: "divider",
                  color: "secondary.main",
                }}
              >
                {feature.icon}
              </Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                {feature.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {feature.description}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}
