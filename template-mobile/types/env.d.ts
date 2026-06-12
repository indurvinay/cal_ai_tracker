declare module 'expo-linear-gradient' {
  import React from 'react'
  import { ViewProps } from 'react-native'

  interface LinearGradientProps extends ViewProps {
    colors: string[]
    start?: { x: number; y: number }
    end?: { x: number; y: number }
    locations?: number[]
  }

  export class LinearGradient extends React.Component<LinearGradientProps> {}
  export default LinearGradient
}

declare module 'expo-web-browser' {
  export function openAuthSessionAsync(url: string, redirectUrl: string): Promise<{ type: string; url?: string }>
  export function maybeCompleteAuthSession(): void
}

declare module 'expo-blur' {
  import React from 'react'
  import { ViewProps } from 'react-native'

  interface BlurViewProps extends ViewProps {
    intensity?: number
    tint?: 'light' | 'dark' | 'default'
  }

  export class BlurView extends React.Component<BlurViewProps> {}
}

declare module 'expo-font' {
  export function useFonts(map: Record<string, any>): [boolean, Error | null]
  export function isLoaded(name: string): boolean
  export function loadAsync(map: Record<string, any>): Promise<void>
}

declare module 'expo-localization' {
  export function getLocales(): { languageCode?: string; regionCode?: string }[]
  export function getCalendars(): { calendar?: string }[]
  export function getTimeZone(): string
}

declare module 'expo-haptics' {
  export enum NotificationFeedbackType {
    Success = 'success',
    Warning = 'warning',
    Error = 'error',
  }
  export function notificationAsync(type: NotificationFeedbackType): Promise<void>
  export function impactAsync(style?: string): Promise<void>
  export function selectionAsync(): Promise<void>
}

declare module 'expo-splash-screen' {
  export function preventAutoHideAsync(): Promise<void>
  export function hideAsync(): Promise<void>
}

declare module 'expo-image-picker' {
  type MediaTypeOptions = {
    Images: string
    Videos: string
    All: string
  }

  type ImagePickerResult = {
    canceled: boolean
    assets?: {
      uri: string
      width: number
      height: number
      type?: string
    }[]
  }

  type ImagePickerOptions = {
    mediaTypes?: string
    allowsEditing?: boolean
    aspect?: [number, number]
    quality?: number
    base64?: boolean
  }

  type CameraOptions = ImagePickerOptions & {
    cameraType?: string
  }

  export const MediaTypeOptions: MediaTypeOptions
  export function launchImageLibraryAsync(options?: ImagePickerOptions): Promise<ImagePickerResult>
  export function launchCameraAsync(options?: CameraOptions): Promise<ImagePickerResult>
  export function requestCameraPermissionsAsync(): Promise<{ granted: boolean }>
  export function requestMediaLibraryPermissionsAsync(): Promise<{ granted: boolean }>
}