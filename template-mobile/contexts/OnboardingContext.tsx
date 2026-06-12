import { createContext, useContext, useState, ReactNode } from 'react'
import { supabase } from '@/lib/supabase'

type OnboardingData = {
    gender: 'male' | 'female' | 'prefer-not-to-say' | null
    age: number | null
    height_cm: number | null
    weight_kg: number | null
    activity_level: 'sedentary' | 'light' | 'moderate' | 'very_active' | null
    goal: 'lose' | 'maintain' | 'build' | null
    daily_calorie_target: number | null
    daily_protein_target: number | null
    daily_carbs_target: number | null
    daily_fat_target: number | null
}

type OnboardingContextType = {
    data: OnboardingData
    setField: <K extends keyof OnboardingData>(field: K, value: OnboardingData[K]) => void
    saveAll: () => Promise<boolean>
    loading: boolean
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(undefined)

export function OnboardingProvider({ children }: { children: ReactNode }) {
    const [data, setData] = useState<OnboardingData>({
        gender: null,
        age: null,
        height_cm: null,
        weight_kg: null,
        activity_level: null,
        goal: null,
        daily_calorie_target: null,
        daily_protein_target: null,
        daily_carbs_target: null,
        daily_fat_target: null,
    })
    const [loading, setLoading] = useState(false)

    function setField<K extends keyof OnboardingData>(field: K, value: OnboardingData[K]) {
        setData(prev => ({ ...prev, [field]: value }))
    }

    async function saveAll() {
        setLoading(true)
        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) {
                console.error('[Onboarding] No authenticated user found')
                return false
            }

            // Use default values for any null fields to satisfy DB constraints
            const defaults: OnboardingData = {
                gender: 'male',
                age: 26,
                height_cm: 175,
                weight_kg: 70,
                activity_level: 'moderate',
                goal: 'lose',
                daily_calorie_target: 2000,
                daily_protein_target: 150,
                daily_carbs_target: 200,
                daily_fat_target: 65,
            }

            const profileData = {
                id: user.id,
                name: user.email?.split('@')[0] || 'User',
                age: data.age ?? defaults.age,
                gender: data.gender ?? defaults.gender,
                weight_kg: data.weight_kg ?? defaults.weight_kg,
                height_cm: data.height_cm ?? defaults.height_cm,
                activity_level: data.activity_level ?? defaults.activity_level,
                goal: data.goal ?? defaults.goal,
                daily_calorie_target: data.daily_calorie_target ?? defaults.daily_calorie_target,
                daily_protein_target: data.daily_protein_target ?? defaults.daily_protein_target,
                daily_carbs_target: data.daily_carbs_target ?? defaults.daily_carbs_target,
                daily_fat_target: data.daily_fat_target ?? defaults.daily_fat_target,
                is_onboarding_completed: true,
            }

            const { error: profileError } = await supabase
                .from('profiles')
                .upsert(profileData)

            if (profileError) {
                console.error('[Onboarding] Database error:', profileError.message)
                throw profileError
            }

            setLoading(false)
            return true
        } catch (error) {
            setLoading(false)
            console.error('[Onboarding] Save error:', error)
            return false
        }
    }

    return (
        <OnboardingContext.Provider value={{ data, setField, saveAll, loading }}>
            {children}
        </OnboardingContext.Provider>
    )
}

export function useOnboarding() {
    const context = useContext(OnboardingContext)
    if (!context) throw new Error('useOnboarding must be used within OnboardingProvider')
    return context
}