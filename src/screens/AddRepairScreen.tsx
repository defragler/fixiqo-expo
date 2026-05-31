import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";
import { Repair } from "../types/Repair";
import {useStore} from "../store/useStore";

interface Props {
    onAdd: (repair: Repair) => void;
}

export default function AddRepairScreen({ onAdd }: Props) {
    const [device, setDevice] = useState("");
    const [client, setClient] = useState("");
    const [problem, setProblem] = useState("");
    const addRepair = useStore(s => s.addRepair);

    const handleAdd = () => {
        addRepair({
            id: Date.now(),
            device,
            client,
            problem,
            status: "New",
        });
    };

    return (
        <View style={styles.container}>
            <TextInput
                placeholder="Device"
                value={device}
                onChangeText={setDevice}
                style={styles.input}
            />
            <TextInput
                placeholder="Client"
                value={client}
                onChangeText={setClient}
                style={styles.input}
            />
            <TextInput
                placeholder="Problem description"
                value={problem}
                onChangeText={setProblem}
                style={styles.input}
            />
            <Button title="Add Repair" onPress={handleAdd} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { padding: 10 },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 8,
        padding: 8,
        marginBottom: 10,
    },
});