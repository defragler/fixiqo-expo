import React, { useState } from "react";
import { View, Text, Button, Image } from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as Calendar from "expo-calendar";

export default function PostDetailsScreen({ route }: any) {
    const { post } = route.params;
    const [image, setImage] = useState<string | null>(null);

    const pickImage = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 1,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    };

    const addToCalendar = async () => {
        const calendars = await Calendar.getCalendarsAsync();
        const calendarId = calendars[0].id;

        await Calendar.createEventAsync(calendarId, {
            title: `Check post: ${post.title}`,
            startDate: new Date(),
            endDate: new Date(Date.now() + 60 * 60 * 1000),
        });

        alert("Added to calendar!");
    };

    return (
        <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>{post.title}</Text>
            <Text>{post.body}</Text>

            <Button title="Attach Image" onPress={pickImage} />
            {image && <Image source={{ uri: image }} style={{ width: 200, height: 200 }} />}

            <Button title="Add Reminder" onPress={addToCalendar} />
        </View>
    );
}