# Crypto Wallet Project

A single-page, non-custodial crypto wallet interface built with Next.js, Material UI,
and ethers.js. Connect MetaMask, view your address and live ETH balance, and send ETH
to any wallet address — all directly from your browser, with every transaction
reviewed and signed inside MetaMask itself.

For more projects, check out [github.com/rfrabasile](https://github.com/rfrabasile).

## What it does

- **Connect MetaMask** — one click to connect your wallet via the injected
  `window.ethereum` provider (EIP-1193).
- **View** — see your connected address (truncated) and your live ETH balance,
  which refreshes automatically after every transaction.
- **Send** — transfer ETH to any address. The form validates the recipient address
  and amount, and MetaMask handles signing and broadcasting.
- **Dark, bold UI** — a Material UI theme inspired by the premium-minimal aesthetic of
  [baunfire.com](https://www.baunfire.com/) (large bold typography, generous spacing,
  divider rules), but with its own distinct look (electric-violet accent, filled
  pill-shaped buttons).

This app is purely client-side and non-custodial: it never has access to your private
keys, and every transaction is reviewed and approved in MetaMask before it's sent.

## Tech stack

- [Next.js](https://nextjs.org) (App Router) + React 19 + TypeScript
- [Material UI](https://mui.com/material-ui/) for components and theming
- [ethers.js](https://docs.ethers.org/) for wallet connection and transactions
- [Jest](https://jestjs.io/) + [React Testing Library](https://testing-library.com/react)
  for unit tests

## Getting started

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser with the
[MetaMask extension](https://metamask.io/) installed to connect a wallet.

Other useful scripts:

```bash
npm run build   # production build
npm run lint    # run ESLint
npm test        # run the unit test suite
```

## Project structure

- `app/page.tsx` — the single-page layout (hero, wallet connect, send form, info card)
- `app/theme.ts` / `app/ThemeRegistry.tsx` — the MUI dark theme and App Router setup
- `lib/useWallet.ts` / `lib/WalletContext.tsx` — wallet connection state shared across
  components
- `components/WalletConnect.tsx` — connect/disconnect button and account display
- `components/SendTransaction.tsx` — the send-ETH form
- `components/InfoCard.tsx` — the "what you can do here" card
- `__tests__/` — unit tests for the wallet hook, components, and helpers

## Ideas for additional crypto trading functionality

- **ERC-20 token support** — view balances and send common tokens (USDC, USDT, etc.),
  not just ETH
- **Multi-chain support** — a network switcher using `wallet_switchEthereumChain` for
  L2s like Arbitrum/Optimism/Polygon
- **Live USD pricing** — show portfolio value via a price feed (CoinGecko/Chainlink)
- **Token swaps** — embed a Uniswap/1inch widget for in-app swaps
- **Transaction history** — recent sends/receives via the Etherscan API or an indexer
  like Alchemy
- **Gas fee selector** — slow/standard/fast presets with live gas estimates
- **ENS support** — resolve `.eth` names in the recipient field
- **WalletConnect** — support mobile wallets alongside MetaMask
- **Price charts & watchlist** — simple sparkline charts for tracked tokens

## Learn more

- [Next.js Documentation](https://nextjs.org/docs)
- [Material UI Documentation](https://mui.com/material-ui/getting-started/)
- [ethers.js Documentation](https://docs.ethers.org/)
