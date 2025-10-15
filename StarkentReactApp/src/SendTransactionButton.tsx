import React, { useState } from 'react';
import { Button, View, Text, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { connect } from 'starknetkit';
import { Contract, CallData } from 'starknet';

export function SendTransactionButton() {
  const [isSending, setIsSending] = useState(false);

  const sendTx = async () => {
    try {
      setIsSending(true);
      
      // Get the connected wallet
      const { wallet } = await connect({
        modalMode: 'neverAsk',
      });

      if (!wallet) {
        Alert.alert('Error', 'Please connect your wallet first');
        return;
      }

      // Example: ETH transfer on Starknet
      // Replace with your actual contract address and method
      const contractAddress = '0x049d36570d4e46f48e99674bd3fcc84644ddd6b96f7c741b1562b82f9e004dc7'; // ETH contract
      const recipientAddress = '0x0000000000000000000000000000000000000000000000000000000000000001'; // Example recipient
      const amount = '1000000000000000'; // 0.001 ETH in wei

      const calldata = CallData.compile({
        recipient: recipientAddress,
        amount: { low: amount, high: '0' },
      });

      // @ts-ignore - wallet object from starknetkit has account property
      const result = await wallet.account.execute([
        {
          contractAddress,
          entrypoint: 'transfer',
          calldata,
        },
      ]);

      Alert.alert(
        'Success',
        `Transaction sent!\nHash: ${result.transaction_hash.slice(0, 10)}...`
      );
      console.log('Transaction result:', result);
    } catch (err: any) {
      console.error('Transaction failed:', err);
      Alert.alert('Error', err.message || 'Failed to send transaction');
    } finally {
      setIsSending(false);
    }
  };

  if (isSending) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="small" color="#0000ff" />
        <Text style={styles.loadingText}>Sending transaction...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Send Test Transaction</Text>
      <Text style={styles.description}>
        Send a small ETH transfer to test the connection
      </Text>
      <Button title="Send Transaction" onPress={sendTx} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  description: {
    fontSize: 12,
    color: '#666',
    marginBottom: 15,
    textAlign: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 14,
    color: '#666',
  },
});
