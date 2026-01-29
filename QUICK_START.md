# Quick Start Guide

## Before You Begin

**IMPORTANT**: You need a WalletConnect Project ID to use this app.

### Get Your Project ID (2 minutes):
1. Go to https://cloud.walletconnect.com
2. Sign up or log in (free)
3. Click "Create New Project"
4. Name it "Finternet Wallet"
5. Copy your Project ID

### Configure the App:
1. Open `src/config/wagmi.ts`
2. Find line 8: `const projectId = 'YOUR_WALLETCONNECT_PROJECT_ID'`
3. Replace with your actual Project ID: `const projectId = 'abc123...'`
4. Save the file

---

## Running the App

```bash
# If you haven't installed dependencies yet:
npm install

# Start the development server:
npm run dev
```

The app will open at http://localhost:3000

---

## Testing the Features

### ✅ Test 1: Connect Wallet
1. Click "Link a Wallet" button
2. Select "WalletConnect"
3. Scan QR code with your mobile wallet (MetaMask, Trust Wallet, etc.)
4. Approve connection in your wallet
5. ✅ Should show connected state with your address

**Expected Result**: 
- Green "Connected" badge appears
- Your wallet address is displayed
- Network badge shows "Ethereum" or "Base"
- Security message is visible

---

### ✅ Test 2: Session Persistence
1. Connect your wallet (see Test 1)
2. Refresh the page (Cmd+R or Ctrl+R)
3. Wait 2-3 seconds

**Expected Result**: 
- Brief "Reconnecting..." message
- Wallet automatically reconnects
- No QR scan needed
- Same address and network shown

---

### ✅ Test 3: Copy Address
1. Connect your wallet
2. Click the 📋 button next to your address
3. Check your clipboard

**Expected Result**: 
- Button shows ✓ checkmark
- Your full wallet address is copied
- Checkmark disappears after 2 seconds

---

### ✅ Test 4: Network Display
1. Connect your wallet
2. Check which network is shown (Ethereum or Base)
3. In your wallet app, switch to a different network
4. Return to the Finternet app

**Expected Result**: 
- Network badge updates automatically
- Color matches the network
- Ethereum shows blue badge
- Base shows blue badge

---

### ✅ Test 5: Disconnect with Confirmation
1. Connect your wallet
2. Click "Manage Connection" button
3. Modal appears asking to confirm

**Expected Result**: 
- Modal shows "Disconnect Wallet?" heading
- Two buttons: "Cancel" and "Disconnect"
- Clicking "Cancel" closes modal, stays connected
- Clicking "Disconnect" removes connection
- After disconnect, button shows "Link a Wallet" again

---

### ✅ Test 6: Close App and Reopen
1. Connect your wallet
2. Close browser tab completely
3. Reopen http://localhost:3000

**Expected Result**: 
- Wallet automatically reconnects
- No QR scan needed
- Session restored from previous visit

---

## Common Issues

### Issue: "vite: command not found"
**Solution**: 
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Issue: WalletConnect modal doesn't open
**Solution**: 
- Check that you've set your Project ID in `src/config/wagmi.ts`
- Make sure it's not 'YOUR_WALLETCONNECT_PROJECT_ID'
- Restart dev server after changing

### Issue: Wallet doesn't reconnect on refresh
**Solution**: 
- Check browser console for errors
- Make sure you're using a WalletConnect-compatible wallet
- Some wallets have shorter session timeouts
- Try disconnecting and reconnecting

### Issue: Network not showing correctly
**Solution**: 
- Make sure your wallet is on Ethereum or Base
- Other networks aren't configured in this version
- Check wallet app to confirm network

---

## Browser Requirements

- Modern browser (Chrome, Firefox, Safari, Edge)
- JavaScript enabled
- LocalStorage enabled (for session persistence)

---

## Mobile Wallet Apps

Recommended wallets for testing:
- **MetaMask** (iOS/Android)
- **Trust Wallet** (iOS/Android)
- **Rainbow** (iOS/Android)
- **Coinbase Wallet** (iOS/Android)

---

## What to Look For

### Good Signs ✅
- Green "Connected" badge
- Full wallet address displayed
- Network badge visible
- Security message showing
- Button changes from "Link a Wallet" to your address
- Copy button works
- Page refresh keeps you connected

### Bad Signs ❌
- Red errors in browser console
- QR code doesn't appear
- Wallet doesn't reconnect on refresh
- Network shows "Unknown"
- Console shows "PROJECT_ID" errors

---

## Next Steps

Once everything works:
1. ✅ Test all 6 test cases above
2. ✅ Verify session persistence works
3. ✅ Try disconnecting and reconnecting
4. ✅ Test with different wallet apps
5. ✅ Check on mobile devices

---

## Getting Help

If you run into issues:
1. Check browser console for errors (F12)
2. Verify Project ID is set correctly
3. Ensure wallet app is updated
4. Try a different wallet app
5. Clear browser cache and try again

---

## Production Checklist

Before deploying:
- [ ] Project ID is set (not the placeholder)
- [ ] Tested on multiple browsers
- [ ] Tested session persistence
- [ ] Tested disconnect flow
- [ ] Tested with at least 2 different wallet apps
- [ ] All console errors resolved
- [ ] README.md updated with your info

---

Enjoy your Finternet wallet connection feature! 🚀
