import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet, Alert } from "react-native";
import { useStore } from "../store/useStore";

export default function LoginScreen() {
    const loginStore = useStore(state => state.login);

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");


    const handleLogin = async () => {
        const success = true;

        if (success) {
            loginStore(username);
        } else {
            Alert.alert("Error", "Invalid credentials");
        }
    };

    return (
        <View style={styles.container}>
            <TextInput placeholder="Username" style={styles.input} value={username} onChangeText={setUsername}/>
            <TextInput placeholder="Password" secureTextEntry style={styles.input} value={password} onChangeText={setPassword}/>
            <Button title="Login" onPress={handleLogin}/>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", padding: 20 },
    input: { borderWidth: 1, marginBottom: 10, padding: 10, borderRadius: 8 }
});