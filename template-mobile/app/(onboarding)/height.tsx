import React, { useState } from 'react'
import { View, StyleSheet, Pressable, TextInput } from 'react-native'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { Text } from '@/components/ui/Text'
import { ACCENT, ACCENT_DIM, ACCENT_BORDER, BG } from '@/lib/theme'
import { router } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useOnboarding } from '@/contexts/OnboardingContext'

export default function HeightScreen() {
    const insets = useSafeAreaInsets()
    const { data, setField } = useOnboarding()
    const [input, setInput] = useState(String(data.height_cm || ''))

    const handleContinue = () => {
        const height = parseFloat(input)
        if (height >= 100 && height <= 250) {
            setField('height_cm', height)
            router.push('/(onboarding)/weight')
        }
    }

    return (
        <View style={[s.root, { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 20 }]}>
            <Animated.View entering={FadeInDown.delay(100).duration(400)} style={s.content}>
                <Text style={s.stepIndicator}>4 of 7</Text>

                <Text style={s.title}>What's your height?</Text>
                <Text style={s.subtitle}>Height helps calculate your daily calorie needs</Text>

                <View style={s.inputContainer}>
                    <TextInput
                        value={input}
                        onChangeText={setInput}
                        placeholder="175"
                        placeholderTextColor="rgba(255,255,255,0.2)"
                        keyboardType="decimal-pad"
                        style={s.input}
                    />
                    <Text style={s.unit}>cm</Text>
                </View>

                <Text style={s.hint}>{"Example: 175 cm (5'9\")"}</Text>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(200).duration(400)} style={s.navButtons}>
                <Pressable onPress={() => router.back()} style={s.backBtn}>
                    <Text style={s.backText}>← Back</Text>
                </Pressable>

                <Pressable
                    onPress={handleContinue}
                    disabled={!input || parseFloat(input) < 100 || parseFloat(input) > 250}
                    style={({ pressed }) => [
                        s.nextBtn,
                        (!input || parseFloat(input) < 100 || parseFloat(input) > 250) && s.nextBtnDisabled,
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
    title: { fontSize: 24, fontWeight: '800', color: '#fff', textAlign: 'center' },
    subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.4)', textAlign: 'center' },
    inputContainer: { alignItems: 'center', gap: 12 },
    input: {
        fontSize: 48,
        fontWeight: '800',
        color: ACCENT,
        textAlign: 'center',
        minWidth: 120,
    },
    unit: { fontSize: 16, color: 'rgba(255,255,255,0.5)' },
    hint: { fontSize: 12, color: 'rgba(255,255,255,0.3)', textAlign: 'center', marginTop: 8 },
    navButtons: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 20 },
    backBtn: { padding: 8 },
    backText: { fontSize: 14, color: 'rgba(255,255,255,0.5)' },
    nextBtn: { padding: 8 },
    nextBtnDisabled: { opacity: 0.3 },
    nextText: { fontSize: 16, fontWeight: '700', color: '#fff' },
})