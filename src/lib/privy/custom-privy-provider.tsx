import {type ReactNode} from 'react'
import {PrivyProvider, usePrivy} from '@privy-io/react-auth'

import {useSession} from '#/state/session'
import {Text} from '../../view/com/util/text/Text'
import {privyAppId, privyClienId, privyConfig} from './privy.config'

export const PrivyReadyStateCheck = ({children}: {children: ReactNode}) => {
  const {ready} = usePrivy()

  return !ready ? <Text type="title-sm">Loading ...</Text> : children
}

export const CustomPrivyProvider = ({children}: {children: ReactNode}) => {
  const session = useSession()

  // const [jwt, setJwt] = useState<string>('')

  // useEffect(() => {
  //   async function get() {
  //     if (!session.currentAccount?.did) {
  //       return
  //     }

  //     const response = await fetch(
  //       'https://hs256-to-es256-converter.vercel.app/api/get-es256-jwt',
  //       {
  //         method: 'POST',
  //         headers: {'Content-Type': 'application/json'},
  //         body: JSON.stringify({did: session.currentAccount?.did}),
  //       },
  //     )

  //     if (!response.ok) {
  //       console.log(response)
  //       throw new Error('Failed to get ES256 JWT')
  //     }

  //     const {token} = await response.json()
  //     console.log(token)
  //     setJwt(token)
  //   }

  //   get()
  // }, [session.currentAccount?.accessJwt, session.currentAccount?.did])

  async function getCustomAuthToken() {
    if (!session) return undefined

    const response = await fetch(
      'https://hs256-to-es256-converter.vercel.app/api/get-es256-jwt',
      {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({did: session.currentAccount?.did}),
      },
    )

    if (!response.ok) {
      console.log(response)
      throw new Error('Failed to get ES256 JWT')
    }

    const {token} = await response.json()

    return token || undefined
  }

  return (
    <PrivyProvider
      appId={privyAppId}
      clientId={privyClienId}
      config={{
        ...privyConfig,
        customAuth: {
          getCustomAccessToken: async () => getCustomAuthToken(),
          isLoading: false,
        },
      }}>
      {children}
    </PrivyProvider>
  )
}
