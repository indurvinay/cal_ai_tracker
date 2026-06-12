import { FoodItem, PresetMealDemo } from '@/hooks/useMeals'

export const COMMON_FOOD_DATABASE: Omit<FoodItem, 'id'>[] = [
  { name: 'Grilled Chicken Breast', portion: '150g', calories: 248, proteinG: 46, carbsG: 0, fatG: 5, category: 'Protein' },
  { name: 'Salmon Fillet', portion: '150g', calories: 312, proteinG: 34, carbsG: 0, fatG: 18, category: 'Protein' },
  { name: 'Eggs', portion: '2 large', calories: 140, proteinG: 12, carbsG: 1, fatG: 10, category: 'Protein' },
  { name: 'Greek Yogurt', portion: '1 cup', calories: 100, proteinG: 17, carbsG: 6, fatG: 0, category: 'Dairy' },
  { name: 'Brown Rice', portion: '1 cup', calories: 216, proteinG: 5, carbsG: 45, fatG: 2, category: 'Grains' },
  { name: 'Sweet Potato', portion: '1 medium', calories: 135, proteinG: 3, carbsG: 31, fatG: 0, category: 'Vegetables' },
  { name: 'Avocado', portion: '1/2', calories: 120, proteinG: 1.5, carbsG: 6, fatG: 11, category: 'Fruits' },
  { name: 'Broccoli', portion: '1 cup', calories: 54, proteinG: 4, carbsG: 11, fatG: 0.5, category: 'Vegetables' },
  { name: 'Banana', portion: '1 medium', calories: 105, proteinG: 1, carbsG: 27, fatG: 0.4, category: 'Fruits' },
  { name: 'Protein Bar', portion: '1 bar', calories: 220, proteinG: 20, carbsG: 22, fatG: 7, category: 'Snacks' },
  { name: 'Almonds', portion: '1oz', calories: 172, proteinG: 6, carbsG: 6, fatG: 15, category: 'Snacks' },
  { name: 'Olive Oil', portion: '1 tbsp', calories: 119, proteinG: 0, carbsG: 0, fatG: 14, category: 'Oils' },
  { name: 'Spinach', portion: '2 cups', calories: 14, proteinG: 1.7, carbsG: 2.2, fatG: 0.2, category: 'Vegetables' },
]

export const PRESET_DEMO_MEALS: PresetMealDemo[] = [
  {
    id: 'pancakes',
    name: 'Pancakes with Berries',
    calories: 480,
    proteinG: 12,
    carbsG: 85,
    fatG: 10,
    image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80',
    items: [
      { name: 'Pancakes', portion: '3 medium', calories: 280, proteinG: 7, carbsG: 48, fatG: 6 },
      { name: 'Maple Syrup', portion: '2 tbsp', calories: 110, proteinG: 0, carbsG: 28, fatG: 0 },
      { name: 'Berries', portion: '1/2 cup', calories: 40, proteinG: 1, carbsG: 9, fatG: 0 },
      { name: 'Butter', portion: '1 tsp', calories: 50, proteinG: 0, carbsG: 0, fatG: 5 },
    ],
  },
  {
    id: 'caesar_salad',
    name: 'Chicken Caesar Salad',
    calories: 540,
    proteinG: 42,
    carbsG: 18,
    fatG: 34,
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=600&q=80',
    items: [
      { name: 'Grilled Chicken', portion: '120g', calories: 198, proteinG: 36.8, carbsG: 0, fatG: 4 },
      { name: 'Romaine Lettuce', portion: '3 cups', calories: 24, proteinG: 1.5, carbsG: 4.8, fatG: 0.4 },
      { name: 'Caesar Dressing', portion: '2 tbsp', calories: 170, proteinG: 0.5, carbsG: 2.2, fatG: 18 },
      { name: 'Parmesan', portion: '2 tbsp', calories: 60, proteinG: 5.2, carbsG: 1, fatG: 4 },
      { name: 'Croutons', portion: '1/2 cup', calories: 88, proteinG: 1, carbsG: 10, fatG: 3.6 },
    ],
  },
  {
    id: 'burger',
    name: 'Double Cheeseburger',
    calories: 890,
    proteinG: 52,
    carbsG: 72,
    fatG: 44,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80',
    items: [
      { name: 'Hamburger Bun', portion: '1 set', calories: 210, proteinG: 7, carbsG: 40, fatG: 2.5 },
      { name: 'Beef Patties', portion: '150g', calories: 330, proteinG: 34, carbsG: 0, fatG: 21 },
      { name: 'Cheddar Cheese', portion: '40g', calories: 160, proteinG: 10, carbsG: 0.5, fatG: 13.5 },
      { name: 'Fries', portion: '100g', calories: 140, proteinG: 1, carbsG: 28, fatG: 3 },
    ],
  },
]

export function calculateMifflinTargets(
  gender: 'male' | 'female' | 'prefer-not-to-say',
  weightKg: number,
  heightCm: number,
  age: number,
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'very_active',
  goal: 'lose' | 'maintain' | 'build'
): { calories: number; protein: number; carbs: number; fat: number } {
  let bmr = 0
  if (gender === 'male') {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + 5
  } else if (gender === 'female') {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 161
  } else {
    bmr = 10 * weightKg + 6.25 * heightCm - 5 * age - 25
  }

  const activityMultipliers: Record<'sedentary' | 'light' | 'moderate' | 'very_active', number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    very_active: 1.725,
  }

  const tdee = bmr * activityMultipliers[activityLevel]

  let calories = 0
  if (goal === 'lose') calories = Math.round(tdee - 500)
  else if (goal === 'build') calories = Math.round(tdee + 300)
  else calories = Math.round(tdee)

  const protein = Math.round(weightKg * 1.6)
  const fat = Math.round((calories * 0.25) / 9)
  const carbs = Math.round((calories - (protein * 4 + fat * 9)) / 4)

  return { calories, protein, carbs, fat }
}