function getApiBaseUrl(): string {
  const explicit = process.env.EXPO_PUBLIC_API_BASE_URL
  if (explicit) return explicit.replace(/\/$/, '')

  if (typeof window !== 'undefined') {
    const host = window.location.hostname
    if (host) {
      if (host === 'localhost' || host === '127.0.0.1') {
        return 'http://localhost:3000'
      }
      return `http://${host}:3000`
    }
  }

  return 'http://localhost:3000'
}

const API_BASE_URL = getApiBaseUrl()

export async function analyzeFoodPhoto(params: {
  imageBase64: string
  mimeType?: string
  presetId?: string
}): Promise<{
  success: boolean
  mealName: string
  items: {
    name: string
    portion: string
    calories: number
    proteinG: number
    carbsG: number
    fatG: number
    fiberG?: number
    sugarG?: number
    sodiumMg?: number
    cholesterolMg?: number
    confidence: number
  }[]
  totalCalories: number
  totalProtein: number
  totalCarbs: number
  totalFat: number
  totalFiber: number
  totalSugar: number
  totalSodium: number
  totalCholesterol: number
  nutritionalRating: string
  tips: string
}> {
  const response = await fetch(`${API_BASE_URL}/api/analyze-food`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(params),
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({}))
    throw new Error(error.error || 'Failed to analyze food photo')
  }

  return response.json()
}

export async function getFoodDatabase(): Promise<
  { name: string; portion: string; calories: number; proteinG: number; carbsG: number; fatG: number; category?: string }[]
> {
  const response = await fetch(`${API_BASE_URL}/api/foods-db`)
  if (!response.ok) throw new Error('Failed to fetch food database')
  return response.json()
}
