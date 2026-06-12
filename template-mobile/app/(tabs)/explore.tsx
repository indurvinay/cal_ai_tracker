import { useMemo, useState } from 'react'
import {
    View,
    ScrollView,
    StyleSheet,
    Pressable,
    RefreshControl,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useQueryClient } from '@tanstack/react-query'
import { Text } from '@/components/ui/Text'
import { Card } from '@/components/ui/Card'
import { BG, BORDER, TEXT_PRIMARY, TEXT_SECONDARY, TEXT_TERTIARY, ACCENT } from '@/lib/theme'
import { TAB_BAR_CLEARANCE } from '@/components/TabBar'
import { useTodaysMeals, MealType } from '@/hooks/useMeals'

export default function HistoryScreen() {
    const insets = useSafeAreaInsets()
    const [refreshing, setRefreshing] = useState(false)
    const queryClient = useQueryClient()
    const { data: dailyLog } = useTodaysMeals()

    const onRefresh = async () => {
        setRefreshing(true)
        await queryClient.invalidateQueries({ queryKey: ['meals'] })
        setRefreshing(false)
    }

    const mealSlots: MealType[] = ['breakfast', 'lunch', 'dinner', 'snack']

    return (
        <ScrollView
            style={{ flex: 1, backgroundColor: BG }}
            contentContainerStyle={[s.container, { paddingTop: insets.top + 16, paddingBottom: TAB_BAR_CLEARANCE + 16 }]}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={ACCENT} />}
            showsVerticalScrollIndicator={false}
        >
            <View style={s.header}>
                <Text style={s.title}>Meal History</Text>
                <Text style={s.subtitle}>Your logged meals for today</Text>
            </View>

            {mealSlots.map((slot) => {
                const meal = dailyLog?.meals[slot]
                const hasItems = meal && meal.items.length > 0
                
                return (
                    <Card key={slot} style={s.mealCard}>
                        <View style={s.mealHeader}>
                            <Text style={s.mealName}>{slot.charAt(0).toUpperCase() + slot.slice(1)}</Text>
                            <Text style={s.mealCalories}>{meal?.totalCalories || 0} kcal</Text>
                        </View>
                        
                        {hasItems ? (
                            meal.items.map((item) => (
                                <View key={item.id} style={s.itemRow}>
                                    <View style={{ flex: 1 }}>
                                        <Text style={s.itemName}>{item.name}</Text>
                                        <Text style={s.itemPortion}>{item.portion}</Text>
                                    </View>
                                    <Text style={s.itemCalories}>{item.calories} kcal</Text>
                                </View>
                            ))
                        ) : (
                            <Text style={s.emptyText}>No items logged</Text>
                        )}
                    </Card>
                )
            })}
        </ScrollView>
    )
}

const s = StyleSheet.create({
    container: { paddingHorizontal: 20, gap: 12 },
    header: { gap: 4, marginBottom: 2 },
    title: { fontSize: 24, fontWeight: '800', color: TEXT_PRIMARY, letterSpacing: -0.5 },
    subtitle: { fontSize: 13, color: TEXT_SECONDARY },
    mealCard: { gap: 8, paddingVertical: 12 },
    mealHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
    mealName: { fontSize: 15, fontWeight: '700', color: TEXT_PRIMARY, textTransform: 'capitalize' },
    mealCalories: { fontSize: 15, fontWeight: '600', color: ACCENT },
    itemRow: { flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 4 },
    itemName: { fontSize: 13, color: TEXT_PRIMARY },
    itemPortion: { fontSize: 11, color: TEXT_SECONDARY, marginTop: 2 },
    itemCalories: { fontSize: 12, color: TEXT_TERTIARY },
    emptyText: { fontSize: 12, color: TEXT_TERTIARY, fontStyle: 'italic', textAlign: 'center', padding: 12 },
})