import React from 'react'
import { View, StyleSheet } from 'react-native'
import { router } from 'expo-router'
import { useEffect } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Text } from '@/components/ui/Text'
import { BG } from '@/lib/theme'

export default function IndexRedirect() {
    const insets = useSafeAreaInsets()
    
    useEffect(() => {
        router.replace('/(onboarding)/welcome')
    }, [])

    return (
        <View style={[s.root, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
            <Text style={s.loading}>Loading...</Text>
        </View>
    )
}

const s = StyleSheet.create({
    root: { flex: 1, backgroundColor: BG, alignItems: 'center', justifyContent: 'center' },
    loading: { color: '#fff', fontSize: 16 },
})