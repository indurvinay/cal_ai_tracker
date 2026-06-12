import React from 'react'
import { View, StyleSheet, Pressable } from 'react-native'
import Animated, { FadeInDown } from 'react-native-reanimated'
import { Text } from '@/components/ui/Text'
import { ACCENT_DIM, BG } from '@/lib/theme'

type OptionSelectorProps<T> = {
    title: string
    subtitle?: string
    options: { label: string; value: T; icon: string }[]
    selected: T | null
    onSelect: (value: T) => void
}

export function OptionSelector<T extends string>({ title, subtitle, options, selected, onSelect }: OptionSelectorProps<T>) {
    return (
        <View style={s.optionContainer}>
            <Text style={s.title}>{title}</Text>
            {subtitle && <Text style={s.subtitle}>{subtitle}</Text>}

            <View style={s.optionsGrid}>
                {options.map((option, index) => (
                    <Animated.View
                        key={option.value}
                        entering={FadeInDown.delay(100 + index * 50).duration(300)}
                    >
                        <Pressable
                            onPress={() => onSelect(option.value)}
                            style={({ pressed }) => [
                                s.optionButton,
                                selected === option.value && s.optionSelected,
                                pressed && { opacity: 0.8 },
                            ]}
                        >
                            <Text style={s.optionIcon}>{option.icon}</Text>
                            <Text style={[s.optionLabel, selected === option.value && s.optionLabelSelected]}>
                                {option.label}
                            </Text>
                        </Pressable>
                    </Animated.View>
                ))}
            </View>
        </View>
    )
}

const s = StyleSheet.create({
    optionContainer: { gap: 12 },
    title: { fontSize: 24, fontWeight: '800', color: '#fff', textAlign: 'center' },
    subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.4)', textAlign: 'center' },
    optionsGrid: { gap: 12, marginTop: 8 },
    optionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        padding: 16,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.09)',
    },
    optionSelected: {
        backgroundColor: ACCENT_DIM,
        borderColor: 'rgba(14,165,164,0.5)',
    },
    optionIcon: { fontSize: 24 },
    optionLabel: { fontSize: 16, fontWeight: '600', color: 'rgba(255,255,255,0.6)' },
    optionLabelSelected: { color: '#fff' },
})