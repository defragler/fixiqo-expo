import React from "react";
import { Modal, View, Text, Button, StyleSheet } from "react-native";
import { Repair } from "../types/Repair";
import { useNavigation } from "@react-navigation/native";
import Animated, {
    FadeIn,
    FadeOut,
    ZoomIn,
    ZoomOut,
} from "react-native-reanimated";

interface Props {
    visible: boolean;
    repair: Repair | null;
    onClose: () => void;
}

export default function RepairModal({ visible, repair, onClose }: Props) {
    const navigation = useNavigation<any>();

    if (!repair) return null;

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.overlay}>
                <Animated.View
                    style={styles.container}
                    entering={ZoomIn.duration(300)}
                    exiting={ZoomOut.duration(300)}
                >
                    <Text style={styles.title}>Device: {repair.device}</Text>
                    <Text>Client: {repair.client}</Text>
                    <Text>Problem: {repair.problem}</Text>
                    <Text>Status: {repair.status}</Text>

                    <Button title="Close" onPress={onClose} />

                    <Button
                        title="Details"
                        onPress={() => {
                            onClose();
                            navigation.navigate("PostDetails", {
                                post: {
                                    title: repair.device,
                                    body: repair.problem,
                                },
                            });
                        }}
                    />
                </Animated.View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        justifyContent: "center",
        backgroundColor: "rgba(0,0,0,0.5)",
    },
    container: {
        margin: 20,
        padding: 20,
        backgroundColor: "white",
        borderRadius: 12,
    },
    title: {
        fontWeight: "bold",
        fontSize: 18,
        marginBottom: 10,
    },
});