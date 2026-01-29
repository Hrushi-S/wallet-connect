# Finternet Wallet 🌐

A modern, production-ready Web3 wallet connection interface with WalletConnect integration. Built with React, TypeScript, Wagmi, and Vite.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18.2-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)

## ✨ Features

- 🔐 **Secure WalletConnect Integration** - Connect wallets using WalletConnect protocol v2
- 📱 **QR Code Scanning** - Seamless mobile wallet connection
- 🌐 **Multi-Chain Support** - Ethereum Mainnet & Base
- 💾 **Session Persistence** - Auto-reconnect on page reload
- 🔄 **Auto-Reconnection** - Smart session restoration
- 🎨 **Modern UI** - Clean, responsive design
- ⚡ **TypeScript** - Full type safety
- 🚀 **Fast** - Built with Vite

## 🏗️ Tech Stack

- **Frontend**: React 18.2 + TypeScript 5.3
- **Build Tool**: Vite 5.0
- **Web3**: Wagmi 2.5 + Viem 2.7
- **Wallet UI**: Web3Modal (Reown AppKit) 4.0
- **State Management**: TanStack Query 5.17

## 📋 Prerequisites

- Node.js 18+ installed
- A WalletConnect Project ID (free - get it from [WalletConnect Cloud](https://cloud.walletconnect.com))

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd finternet_wallet
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your WalletConnect Project ID:

```env
VITE_WALLETCONNECT_PROJECT_ID=your_actual_project_id_here
```

**How to get a Project ID:**
1. Go to [cloud.walletconnect.com](https://cloud.walletconnect.com)
2. Sign up (it's free)
3. Create a new project
4. Copy your Project ID

### 4. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 How to Use

1. Click **"Link a Wallet"** button in the top right
2. Choose connection method:
   - **WalletConnect** - Scan QR code with mobile wallet
   - **Browser Extension** - Connect with MetaMask, Rainbow, etc.
3. Approve connection in your wallet
4. You're connected! Click the "Connected" button to see details

## 📦 Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

## 🌍 Deployment

This is a static site and can be deployed to:

- **Vercel**: `vercel --prod`
- **Netlify**: Drag & drop `dist/` folder
- **GitHub Pages**: Push `dist/` to gh-pages branch
- **Any static host**: Upload `dist/` contents

**Important**: Make sure to set `VITE_WALLETCONNECT_PROJECT_ID` in your deployment platform's environment variables.

## 🔧 Configuration

### Supported Networks

Currently configured for:
- **Ethereum Mainnet** (Chain ID: 1)
- **Base** (Chain ID: 8453)

To add more networks, edit `src/config/wagmi.ts`:

```typescript
import { mainnet, base, polygon, arbitrum } from 'wagmi/chains'

const chains = [mainnet, base, polygon, arbitrum] as const
```

### Theme Customization

Edit `src/config/wagmi.ts`:

```typescript
themeVariables: {
  '--w3m-accent': '#111827',        // Primary color
  '--w3m-border-radius-master': '8px'
}
```

Or modify `src/App.css` for component styles.

## 🏛️ Project Structure

```
finternet_wallet/
├── src/
│   ├── components/
│   │   ├── Navbar.tsx              # Top navigation bar
│   │   ├── Navbar.css              # Navbar styles
│   │   ├── WalletButton.tsx        # Wallet connection button
│   │   └── ConnectionHandler.tsx   # Session monitoring
│   ├── config/
│   │   └── wagmi.ts                # Wagmi & Web3Modal config
│   ├── App.tsx                     # Main app component
│   ├── App.css                     # Global styles
│   ├── main.tsx                    # App entry point
│   └── index.css                   # Base CSS
├── .env                            # Environment variables (not in git)
├── .env.example                    # Environment template
├── .gitignore                      # Git ignore rules
├── package.json                    # Dependencies
├── vite.config.ts                  # Vite configuration
└── README.md                       # This file
```

## 🔐 Security Notes

- **Non-Custodial**: Your app never has access to users' private keys
- **Session-Based**: Only public wallet addresses are stored
- **Client-Side**: All sensitive operations happen in the user's wallet
- **No Backend**: No server-side storage of wallet data

## 🐛 Troubleshooting

### "Project ID is not set" Error

Make sure you:
1. Created a `.env` file
2. Added `VITE_WALLETCONNECT_PROJECT_ID=your_id`
3. Restarted the dev server

### Wallet Won't Connect

1. Check browser console for errors
2. Verify your Project ID is valid
3. Try a different wallet
4. Clear browser cache and localStorage

### Page Doesn't Auto-Reconnect

Session persistence uses localStorage. Check:
1. Browser allows localStorage
2. You're on the same domain
3. Session hasn't expired (7 days default)

## 📚 Documentation

- [Wagmi Docs](https://wagmi.sh)
- [Viem Docs](https://viem.sh)
- [Web3Modal Docs](https://docs.walletconnect.com/web3modal/about)
- [WalletConnect](https://walletconnect.com)

## 🤝 Contributing

This is an internal project. For questions, contact the team.

## 📄 License

MIT License - see LICENSE file for details

## 🙋 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review WalletConnect documentation
3. Contact the development team

---

Built with ❤️ for Finternet
