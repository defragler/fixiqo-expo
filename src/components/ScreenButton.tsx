import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

interface Props {
  title: string;
  active: boolean;
  onPress: () => void;
}

export default function ScreenButton({ title, active, onPress }: Props) {
  return (
    <TouchableOpacity
      style={[styles.button, active && styles.active]}
      onPress={onPress}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#ccc',
  },

  active: {
    backgroundColor: '#4CAF50',
  },

  text: {
    color: 'white',
    fontWeight: 'bold',
  },
});
