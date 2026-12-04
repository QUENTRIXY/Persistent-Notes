
// Import React and the required hooks.
import React, { useState, useEffect } from 'react';

// Import React Native components.
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  ActivityIndicator,
} from 'react-native';

// Import the NoteItem component.
import NoteItem from './NoteItem';

// Import functions from StorageService.
import { saveNotes, getNotes } from './StorageService';

// Import the application styles.
import styles from './styles';

export default function App() {

  // Stores all notes in the application.
  const [notes, setNotes] = useState([]);

  // Stores the title entered by the user.
  const [title, setTitle] = useState('');

  // Stores the description entered by the user.
  const [description, setDescription] = useState('');

  // Identifies whether the user is editing a note.
  const [editingId, setEditingId] = useState(null);

  // Indicates whether saved notes are being loaded.
  const [loading, setLoading] = useState(true);

  // READ: Load saved notes when the app first opens.
  useEffect(() => {
    loadSavedNotes();
  }, []);

  // Retrieve notes from AsyncStorage.
  const loadSavedNotes = async () => {
    try {
      const savedNotes = await getNotes();
      setNotes(savedNotes);
    } catch (error) {
      Alert.alert('Error', 'Unable to load saved notes.');
    } finally {
      setLoading(false);
    }
  };

  // Save updated notes to both state and storage.
  const updateStorage = async (updatedNotes) => {
    try {
      await saveNotes(updatedNotes);
      setNotes(updatedNotes);
    } catch (error) {
      Alert.alert('Error', 'Unable to save notes.');
    }
  };

  // CREATE AND UPDATE: Add a new note or edit an existing one.
  const handleSave = async () => {

    // Check if the title is empty.
    if (!title.trim()) {
      Alert.alert('Notice', 'Please enter a note title.');
      return;
    }

    if (editingId !== null) {

      // UPDATE: Find and modify the selected note.
      const updatedNotes = notes.map((item) =>
        item.id === editingId
          ? {
              ...item,
              title: title.trim(),
              description: description.trim(),
            }
          : item
      );

      await updateStorage(updatedNotes);

      Alert.alert('Success', 'Note updated successfully!');

    } else {

      // CREATE: Make a new note.
      const newNote = {
        id: Date.now().toString(),
        title: title.trim(),
        description: description.trim(),
      };

      // Add the new note to the existing list.
      const updatedNotes = [...notes, newNote];

      await updateStorage(updatedNotes);

      Alert.alert('Success', 'Note added successfully!');
    }

    // Clear the input fields.
    setTitle('');
    setDescription('');
    setEditingId(null);
  };

  // Load an existing note into the input fields.
  const handleEdit = (item) => {
    setTitle(item.title);
    setDescription(item.description);
    setEditingId(item.id);
  };

  // DELETE: Remove a selected note.
  const handleDelete = (id) => {
    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {

            // Create a list without the selected note.
            const updatedNotes = notes.filter(
              (item) => item.id !== id
            );

            // Save the updated list.
            await updateStorage(updatedNotes);

            // Clear editing fields if the deleted note was selected.
            if (editingId === id) {
              setTitle('');
              setDescription('');
              setEditingId(null);
            }
          },
        },
      ]
    );
  };

  // Show loading indicator while retrieving saved notes.
  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#E982A5" />
        <Text style={styles.emptyText}>Loading notes...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {/* Application heading */}
      <Text style={styles.header}>My Notes 📝</Text>
      <Text style={styles.subtitle}>
        Your notes, saved safely on your device.
      </Text>

      {/* Input for note title */}
      <TextInput
        style={styles.input}
        placeholder="Enter note title"
        value={title}
        onChangeText={setTitle}
      />

      {/* Input for note description */}
      <TextInput
        style={styles.input}
        placeholder="Enter note description"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      {/* Save or Update button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={handleSave}
      >
        <Text style={styles.addButtonText}>
          {editingId !== null ? 'Update Note' : '+ Add Note'}
        </Text>
      </TouchableOpacity>

      {/* Display all saved notes */}
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteItem
            item={item}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No notes yet. Add your first note!
          </Text>
        }
      />

    </View>
  );
}
