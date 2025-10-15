# Starknet React Native iOS Integration

This is a [**React Native**](https://reactnative.dev) project with **Starknet wallet integration** for iOS, using `starknetkit` and WalletConnect.

## 🌟 Features

✅ **Wallet Connection** - Connect to Argent X, Braavos, and other Starknet wallets  
✅ **Transaction Handling** - Send transactions through connected wallet  
✅ **Deep Linking** - Mobile wallet deep link support  
✅ **iOS Configuration** - Custom URL schemes for wallet callbacks  

## 🚀 Quick Start

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## ⚙️ Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure WalletConnect Project ID
Edit `src/readyMobileProvider.ts` and replace `YOUR_PROJECT_ID` with your project ID from [WalletConnect Cloud](https://cloud.walletconnect.com)

### 3. Install iOS Pods
```bash
cd ios && bundle install && bundle exec pod install && cd ..
```

## 🏃 Running the App

### Start Metro Bundler
```sh
npm start
```

### Run on iOS
```sh
npm run ios
```

If everything is set up correctly, you should see your app running in the iOS Simulator or your connected device.

## 📱 Testing Wallet Connection

1. **Install a Starknet wallet** on your iOS device:
   - [Argent X](https://www.argent.xyz/argent-x/)
   - [Braavos](https://braavos.app/)

2. **Connect your wallet**:
   - Tap "Connect Wallet" in the app
   - Choose your preferred wallet
   - Approve the connection in the wallet app
   - The app will display your connected address

3. **Send a test transaction**:
   - Tap "Send Transaction"
   - Approve in your wallet
   - View the transaction hash

## 🔧 Configuration Files

### iOS Deep Linking
- **Info.plist** - URL schemes configured:
  - Custom scheme: `myappscheme://`
  - Query schemes: `argent`, `braavos`, `ready`, `walletconnect`
  
- **app.json** - App scheme: `myappscheme`

### Key Files
- `App.tsx` - Main app with deep link handling
- `src/ConnectWalletButton.tsx` - Wallet connection UI
- `src/SendTransactionButton.tsx` - Transaction logic
- `src/readyMobileProvider.ts` - WalletConnect setup

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
