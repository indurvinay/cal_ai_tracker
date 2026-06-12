import React, { useMemo, useState } from 'react'
import { View, StyleSheet, Pressable, TextInput } from 'react-native'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { Text } from '@/components/ui/Text'
import { ACCENT, BG } from '@/lib/theme'
import { router } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useOnboarding } from '@/contexts/OnboardingContext'
import { LinearGradient } from 'expo-linear-gradient'
import { calculateMifflinTargets } from '@/src/data/foodDatabase'

export default function CalorieGoalScreen() {
    const insets = useSafeAreaInsets()
    const { data, setField, saveAll, loading } = useOnboarding()
    const [calorieInput, setCalorieInput] = useState('')

    const targets = useMemo(() => {
        if (!data.gender || !data.weight_kg || !data.height_cm || !data.age || !data.activity_level || !data.goal) {
            return { calories: 2000, protein: 150, carbs: 200, fat: 65 }
        }
        return calculateMifflinTargets(
            data.gender as 'male' | 'female' | 'prefer-not-to-say',
            data.weight_kg,
            data.height_cm,
            data.age,
            data.activity_level,
            data.goal
        )
    }, [data.gender, data.weight_kg, data.height_cm, data.age, data.activity_level, data.goal])

    const handleComplete = async () => {
        const finalCalories = parseInt(calorieInput, 10) || targets.calories
        setField('daily_calorie_target', finalCalories)
        setField('daily_protein_target', targets.protein)
        setField('daily_carbs_target', targets.carbs)
        setField('daily_fat_target', targets.fat)
        const success = await saveAll()
        if (success) {
            router.replace('/(tabs)')
        }
    }

    return (
        <View style={[s.root, { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 20 }]}>
            <Animated.View entering={FadeInDown.delay(100).duration(400)} style={s.content}>
                <Text style={s.stepIndicator}>7 of 7</Text>

                <Text style={s.title}>Daily Calorie Goal</Text>
                <Text style={s.subtitle}>Based on your profile, we suggest:</Text>

                <View style={s.calorieContainer}>
                    <Text style={s.calorieValue}>{targets.calories}</Text>
                    <Text style={s.calorieUnit}>calories/day</Text>
                </View>

                <View style={s.macroRow}>
                    <View style={s.macroItem}>
                        <Text style={s.macroValue}>{targets.protein}g</Text>
                        <Text style={s.macroLabel}>Protein</Text>
                    </View>
                    <View style={s.macroItem}>
                        <Text style={s.macroValue}>{targets.carbs}g</Text>
                        <Text style={s.macroLabel}>Carbs</Text>
                    </View>
                    <View style={s.macroItem}>
                        <Text style={s.macroValue}>{targets.fat}g</Text>
                        <Text style={s.macroLabel}>Fat</Text>
                    </View>
                </View>

                <View style={s.inputWrapper}>
                    <TextInput
                        value={calorieInput}
                        onChangeText={setCalorieInput}
                        placeholder={String(targets.calories)}
                        placeholderTextColor="rgba(255,255,255,0.2)"
                        keyboardType="number-pad"
                        style={s.input}
                    />
                    <Text style={s.inputLabel}>Adjust if needed</Text>
                </View>

                <View style={s.infoBox}>
                    <Text style={s.infoText}>
                        Calculated using Mifflin-St Jeor equation for {data.goal?.replace('_', ' ')} goal
                    </Text>
                </View>
            </Animated.View>

            <Animated.View entering={FadeInDown.delay(200).duration(400)} style={s.navButtons}>
                <Pressable onPress={() => router.back()} disabled={loading} style={s.backBtn}>
                    <Text style={s.backText}>← Back</Text>
                </Pressable>

                <Pressable
                    onPress={handleComplete}
                    disabled={loading}
                    style={({ pressed }) => [
                        s.completeBtn,
                        loading && s.completeBtnDisabled,
                        pressed && { opacity: 0.8 },
                    ]}
                >
                    <LinearGradient
                        colors={[ACCENT, '#0d9488']}
                        style={[s.btnGradient, loading && { opacity: 0.5 }]}
                    >
                        <Text style={s.btnText}>{loading ? 'Saving...' : 'Complete Setup'}</Text>
                    </LinearGradient>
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
    calorieContainer: { alignItems: 'center', gap: 4 },
    calorieValue: { fontSize: 64, fontWeight: '900', color: ACCENT, letterSpacing: -2 },
    calorieUnit: { fontSize: 16, color: 'rgba(255,255,255,0.5)' },
    macroRow: { flexDirection: 'row', justifyContent: 'space-around' },
    macroItem: { alignItems: 'center' },
    macroValue: { fontSize: 16, fontWeight: '600', color: '#fff' },
    macroLabel: { fontSize: 11, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' },
    inputWrapper: { alignItems: 'center', gap: 8, marginTop: 20 },
    input: {
        fontSize: 24,
        fontWeight: '700',
        color: '#fff',
        textAlign: 'center',
        minWidth: 100,
    },
    inputLabel: { fontSize: 12, color: 'rgba(255,255,255,0.3)' },
    infoBox: { backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 12, padding: 12 },
    infoText: { fontSize: 12, color: 'rgba(255,255,255,0.4)', textAlign: 'center' },
    navButtons: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 20 },
    backBtn: { padding: 8 },
    backText: { fontSize: 14, color: 'rgba(255,255,255,0.5)' },
    completeBtn: { borderRadius: 16, overflow: 'hidden' },
    completeBtnDisabled: { opacity: 0.5 },
    btnGradient: { height: 56, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24 },
    btnText: { fontSize: 16, fontWeight: '700', color: '#fff' },
})