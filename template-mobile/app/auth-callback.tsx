import { useEffect } from 'react'
import { View, StyleSheet, ActivityIndicator } from 'react-native'
import { router, useLocalSearchParams } from 'expo-router'
import { supabase } from '@/lib/supabase'
import { APP_SCHEME } from '@/lib/constants'
import { BG, ACCENT } from '@/lib/theme'

export default function AuthCallback() {
  const params = useLocalSearchParams()

  useEffect(() => {
    const handleCallback = async () => {
      const code = Array.isArray(params.code) ? params.code[0] : params.code
      if (!code) {
        router.replace('/(auth)/login')
        return
      }

      const callbackUrl = `${APP_SCHEME}://auth/callback?code=${encodeURIComponent(code)}`
      const { error } = await supabase.auth.exchangeCodeForSession(callbackUrl)

      if (error) {
        console.error('Auth callback error:', error)
        router.replace('/(auth)/login')
        return
      }

      router.replace('/(tabs)/index')
    }

    handleCallback()
  }, [params])

  return (
    <View style={s.root}>
      <ActivityIndicator size="large" color={ACCENT} />
    </View>
  )
}

const s = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: BG,
    alignItems: 'center',
    justifyContent: 'center',
  },
})