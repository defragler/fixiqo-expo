import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { usePosts } from "../hooks/usePosts";
import { useNavigation } from "@react-navigation/native";

export default function PostsScreen() {
    const { data, isLoading } = usePosts();
    const navigation = useNavigation<any>();

    if (isLoading) return <Text>Loading...</Text>;

    return (
        <FlatList
            data={data}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
                <TouchableOpacity
                    onPress={() => navigation.navigate("PostDetails", { post: item })}
                >
                    <Text style={{ padding: 10, fontWeight: "bold" }}>
                        {item.title}
                    </Text>
                </TouchableOpacity>
            )}
        />
    );
}