
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFF5F8',
    padding: 20,
    paddingTop: 60,
  },

  header: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#D65A83',
    marginBottom: 5,
  },

  subtitle: {
    fontSize: 14,
    color: '#888',
    marginBottom: 25,
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F2C6D5',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    fontSize: 15,
  },

  addButton: {
    backgroundColor: '#E982A5',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 25,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },

  noteCard: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
  },

  noteContent: {
    marginBottom: 12,
  },

  noteTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#444',
    marginBottom: 5,
  },

  noteDescription: {
    fontSize: 14,
    color: '#777',
  },

  editButton: {
    backgroundColor: '#E9A5C0',
    padding: 10,
    borderRadius: 8,
    marginBottom: 7,
    alignItems: 'center',
  },

  deleteButton: {
    backgroundColor: '#E77C7C',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginTop: 30,
    fontSize: 15,
  },

});

export default styles;
