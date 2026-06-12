import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack'

export interface FoodItem {
  id: string
  name: string
  portion: string
  calories: number
  proteinG: number
  carbsG: number
  fatG: number
  confidence?: number
  category?: string
  imageUri?: string
  isCustom?: boolean
}

export interface Meal {
  id: string
  type: MealType
  name: string
  items: FoodItem[]
  totalCalories: number
  totalProtein: number
  totalCarbs: number
  totalFat: number
  timeLogged: string
}

export interface DailyLog {
  date: string
  meals: Record<MealType, Meal>
  waterIntakeMl: number
  waterGoalMl: number
  weightKg?: number
  reflection?: string
}

export interface CalorieProfile {
  id: string
  name: string
  age: number
  gender: 'male' | 'female' | 'prefer-not-to-say'
  weightKg: number
  heightCm: number
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'very_active'
  goal: 'lose' | 'maintain' | 'build'
  dailyCalorieTarget: number
  dailyProteinTarget: number
  dailyCarbsTarget: number
  dailyFatTarget: number
  isOnboardingCompleted: boolean
  streakCurrent: number
  streakLongest: number
  streakLastDate?: string
  isPremium: boolean
  breakfastReminder: boolean
  lunchReminder: boolean
  dinnerReminder: boolean
}

export interface PresetMealDemo {
  id: string
  name: string
  calories: number
  proteinG: number
  carbsG: number
  fatG: number
  image: string
  items: Omit<FoodItem, 'id'>[]
}

function getTodayDate(): string {
  return new Date().toISOString().split('T')[0]
}

export function useCalorieProfile() {
  return useQuery<CalorieProfile | null>({
    queryKey: ['profile'],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return null

      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single()

      if (!profile) {
        const [first] = user.email?.split('@') ?? ['User']
        return {
          id: user.id,
          name: first,
          age: 26,
          gender: 'male',
          weightKg: 75,
          heightCm: 178,
          activityLevel: 'moderate',
          goal: 'lose',
          dailyCalorieTarget: 2000,
          dailyProteinTarget: 150,
          dailyCarbsTarget: 200,
          dailyFatTarget: 65,
          isOnboardingCompleted: false,
          streakCurrent: 0,
          streakLongest: 0,
          isPremium: false,
          breakfastReminder: true,
          lunchReminder: true,
          dinnerReminder: true,
        } as CalorieProfile
      }

      // Map database snake_case to interface camelCase
      return {
        id: profile.id,
        name: profile.name,
        age: profile.age,
        gender: profile.gender,
        weightKg: profile.weight_kg,
        heightCm: profile.height_cm,
        activityLevel: profile.activity_level,
        goal: profile.goal,
        dailyCalorieTarget: profile.daily_calorie_target,
        dailyProteinTarget: profile.daily_protein_target,
        dailyCarbsTarget: profile.daily_carbs_target,
        dailyFatTarget: profile.daily_fat_target,
        isOnboardingCompleted: profile.is_onboarding_completed,
        streakCurrent: profile.streak_current || 0,
        streakLongest: profile.streak_longest || 0,
        streakLastDate: profile.streak_last_date,
        isPremium: profile.is_premium || false,
        breakfastReminder: profile.breakfast_reminder ?? true,
        lunchReminder: profile.lunch_reminder ?? true,
        dinnerReminder: profile.dinner_reminder ?? true,
      } as CalorieProfile
    },
  })
}

