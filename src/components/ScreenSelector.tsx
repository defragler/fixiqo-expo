import React from "react";
import { View, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";

interface Props {
    screen: string;
    setScreen: (value: "repairs" | "add" | "settings") => void;
}

export default function ScreenSelector({ screen, setScreen }: Props) {
    return (
        <View style={styles.container}>
            <Picker
                selectedValue={screen}
                onValueChange={(value) => setScreen(value as any)}
            >
                <Picker.Item label="Repairs" value="repairs" />
                <Picker.Item label="Add Repair" value="add" />
                <Picker.Item label="Settings" value="settings" />
            </Picker>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { marginHorizontal: 10, marginBottom: 10, borderWidth: 1, borderRadius: 8, overflow: "hidden" },
});