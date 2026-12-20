import { useTheme } from "@/features/theme/context/theme-ctx-provider"
import { Dispatch, useEffect } from "react"
import { Text, TouchableOpacity, View } from "react-native"
import Animated, { useSharedValue, withSpring } from "react-native-reanimated"

interface Props {
  text?: string
  onClick?: Dispatch<any>
  type: "primary" | "secondary"
  disable?: boolean
  fontSize: number
}

const pulse = {
  from: {
    transform: [{ scale: 0.8 }],
  },
  to: {
    transform: [{ scale: 1 }],
  },
};

export default function WarppedButton({ onClick, text, type, disable, fontSize }: Props) {
  const { themeData } = useTheme()

  return (
    <TouchableOpacity
      style={{
        width: "100%",
      }}
      onPress={onClick}
      disabled={disable}
    >
      <Animated.View style={{
        width: "100%",
        padding: fontSize,
        borderRadius: 20,
        gap: 10,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: type === "primary" ? themeData.primary : type === "secondary" ? themeData.secondary : "",
        // animation
        animationName: pulse,
        animationDuration: '0.5s',
        animationTimingFunction: 'ease-in-out',
        animationDirection: 'alternate',
      }}>
        {
          text && <Text style={{
            fontWeight: "bold",
            color: type === "primary" ? themeData.on_primary : themeData.dark,
            fontSize
          }}>{text}</Text>
        }
      </Animated.View>
    </TouchableOpacity>
  )
}