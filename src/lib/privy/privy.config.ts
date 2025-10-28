import {
  createSolanaRpc,
  createSolanaRpcSubscriptions,
  type Rpc,
  type RpcSubscriptions,
  type SolanaRpcApi,
  type SolanaRpcSubscriptionsApi,
} from '@solana/kit'
export type EmbeddedWalletCreateOnLoginConfig =
  | 'users-without-wallets'
  | 'all-users'
  | 'off'

export const privyClienId = process.env.EXPO_PUBLIC_PRIVY_CLIENT_ID || ''
export const privyAppId = process.env.EXPO_PUBLIC_PRIVY_APP_ID || ''
export const privyConfig = {
  appearance: {
    theme: 'dark' as 'dark',
    accentColor: '#0085ff' as `#${string}`,
    logo: 'https://raw.githubusercontent.com/gemmysocial/docs.github.io/refs/heads/main/media/gems192.png',
  },
  embeddedWallets: {
    solana: {
      createOnLogin:
        'users-without-wallets' as EmbeddedWalletCreateOnLoginConfig, //'users-without-wallets',
    },
  },
  solana: {
    rpcs: {
      'solana:mainnet': {
        rpc: createSolanaRpc(
          process.env.EXPO_PUBLIC_SOLANA_RPC_URL || '',
        ) as Rpc<SolanaRpcApi>,
        rpcSubscriptions: createSolanaRpcSubscriptions(
          process.env.EXPO_PUBLIC_SOLANA_WEBSOCKET_RPC_URL || '',
        ) as RpcSubscriptions<SolanaRpcSubscriptionsApi>,
      },
    },
  },
}
