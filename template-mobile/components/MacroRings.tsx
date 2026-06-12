import React, { useEffect } from 'react'
import { View, StyleSheet } from 'react-native'
import Svg, { Circle } from 'react-native-svg'
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated'
import { Text } from '@/components/ui/Text'

const AnimatedCircle = Animated.createAnimatedComponent(Circle)

interface MacroRingsProps {
  protein: { current: number; target: number }
  carbs: { current: number; target: number }
  fat: { current: number; target: number }
  calories: { current: number; target: number }
  size?: number
}

export function MacroRings({
  protein,
  carbs,
  fat,
  calories,
  size = 220,
}: MacroRingsProps) {
  const strokeWidth = 12
  const gap = 6
  const center = size / 2
  const rProtein = (size / 2) - strokeWidth - 5
  const rCarbs = rProtein - strokeWidth - gap
  const rFat = rCarbs - strokeWidth - gap

  const cProtein = 2 * Math.PI * rProtein
  const cCarbs = 2 * Math.PI * rCarbs
  const cFat = 2 * Math.PI * rFat

  // Animated progress values
  const proteinProgress = useSharedValue(0)
  const carbsProgress = useSharedValue(0)
  const fatProgress = useSharedValue(0)
  const calorieProgress = useSharedValue(0)

  useEffect(() => {
    const pctProtein = Math.min(100, (protein.current / (protein.target || 1)) * 100)
    const pctCarbs = Math.min(100, (carbs.current / (carbs.target || 1)) * 100)
    const pctFat = Math.min(100, (fat.current / (fat.target || 1)) * 100)
    const pctCalories = Math.min(100, (calories.current / (calories.target || 1)) * 100)

    proteinProgress.value = withDelay(100, withTiming(pctProtein, { duration: 1200, easing: Easing.cubic }))
    carbsProgress.value = withDelay(300, withTiming(pctCarbs, { duration: 1200, easing: Easing.cubic }))
    fatProgress.value = withDelay(500, withTiming(pctFat, { duration: 1200, easing: Easing.cubic }))
    calorieProgress.value = withTiming(pctCalories, { duration: 1200, easing: Easing.cubic })
  }, [protein, carbs, fat, calories])

  const proteinAnimatedProps = useAnimatedProps(() => ({
    strokeDashoffset: cProtein - (proteinProgress.value * cProtein) / 100,
  }))

  const carbsAnimatedProps = useAnimatedProps(() => ({
    strokeDashoffset: cCarbs - (carbsProgress.value * cCarbs) / 100,
  }))

  const fatAnimatedProps = useAnimatedProps(() => ({
    strokeDashoffset: cFat - (fatProgress.value * cFat) / 100,
  }))

  const pct = Math.min(100, (calories.current / (calories.target || 1)) * 100)
  const remaining = Math.max(0, calories.target - calories.current)

  return (
    <View style={s.container} id="component-macro-rings">
      <View style={{ width: size, height: size }}>
        <Svg width={size} height={size} style={{ transform: [{ rotate: '-90deg' }] }}>
          <Circle
            cx={center}
            cy={center}
            r={rProtein}
            fill="transparent"
            stroke="#1e3a8a"
            strokeWidth={strokeWidth}
            opacity={0.2}
          />
          <AnimatedCircle
            cx={center}
            cy={center}
            r={rProtein}
            fill="transparent"
            stroke="#3b82f6"
            strokeWidth={strokeWidth}
            strokeDasharray={cProtein}
            strokeLinecap="round"
            animatedProps={proteinAnimatedProps}
          />

          <Circle
            cx={center}
            cy={center}
            r={rCarbs}
            fill="transparent"
            stroke="#78350f"
            strokeWidth={strokeWidth}
            opacity={0.2}
          />
          <AnimatedCircle
            cx={center}
            cy={center}
            r={rCarbs}
            fill="transparent"
            stroke="#f59e0b"
            strokeWidth={strokeWidth}
            strokeDasharray={cCarbs}
            strokeLinecap="round"
            animatedProps={carbsAnimatedProps}
          />

          <Circle
            cx={center}
            cy={center}
            r={rFat}
            fill="transparent"
            stroke="#7f1d1d"
            strokeWidth={strokeWidth}
            opacity={0.2}
          />
          <AnimatedCircle
            cx={center}
            cy={center}
            r={rFat}
            fill="transparent"
            stroke="#ef4444"
            strokeWidth={strokeWidth}
            strokeDasharray={cFat}
            strokeLinecap="round"
            animatedProps={fatAnimatedProps}
          />
        </Svg>

        <View style={s.centerText}>
          <Text style={s.percent}>{Math.round(pct)}%</Text>
          <Text style={s.label}>BUDGET MET</Text>
          <View style={s.divider} />
          <Text style={s.kcal}>{remaining.toLocaleString()}</Text>
          <Text style={s.kcalLabel}>kcal left</Text>
        </View>
      </View>

      <View style={s.legend}>
        <View style={s.legendItem}>
          <View style={[s.dot, { backgroundColor: '#3b82f6' }]} />
          <Text style={s.legendLabel}>Protein {protein.current}g/{protein.target}g</Text>
        </View>
        <View style={s.legendItem}>
          <View style={[s.dot, { backgroundColor: '#f59e0b' }]} />
          <Text style={s.legendLabel}>Carbs {carbs.current}g/{carbs.target}g</Text>
        </View>
        <View style={s.legendItem}>
          <View style={[s.dot, { backgroundColor: '#ef4444' }]} />
          <Text style={s.legendLabel}>Fat {fat.current}g/{fat.target}g</Text>
        </View>
      </View>
    </View>
  )
}

const s = StyleSheet.create({
  container: { alignItems: 'center' },
  centerText: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  percent: { fontSize: 32, fontWeight: '900', color: '#ff6b6b', letterSpacing: -1 },
  label: { fontSize: 10, fontWeight: '900', color: 'rgba(255,255,255,0.4)', letterSpacing: 1, textTransform: 'uppercase' },
  divider: { height: 1, width: 48, backgroundColor: 'rgba(255,255,255,0.1)', marginVertical: 6 },
  kcal: { fontSize: 20, fontWeight: '900', color: '#fff', letterSpacing: -0.5 },
  kcalLabel: { fontSize: 10, fontWeight: '800', color: 'rgba(255,255,255,0.4)', letterSpacing: 1, textTransform: 'uppercase' },
  legend: { flexDirection: 'row', gap: 16, marginTop: 24 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  legendLabel: { fontSize: 11, color: 'rgba(255,255,255,0.7)' },
})