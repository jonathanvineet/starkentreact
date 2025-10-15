# Starknet Wallet Integration - Quick Reference

## 🎯 What's Implemented

### ✅ Wallet Connection
- File: `src/ConnectWalletButton.tsx`
- Uses `starknetkit` connect() function
- Supports Argent X, Braavos, and other Starknet wallets
- Displays connected wallet address
- Disconnect functionality

### ✅ Transaction Sending
- File: `src/SendTransactionButton.tsx`
- Example ETH transfer implementation
- Uses wallet.account.execute() for transactions
- Error handling and user feedback

### ✅ Deep Linking
- File: `App.tsx`
- Listens for deep link events from wallets
- Handles wallet callback URLs
- URL scheme: `myappscheme://`

### ✅ iOS Configuration
- File: `ios/StarkentReactApp/Info.plist`
- Custom URL scheme: `myappscheme`
- LSApplicationQueriesSchemes for wallets: argent, braavos, ready, walletconnect
- File: `app.json` - scheme configuration

### ✅ WalletConnect Setup
- File: `src/readyMobileProvider.ts`
- UniversalProvider initialization
- Ready for WalletConnect integration
- **TODO**: Add your WalletConnect Project ID from https://cloud.walletconnect.com

## 🚀 How to Test

### On iOS Simulator
```bash
npm start
npm run ios
```

### On iOS Device
1. Connect your iPhone/iPad
2. Run: `npm run ios -- --device "Your Device Name"`
3. Or open Xcode and run from there

### Test Wallet Connection
1. Install Argent X or Braavos on your device
2. Tap "Connect Wallet"
3. Approve in wallet app
4. See your address displayed

### Test Deep Linking
```bash
npx uri-scheme open myappscheme:// --ios
```

## 🔑 Important Notes

1. **WalletConnect Project ID Required**
   - Get it from: https://cloud.walletconnect.com
   - Add to: `src/readyMobileProvider.ts`

2. **Deep Linking Only Works on Real Devices**
   - iOS Simulator has limitations
   - Test wallet callbacks on physical iPhone/iPad

3. **Wallet Apps Must Be Installed**
   - Install Argent X or Braavos from App Store
   - Ensure they're configured with test network

4. **Network Configuration**
   - Currently set to Starknet Mainnet
   - Change `constants.NetworkName.SN_MAIN` to `SN_SEPOLIA` for testnet

## 🐛 Troubleshooting

### Wallet doesn't connect
- Check wallet app is installed
- Verify URL schemes in Info.plist
- Ensure app.json has correct scheme
- Rebuild app after changing native config

### Deep links not working
- Test with: `npx uri-scheme list`
- Ensure scheme matches in app.json and Info.plist
- Try on physical device instead of simulator

### TypeScript errors
- Some starknetkit types use `@ts-ignore` comments
- This is expected for wallet object properties
- Install `@types/node` if needed

## 📦 Dependencies

```json
{
  "starknet": "^8.5.5",
  "starknetkit": "^3.2.0",
  "@walletconnect/universal-provider": "latest",
  "@walletconnect/react-native-compat": "latest",
  "@walletconnect/types": "latest",
  "react-native-keychain": "^10.0.0",
  "react-native-biometrics": "^3.0.1"
}
```

## 🎉 You're All Set!

Your React Native app is now configured for Starknet wallet integration on iOS. 

**Next**: Add your WalletConnect Project ID and test on a real device!
