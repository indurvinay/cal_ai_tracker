import { useMemo, useState } from 'react'
import { View, ScrollView, StyleSheet, Pressable, RefreshControl } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { Text } from '@/components/ui/Text'
import { Card } from '@/components/ui/Card'
import { useCalorieProfile, useTodaysMeals, useAddWater } from '@/hooks/useMeals'
import { MealType } from '@/hooks/useMeals'
import { MacroRings } from '@/components/MacroRings'
import { ACCENT, BG, BORDER } from '@/lib/theme'
import { Link } from 'expo-router'

export default function DashboardScreen() {
  const insets = useSafeAreaInsets()
  const [refreshing, setRefreshing] = useState(false)
  
  const { data: profile } = useCalorieProfile()
  const { data: dailyLog } = useTodaysMeals()
  const addWaterMutation = useAddWater()

  const todayCalories = dailyLog ? 
    Object.values(dailyLog.meals).reduce((sum, m) => sum + m.totalCalories, 0) : 0
  const todayProtein = dailyLog ?
    Math.round(Object.values(dailyLog.meals).reduce((sum, m) => sum + m.totalProtein, 0)) : 0
  const todayCarbs = dailyLog ?
    Math.round(Object.values(dailyLog.meals).reduce((sum, m) => sum + m.totalCarbs, 0)) : 0
  const todayFat = dailyLog ?
    Math.round(Object.values(dailyLog.meals).reduce((sum, m) => sum + m.totalFat, 0)) : 0

  const onRefresh = async () => {
    setRefreshing(true)
    setRefreshing(false)
  }

  const handleAddWater = (amount: number) => {
    addWaterMutation.mutate(amount)
  }

  const mealSlots: MealType[] = ['breakfast', 'lunch', 'dinner', 'snack']

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: BG }}
      contentContainerStyle={[s.container, { paddingTop: insets.top + 20 }]}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={ACCENT} />}
    >
      <View style={s.header}>
        <Text style={s.greeting}>
          Good {new Date().getHours() < 12 ? 'morning' : new Date().getHours() < 17 ? 'afternoon' : 'evening'}
        </Text>
        <Link href="/(tabs)/profile" asChild>
          <Pressable style={s.profileBtn}>
            <View style={s.avatar}>
              <Text style={s.avatarText}>{profile?.name?.[0] || 'U'}</Text>
            </View>
          </Pressable>
        </Link>
      </View>

      <Text style={s.date}>
        {new Date().toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })}
      </Text>

      <View style={s.streakBadge}>
        <Text style={s.streakText}>🔥 {profile?.streakCurrent || 0} day streak</Text>
      </View>

      <MacroRings
        protein={{ current: todayProtein, target: profile?.dailyProteinTarget || 150 }}
        carbs={{ current: todayCarbs, target: profile?.dailyCarbsTarget || 200 }}
        fat={{ current: todayFat, target: profile?.dailyFatTarget || 65 }}
        calories={{ current: todayCalories, target: profile?.dailyCalorieTarget || 2000 }}
        size={200}
      />

      <View style={s.waterCard}>
        <View style={s.waterHeader}>
          <Text style={s.waterTitle}>💧 Water Intake</Text>
          <Text style={s.waterValue}>
            {dailyLog?.waterIntakeMl || 0} / {dailyLog?.waterGoalMl || 2000} ml
          </Text>
        </View>
        <View style={s.waterBar}>
          <View style={[s.waterFill, { 
            width: `${Math.min(100, ((dailyLog?.waterIntakeMl || 0) / 2000) * 100)}%` 
          }]} />
        </View>
        <View style={s.waterButtons}>
          <Pressable onPress={() => handleAddWater(250)} style={s.waterBtn}>
            <Text style={s.waterBtnText}>+250ml</Text>
          </Pressable>
          <Pressable onPress={() => handleAddWater(500)} style={s.waterBtn}>
            <Text style={s.waterBtnText}>+500ml</Text>
          </Pressable>
        </View>
      </View>

      <View style={s.mealSection}>
        <Text style={s.sectionTitle}>Today's Meals</Text>
        
        {mealSlots.map((slot) => {
          const meal = dailyLog?.meals[slot]
          const hasItems = meal && meal.items.length > 0
          
          return (
            <Link key={slot} href={`/scanner?mealType=${slot}` as any} asChild>
              <Pressable style={s.mealCard}>
                <View style={s.mealHeader}>
                  <Text style={s.mealName}>{slot.charAt(0).toUpperCase() + slot.slice(1)}</Text>
                  <Text style={s.mealCalories}>{meal?.totalCalories || 0} kcal</Text>
                </View>
                {hasItems ? (
                  <Text style={s.mealItems}>
                    {meal.items.map((item) => item.name).join(', ')}
                  </Text>
                ) : (
                  <Text style={s.mealEmpty}>Tap to add food</Text>
                )}
              </Pressable>
            </Link>
          )
        })}
      </View>
    </ScrollView>
  )
}

const s = StyleSheet.create({
  container: { paddingHorizontal: 20, paddingBottom: 100, gap: 16 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  greeting: { fontSize: 24, fontWeight: '800', color: '#fff' },
  date: { fontSize: 14, color: 'rgba(255,255,255,0.5)', marginTop: -12 },
  profileBtn: { padding: 8 },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: ACCENT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 18, fontWeight: '700', color: '#fff' },
  streakBadge: {
    backgroundColor: 'rgba(255,107,107,0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    alignSelf: 'flex-start',
    marginTop: -8,
  },
  streakText: { fontSize: 12, fontWeight: '600', color: ACCENT },
  waterCard: {
    backgroundColor: 'rgba(26,26,26,0.8)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: BORDER,
  },
  waterHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  waterTitle: { fontSize: 14, fontWeight: '600', color: '#fff' },
  waterValue: { fontSize: 14, color: 'rgba(255,255,255,0.6)' },
  waterBar: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 12,
  },
  waterFill: {
    height: '100%',
    backgroundColor: '#3b82f6',
    borderRadius: 4,
  },
  waterButtons: { flexDirection: 'row', gap: 12 },
  waterBtn: {
    flex: 1,
    backgroundColor: 'rgba(59,130,246,0.1)',
    padding: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  waterBtnText: { fontSize: 12, fontWeight: '600', color: '#3b82f6' },
  mealSection: { marginTop: 8 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 12,
  },
  mealCard: {
    backgroundColor: 'rgba(26,26,26,0.8)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: BORDER,
    marginBottom: 12,
  },
  mealHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  mealName: { fontSize: 15, fontWeight: '600', color: '#fff' },
  mealCalories: { fontSize: 15, fontWeight: '700', color: ACCENT },
  mealItems: { fontSize: 12, color: 'rgba(255,255,255,0.6)' },
  mealEmpty: { fontSize: 12, color: 'rgba(255,255,255,0.3)', fontStyle: 'italic' },
})