export function useTodaysMeals(date?: string) {
  return useQuery<DailyLog>({
    queryKey: ['meals', date || getTodayDate()],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('Not authenticated')

      const targetDate = date || getTodayDate()

      const { data: meals } = await supabase
        .from('meals')
        .select('*, meal_items(*)')
        .eq('user_id', user.id)
        .eq('log_date', targetDate)

      const { data: dailyLog } = await supabase
        .from('daily_logs')
        .select('*')
        .eq('user_id', user.id)
        .eq('log_date', targetDate)
        .single()

      const emptyMeal = (type: MealType): Meal => ({
        id: `${type}-${targetDate}`,
        type,
        name: type.charAt(0).toUpperCase() + type.slice(1),
        items: [],
        totalCalories: 0,
        totalProtein: 0,
        totalCarbs: 0,
        totalFat: 0,
        timeLogged: '',
      })

      const mealsByType: Record<MealType, Meal> = {
        breakfast: emptyMeal('breakfast'),
        lunch: emptyMeal('lunch'),
        dinner: emptyMeal('dinner'),
        snack: emptyMeal('snack'),
      }

      meals?.forEach((meal) => {
        const typedMeal = meal as any
        mealsByType[typedMeal.type as MealType] = {
          id: typedMeal.id,
          type: typedMeal.type,
          name: typedMeal.name,
          items: typedMeal.meal_items || [],
          totalCalories: typedMeal.total_calories || 0,
          totalProtein: typedMeal.total_protein || 0,
          totalCarbs: typedMeal.total_carbs || 0,
          totalFat: typedMeal.total_fat || 0,
          timeLogged: typedMeal.time_logged || '',
        }
      })

      return {
        date: targetDate,
        meals: mealsByType,
        waterIntakeMl: dailyLog?.water_intake_ml || 0,
        waterGoalMl: dailyLog?.water_goal_ml || 2000,
        weightKg: dailyLog?.recorded_weight_kg,
        reflection: dailyLog?.reflection,
      }
    },
  })
}

export function useLogMeal() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (params: {
      mealType: MealType
      mealName: string
      items: Omit<FoodItem, 'id'>[]
      totalCalories: number
      totalProtein: number
      totalCarbs: number
      totalFat: number
    }) => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('Not authenticated')

      const todayDate = getTodayDate()

      const { data: meal, error: mealErr } = await supabase
        .from('meals')
        .insert({
          user_id: user.id,
          log_date: todayDate,
          type: params.mealType,
          name: params.mealName,
          total_calories: params.totalCalories,
          total_protein: params.totalProtein,
          total_carbs: params.totalCarbs,
          total_fat: params.totalFat,
        })
        .select()
        .single()

      if (mealErr) throw mealErr

      if (params.items.length > 0) {
        const itemsToInsert = params.items.map((item) => ({
          meal_id: meal.id,
          name: item.name,
          portion: item.portion,
          calories: item.calories,
          protein_g: item.proteinG,
          carbs_g: item.carbsG,
          fat_g: item.fatG,
          confidence: item.confidence,
          category: item.category,
          image_uri: item.imageUri,
          is_custom: item.isCustom,
        }))

        await supabase.from('meal_items').insert(itemsToInsert)
      }

      return meal
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meals'] })
    },
  })
}

export function useUpdateProfile() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (profile: Partial<CalorieProfile>) => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('Not authenticated')

      // Map camelCase to snake_case for database
      const dbProfile: any = { ...profile }
      if (profile.weightKg !== undefined) dbProfile.weight_kg = profile.weightKg
      if (profile.heightCm !== undefined) dbProfile.height_cm = profile.heightCm
      if (profile.activityLevel !== undefined) dbProfile.activity_level = profile.activityLevel
      if (profile.dailyCalorieTarget !== undefined) dbProfile.daily_calorie_target = profile.dailyCalorieTarget
      if (profile.dailyProteinTarget !== undefined) dbProfile.daily_protein_target = profile.dailyProteinTarget
      if (profile.dailyCarbsTarget !== undefined) dbProfile.daily_carbs_target = profile.dailyCarbsTarget
      if (profile.dailyFatTarget !== undefined) dbProfile.daily_fat_target = profile.dailyFatTarget

      const { error } = await supabase
        .from('profiles')
        .update(dbProfile)
        .eq('id', user.id)

      if (error) throw error
      return profile
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] })
    },
  })
}

export function useAddWater() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (amountMl: number) => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('Not authenticated')

      const todayDate = getTodayDate()

      const { data: existing } = await supabase
        .from('daily_logs')
        .select('water_intake_ml')
        .eq('user_id', user.id)
        .eq('log_date', todayDate)
        .single()

      if (existing) {
        await supabase
          .from('daily_logs')
          .update({ water_intake_ml: (existing.water_intake_ml || 0) + amountMl })
          .eq('user_id', user.id)
          .eq('log_date', todayDate)
      } else {
        await supabase
          .from('daily_logs')
          .insert({
            user_id: user.id,
            log_date: todayDate,
            water_intake_ml: amountMl,
          })
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['meals'] })
    },
  })
}