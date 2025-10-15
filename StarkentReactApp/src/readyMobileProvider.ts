import { WalletConnectProvider } from '@walletconnect/react-native-compat';
import UniversalProvider from '@walletconnect/universal-provider';

export async function getReadyMobileProvider(chainId: string) {
  const provider = await UniversalProvider.init({
    projectId: '18b7d657eedae828d0e6d780a80eded9',
    metadata: {
      name: 'StarkentReactApp',
      description: 'DApp with Starknet support',
      url: 'https://myapp.example.com',
      icons: ['https://myapp.example.com/icon.png'],
    },
    chains: ['starknet:' + chainId],
  });

  const session = await provider.connect({
    requiredNamespaces: {
      starknet: {
        methods: ['starknet_connect', 'starknet_signTransaction'],
        chains: [chainId],
        events: [],
      },
    },
  });

  return provider;
}
