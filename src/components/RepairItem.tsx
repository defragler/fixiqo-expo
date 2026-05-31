import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Button } from "react-native";
import { Repair } from "../types/Repair";
import Animated, {
  FadeInDown,
  FadeOutUp,
} from "react-native-reanimated";

interface Props extends Repair {
  onDelete: (id: number) => void;
  onSelect: (repair: Repair) => void;
}

export default function RepairItem({ id, device, client, problem, status, onDelete, onSelect }: Props) {
  return (
      <Animated.View
          entering={FadeInDown.duration(500)}
          exiting={FadeOutUp.duration(300)}
      >
        <TouchableOpacity
            style={styles.card}
            onPress={() => onSelect({ id, device, client, problem, status })}
        >
          <Text style={styles.title}>{device}</Text>
          <Text>Client: {client}</Text>
          <Text>Status: {status}</Text>
          <Button title="Delete" color="red" onPress={() => onDelete(id)} />
        </TouchableOpacity>
      </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    marginVertical: 5,
    backgroundColor: "#f4f4f4",
    borderRadius: 10,
  },
  title: {
    fontWeight: "bold",
    fontSize: 16,
  },
});