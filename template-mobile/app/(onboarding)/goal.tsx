import React from 'react'
import { View, StyleSheet, Pressable } from 'react-native'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { Text } from '@/components/ui/Text'
import { ACCENT_DIM, BG } from '@/lib/theme'
import { router } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useOnboarding } from '@/contexts/OnboardingContext'
import { OptionSelector } from '@/components/onboarding/OptionSelector'

const goalOptions: { label: string; value: 'lose' | 'maintain' | 'build'; icon: string }[] = [
    { label: 'Lose Weight', value: 'lose', icon: '⚖️' },
    { label: 'Maintain Weight', value: 'maintain', icon: '⚪' },
    { label: 'Build Muscle', value: 'build', icon: '💪' },
]

export default function GoalScreen() {
    const insets = useSafeAreaInsets()
    const { data, setField } = useOnboarding()

    return (
        <View style={[s.root, { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 20 }]}>
            <Animated.View entering={FadeInDown.delay(100).duration(400)} style={s.content}>
                <Text style={s.stepIndicator}>7 of 7</Text>

                <OptionSelector
                    title="What's your goal?"
                    subtitle="Choose your primary objective for calorie tracking"
                    options={goalOptions}
                    selected={data.goal}
                    onSelect={(value: 'lose' | 'maintain' | 'build') => setField('goal', value)}
                />
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(200).duration(400)} style={s.navButtons}>
                <Pressable onPress={() => router.back()} style={s.backBtn}>
                    <Text style={s.backText}>← Back</Text>
                </Pressable>

                <Pressable
                    onPress={() => router.push('/(onboarding)/calorie-goal')}
                    disabled={!data.goal}
                    style={({ pressed }) => [
                        s.nextBtn,
                        !data.goal && s.nextBtnDisabled,
                        pressed && { opacity: 0.8 },
                    ]}
                >
                    <Text style={s.nextText}>Continue →</Text>
                </Pressable>
            </Animated.View>
        </View>
    )
}

const s = StyleSheet.create({
    root: { flex: 1, paddingHorizontal: 24, backgroundColor: BG },
    content: { flex: 1, justifyContent: 'center', gap: 24 },
    stepIndicator: { fontSize: 12, color: 'rgba(255,255,255,0.3)', fontWeight: '600', letterSpacing: 1, textAlign: 'center', textTransform: 'uppercase' },
    navButtons: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 20 },
    backBtn: { padding: 8 },
    backText: { fontSize: 14, color: 'rgba(255,255,255,0.5)' },
    nextBtn: { padding: 8 },
    nextBtnDisabled: { opacity: 0.3 },
    nextText: { fontSize: 16, fontWeight: '700', color: '#fff' },
})