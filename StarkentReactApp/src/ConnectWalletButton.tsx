import React, { useState } from 'react';
import { Button, View, Text, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { connect, disconnect } from 'starknetkit';
import { constants } from 'starknet';

export function ConnectWalletButton() {
  const [wallet, setWallet] = useState<any>(null);
  const [address, setAddress] = useState<string>('');
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    try {
      setIsConnecting(true);
      const { wallet: connectedWallet } = await connect({
        modalMode: 'neverAsk',
        webWalletUrl: 'https://web.argent.xyz',
        argentMobileOptions: {
          dappName: 'StarkentReactApp',
          url: 'https://myapp.example.com',
          chainId: constants.NetworkName.SN_MAIN,
        },
        dappName: 'StarkentReactApp',
      });

      if (connectedWallet) {
        setWallet(connectedWallet);
        // @ts-ignore - wallet object from starknetkit has selectedAddress property
        const walletAddress = connectedWallet.selectedAddress || connectedWallet.account?.address || '';
        setAddress(walletAddress);
        Alert.alert('Success', 'Wallet connected successfully!');
      }
    } catch (err) {
      console.error('Connect error:', err);
      Alert.alert('Error', 'Failed to connect wallet');
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = async () => {
    try {
      await disconnect({ clearLastWallet: true });
      setWallet(null);
      setAddress('');
      Alert.alert('Disconnected', 'Wallet disconnected successfully!');
    } catch (err) {
      console.error('Disconnect error:', err);
    }
  };

  if (isConnecting) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.loadingText}>Connecting to wallet...</Text>
      </View>
    );
  }

  if (address) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Wallet Connected</Text>
        <Text style={styles.address}>
          {address.slice(0, 6)}...{address.slice(-4)}
        </Text>
        <Button title="Disconnect Wallet" onPress={handleDisconnect} color="#ff4444" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Connect Your Starknet Wallet</Text>
      <Button title="Connect Wallet" onPress={handleConnect} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  address: {
    fontSize: 14,
    color: '#666',
    marginBottom: 15,
    fontFamily: 'monospace',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: '#666',
  },
});
