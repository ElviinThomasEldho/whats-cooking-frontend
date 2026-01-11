import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { router } from 'expo-router';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export default function AddRecipeScreen() {
  const [recipe, setRecipe] = useState({
    name: '',
    type: '',
    preferredTime: '',
    ingredients: [''],
    instructions: '',
  });

  const addIngredient = () => {
    setRecipe({
      ...recipe,
      ingredients: [...recipe.ingredients, ''],
    });
  };

  const updateIngredient = (text, index) => {
    const newIngredients = [...recipe.ingredients];
    newIngredients[index] = text;
    setRecipe({
      ...recipe,
      ingredients: newIngredients,
    });
  };

  const removeIngredient = (index) => {
    const newIngredients = recipe.ingredients.filter((_, i) => i !== index);
    setRecipe({
      ...recipe,
      ingredients: newIngredients,
    });
  };

  const handleSubmit = async () => {
    try {
      // Filter out empty ingredients
      const filteredIngredients = recipe.ingredients.filter(ing => ing.trim() !== '');
      
      await axios.post(`${API_URL}/recipes`, {
        ...recipe,
        ingredients: filteredIngredients,
      });
      
      router.back();
    } catch (error) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to add recipe');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.label}>Recipe Name</Text>
        <TextInput
          style={styles.input}
          value={recipe.name}
          onChangeText={(text) => setRecipe({ ...recipe, name: text })}
          placeholder="Enter recipe name"
        />

        <Text style={styles.label}>Type</Text>
        <TextInput
          style={styles.input}
          value={recipe.type}
          onChangeText={(text) => setRecipe({ ...recipe, type: text })}
          placeholder="e.g., curry, side dish, bread"
        />

        <Text style={styles.label}>Preferred Time</Text>
        <TextInput
          style={styles.input}
          value={recipe.preferredTime}
          onChangeText={(text) => setRecipe({ ...recipe, preferredTime: text })}
          placeholder="e.g., breakfast, lunch, dinner"
        />

        <Text style={styles.label}>Ingredients</Text>
        {recipe.ingredients.map((ingredient, index) => (
          <View key={index} style={styles.ingredientRow}>
            <TextInput
              style={[styles.input, styles.ingredientInput]}
              value={ingredient}
              onChangeText={(text) => updateIngredient(text, index)}
              placeholder={`Ingredient ${index + 1}`}
            />
            <TouchableOpacity
              style={styles.removeButton}
              onPress={() => removeIngredient(index)}
            >
              <Text style={styles.removeButtonText}>×</Text>
            </TouchableOpacity>
          </View>
        ))}
        <TouchableOpacity style={styles.addButton} onPress={addIngredient}>
          <Text style={styles.addButtonText}>Add Ingredient</Text>
        </TouchableOpacity>

        <Text style={styles.label}>Instructions</Text>
        <TextInput
          style={[styles.input, styles.instructionsInput]}
          value={recipe.instructions}
          onChangeText={(text) => setRecipe({ ...recipe, instructions: text })}
          placeholder="Enter cooking instructions"
          multiline
          numberOfLines={6}
        />

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Save Recipe</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  form: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    color: '#333',
  },
  input: {
    backgroundColor: 'white',
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  ingredientInput: {
    flex: 1,
    marginRight: 10,
  },
  removeButton: {
    backgroundColor: '#ff4444',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  addButton: {
    backgroundColor: '#4CAF50',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginBottom: 15,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  instructionsInput: {
    height: 150,
    textAlignVertical: 'top',
  },
  submitButton: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 20,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
}); 