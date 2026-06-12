import React from 'react'
import { View, StyleSheet, Pressable } from 'react-native'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { Text } from '@/components/ui/Text'
import { ACCENT_DIM, BG } from '@/lib/theme'
import { router } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useOnboarding } from '@/contexts/OnboardingContext'
import { OptionSelector } from '@/components/onboarding/OptionSelector'

const activityOptions: { label: string; value: 'sedentary' | 'light' | 'moderate' | 'very_active'; icon: string }[] = [
    { label: 'Sedentary', value: 'sedentary', icon: '🛋️' },
    { label: 'Lightly Active', value: 'light', icon: '🚶' },
    { label: 'Moderately Active', value: 'moderate', icon: '🏃' },
    { label: 'Very Active', value: 'very_active', icon: '🏃‍♂️' },
]

export default function ActivityScreen() {
    const insets = useSafeAreaInsets()
    const { data, setField } = useOnboarding()

    return (
        <View style={[s.root, { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 20 }]}>
            <Animated.View entering={FadeInDown.delay(100).duration(400)} style={s.content}>
                <Text style={s.stepIndicator}>6 of 7</Text>

                <OptionSelector
                    title="Activity Level"
                    subtitle="How often do you exercise or move throughout the day?"
                    options={activityOptions}
                    selected={data.activity_level}
                    onSelect={(value: 'sedentary' | 'light' | 'moderate' | 'very_active') => setField('activity_level', value)}
                />
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(200).duration(400)} style={s.navButtons}>
                <Pressable onPress={() => router.back()} style={s.backBtn}>
                    <Text style={s.backText}>← Back</Text>
                </Pressable>

                <Pressable
                    onPress={() => router.push('/(onboarding)/goal')}
                    disabled={!data.activity_level}
                    style={({ pressed }) => [
                        s.nextBtn,
                        !data.activity_level && s.nextBtnDisabled,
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