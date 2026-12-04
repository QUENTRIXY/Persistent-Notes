
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from './styles';

// Displays one note.
export default function NoteItem({ item, onEdit, onDelete }) {
  return (
    <View style={styles.noteCard}>

      {/* Display the note title and description */}
      <View style={styles.noteContent}>
        <Text style={styles.noteTitle}>
          {item.title}
        </Text>

        <Text style={styles.noteDescription}>
          {item.description}
        </Text>
      </View>

      {/* Edit button */}
      <TouchableOpacity
        style={styles.editButton}
        onPress={() => onEdit(item)}
      >
        <Text style={styles.buttonText}>Edit</Text>
      </TouchableOpacity>

      {/* Delete button */}
      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => onDelete(item.id)}
      >
        <Text style={styles.buttonText}>Delete</Text>
      </TouchableOpacity>

    </View>
  );
}
