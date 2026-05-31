import React, { useEffect } from "react";
import { View, StyleSheet } from "react-native";
import { useStore } from "./src/store/useStore";
import RootNavigator from "./src/navigation/RootNavigator";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

export default function App() {
    const load = useStore(state => state.loadFromStorage);
    const save = useStore(state => state.saveToStorage);

    const repairs = useStore(state => state.repairs);
    const darkMode = useStore(state => state.darkMode);

    const addRepair = useStore(state => state.addRepair);
    const deleteRepair = useStore(state => state.deleteRepair);

    useEffect(() => {
        load();
    }, []);

    useEffect(() => {
        save();
    }, [repairs, darkMode]);

    return (
        <QueryClientProvider client={queryClient}>
            <View style={styles.container}>
                <RootNavigator
                    repairs={repairs}
                    addRepair={addRepair}
                    deleteRepair={deleteRepair}
                />
            </View>
        </QueryClientProvider>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 }
});