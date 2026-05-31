import React, { useState, useEffect } from "react";
import { View, Text, Switch, TextInput, StyleSheet, Button } from "react-native";
import Slider from "@react-native-community/slider";
import { useStore } from "../store/useStore";
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
} from "react-native-reanimated";

export default function SettingsScreen() {
    const [fontSize, setFontSize] = useState(16);

    const darkMode = useStore(s => s.darkMode);
    const toggleDarkMode = useStore(s => s.toggleDarkMode);

    const sessionOnly = useStore(s => s.sessionOnly);
    const toggleSessionOnly = useStore(s => s.toggleSessionOnly);

    const logout = useStore(s => s.logout);
    const user = useStore(s => s.user);

    const bgProgress = useSharedValue(darkMode ? 1 : 0);

    useEffect(() => {
        bgProgress.value = withTiming(
            darkMode ? 1 : 0,
            { duration: 500 }
        );
    }, [darkMode]);

    const animatedStyle = useAnimatedStyle(() => ({
        backgroundColor:
            bgProgress.value === 1
                ? "#222"
                : "#fff",
    }));

    return (
        <Animated.View style={[styles.container, animatedStyle]}>
            <View style={styles.row}>
                <Text>Dark Mode</Text>
                <Switch value={darkMode} onValueChange={toggleDarkMode} />
            </View>

            <Switch value={sessionOnly} onValueChange={toggleSessionOnly} />

            <View style={styles.row}>
                <Text>Font Size: {fontSize}</Text>
                <Slider
                    minimumValue={10}
                    maximumValue={30}
                    value={fontSize}
                    onValueChange={setFontSize}
                    step={1}
                    style={{ width: 200 }}
                />
            </View>

            <TextInput
                placeholder="Custom setting"
                style={styles.input}
            />

            <Text>Logged in as: {user?.username}</Text>

            <Button title="Logout" onPress={logout} />
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 10,
        flex: 1,
    },
    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 15,
    },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 8,
        marginTop: 10,
    },
});