import { Stack } from 'expo-router'
import { BG } from '@/lib/theme'
import { OnboardingProvider } from '@/contexts/OnboardingContext'

export default function OnboardingLayout() {
    return (
        <OnboardingProvider>
            <Stack screenOptions={{ headerShown: false, animation: 'slide_from_right', contentStyle: { backgroundColor: BG } }}>
                <Stack.Screen name="welcome" options={{ title: 'Welcome' }} />
                <Stack.Screen name="gender" options={{ title: 'Gender' }} />
                <Stack.Screen name="age" options={{ title: 'Age' }} />
                <Stack.Screen name="height" options={{ title: 'Height' }} />
                <Stack.Screen name="weight" options={{ title: 'Weight' }} />
                <Stack.Screen name="activity" options={{ title: 'Activity Level' }} />
                <Stack.Screen name="goal" options={{ title: 'Goal' }} />
                <Stack.Screen name="calorie-goal" options={{ title: 'Calorie Goal' }} />
            </Stack>
        </OnboardingProvider>
    )
}