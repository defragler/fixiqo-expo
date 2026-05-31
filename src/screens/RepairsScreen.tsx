import React, { useState } from "react";
import { View, FlatList } from "react-native";
import { Repair } from "../types/Repair";
import { useStore } from "../store/useStore";
import RepairItem from "../components/RepairItem";
import RepairModal from "../components/RepairModal";

export default function RepairsScreen() {
    const repairs = useStore(s => s.repairs);
    const deleteRepair = useStore(s => s.deleteRepair);

    const [selectedRepair, setSelectedRepair] = useState<Repair | null>(null);
    const [modalVisible, setModalVisible] = useState(false);

    const openModal = (repair: Repair) => {
        setSelectedRepair(repair);
        setModalVisible(true);
    };

    return (
        <View style={{ flex: 1 }}>
            <FlatList
                data={repairs}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <RepairItem
                        {...item}
                        onDelete={deleteRepair}
                        onSelect={openModal}
                    />
                )}
            />

            <RepairModal
                visible={modalVisible}
                repair={selectedRepair}
                onClose={() => setModalVisible(false)}
            />
        </View>
    );
}