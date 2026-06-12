import React from 'react'
import { View, StyleSheet, Pressable } from 'react-native'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { Text } from '@/components/ui/Text'
import { ACCENT, BG } from '@/lib/theme'
import { LinearGradient } from 'expo-linear-gradient'
import { router } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

export default function WelcomeScreen() {
    const insets = useSafeAreaInsets()

    return (
        <View style={[s.root, { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 20 }]}>
            <Animated.View entering={FadeInDown.delay(100).duration(400)} style={s.content}>
                <View style={s.header}>
                    <Text style={s.stepIndicator}>1 of 7</Text>
                    <Text style={s.emoji}>🍽️</Text>
                    <Text style={s.title}>Welcome to Cal AI</Text>
                    <Text style={s.subtitle}>
                        Your personal calorie tracker powered by AI. Let's set up your profile to get started.
                    </Text>
                </View>

                <View style={s.stepsList}>
                    <View style={s.stepRow}>
                        <Text style={s.stepIcon}>👤</Text>
                        <Text style={s.stepText}>Personal details</Text>
                    </View>
                    <View style={s.stepRow}>
                        <Text style={s.stepIcon}>🎯</Text>
                        <Text style={s.stepText}>Your goal</Text>
                    </View>
                    <View style={s.stepRow}>
                        <Text style={s.stepIcon}>📊</Text>
                        <Text style={s.stepText}>Daily targets</Text>
                    </View>
                </View>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(300).duration(400)} style={s.buttons}>
                <Pressable
                    onPress={() => router.push('/(onboarding)/gender')}
                    style={({ pressed }) => [
                        s.primaryBtn,
                        { opacity: pressed ? 0.9 : 1 },
                    ]}
                >
                    <LinearGradient
                        colors={[ACCENT, ACCENT]}
                        style={s.btnGradient}
                    >
                        <Text style={s.btnText}>Get Started</Text>
                    </LinearGradient>
                </Pressable>
            </Animated.View>
        </View>
    )
}

const s = StyleSheet.create({
    root: { flex: 1, paddingHorizontal: 24, justifyContent: 'space-between', backgroundColor: BG },
    content: { flex: 1, justifyContent: 'center', gap: 32 },
    header: { alignItems: 'center', gap: 16 },
    stepIndicator: { fontSize: 12, color: 'rgba(255,255,255,0.3)', fontWeight: '600', letterSpacing: 1, textAlign: 'center', textTransform: 'uppercase' },
    emoji: { fontSize: 64 },
    title: { fontSize: 28, fontWeight: '800', color: '#fff', textAlign: 'center' },
    subtitle: { fontSize: 16, color: 'rgba(255,255,255,0.5)', textAlign: 'center', lineHeight: 24, maxWidth: 280 },
    stepsList: { gap: 16, paddingHorizontal: 20 },
    stepRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    stepIcon: { fontSize: 24 },
    stepText: { fontSize: 16, color: 'rgba(255,255,255,0.7)' },
    buttons: { gap: 12 },
    primaryBtn: { borderRadius: 16, overflow: 'hidden' },
    btnGradient: { height: 56, alignItems: 'center', justifyContent: 'center' },
    btnText: { fontSize: 16, fontWeight: '700', color: '#fff' },
})