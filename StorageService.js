
// Import AsyncStorage to access local device storage.
import AsyncStorage from '@react-native-async-storage/async-storage';

// Key used to identify the saved notes in storage.
const STORAGE_KEY = '@my_notes';

// CREATE AND SAVE NOTES
export const saveNotes = async (notes) => {
  try {
    // Convert the notes array into a JSON string.
    const jsonValue = JSON.stringify(notes);

    // Save the JSON string to device storage.
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
  } catch (error) {
    console.log('Error saving notes:', error);
    throw error;
  }
};

// READ SAVED NOTES
export const getNotes = async () => {
  try {
    // Retrieve the saved JSON string.
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);

    // Convert the JSON string back into an array.
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (error) {
    console.log('Error loading notes:', error);
    throw error;
  }
};

// DELETE ALL NOTES (OPTIONAL UTILITY)
export const clearNotes = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.log('Error clearing notes:', error);
    throw error;
  }
};
