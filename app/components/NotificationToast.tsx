import { Ionicons } from "@expo/vector-icons";
import React, { useEffect } from "react";
import { Animated, StyleSheet, Text, TouchableOpacity } from "react-native";
import { Notification } from "../constants/types";

interface NotificationToastProps {
  notification: Notification | null;
  onClose: () => void;
}

const NotificationToast = ({
  notification,
  onClose,
}: NotificationToastProps) => {
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (notification) {
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.delay(3500),
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start(() => onClose());
    }
  }, [notification]);

  if (!notification) return null;

  const bgColor = notification.type === "warning" ? "#F97316" : "#10B981";

  return (
    <Animated.View
      style={[
        styles.notification,
        { backgroundColor: bgColor, opacity: fadeAnim },
      ]}
    >
      <Text style={styles.notificationText}>{notification.message}</Text>
      <TouchableOpacity onPress={onClose}>
        <Ionicons name="close" size={20} color="#fff" />
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  notification: {
    position: "absolute",
    top: 60,
    left: 16,
    right: 16,
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    zIndex: 1000,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  notificationText: {
    flex: 1,
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
  },
});

export default NotificationToast;
