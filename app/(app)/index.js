import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { router } from 'expo-router';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export default function HomeScreen() {
  const [recommendedRecipe, setRecommendedRecipe] = useState(null);
  const [loading, setLoading] = useState(false);

  const getRandomRecipe = async (preferredTime = 'any') => {
    setLoading(true);
    try {
      const response = await axios.get(`${API_URL}/recipes/random?preferredTime=${preferredTime}`);
      setRecommendedRecipe(response.data);
    } catch (error) {
      console.error('Error fetching recipe:', error);
    }
    setLoading(false);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={styles.button}
          onPress={() => getRandomRecipe('breakfast')}
          disabled={loading}
        >
          <Text style={styles.buttonText}>Get Breakfast Recipe</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.button}
          onPress={() => getRandomRecipe('lunch')}
          disabled={loading}
        >
          <Text style={styles.buttonText}>Get Lunch Recipe</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.button}
          onPress={() => getRandomRecipe('dinner')}
          disabled={loading}
        >
          <Text style={styles.buttonText}>Get Dinner Recipe</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.button}
          onPress={() => getRandomRecipe()}
          disabled={loading}
        >
          <Text style={styles.buttonText}>Get Any Recipe</Text>
        </TouchableOpacity>
      </View>

      {loading && (
        <Text style={styles.loadingText}>Finding the perfect recipe...</Text>
      )}

      {recommendedRecipe && (
        <View style={styles.recipeCard}>
          <Text style={styles.recipeTitle}>{recommendedRecipe.name}</Text>
          <Text style={styles.recipeType}>Type: {recommendedRecipe.type}</Text>
          <Text style={styles.recipeTime}>Best for: {recommendedRecipe.preferredTime}</Text>
          <Text style={styles.recipeIngredients}>Ingredients:</Text>
          {recommendedRecipe.ingredients.map((ingredient, index) => (
            <Text key={index} style={styles.ingredient}>• {ingredient}</Text>
          ))}
          <Text style={styles.recipeInstructions}>Instructions:</Text>
          <Text style={styles.instructions}>{recommendedRecipe.instructions}</Text>
        </View>
      )}

      <View style={styles.actionButtons}>
        <TouchableOpacity 
          style={[styles.button, styles.actionButton]}
          onPress={() => router.push('/add-recipe')}
        >
          <Text style={styles.buttonText}>Add New Recipe</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, styles.actionButton]}
          onPress={() => router.push('/recipe-list')}
        >
          <Text style={styles.buttonText}>View All Recipes</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  buttonContainer: {
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  loadingText: {
    textAlign: 'center',
    fontSize: 16,
    marginVertical: 20,
    color: '#666',
  },
  recipeCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  recipeTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  recipeType: {
    fontSize: 16,
    color: '#666',
    marginBottom: 5,
  },
  recipeTime: {
    fontSize: 16,
    color: '#666',
    marginBottom: 10,
  },
  recipeIngredients: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
  },
  ingredient: {
    fontSize: 16,
    marginLeft: 10,
    marginBottom: 3,
  },
  recipeInstructions: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 5,
  },
  instructions: {
    fontSize: 16,
    lineHeight: 24,
  },
  actionButtons: {
    marginTop: 20,
  },
  actionButton: {
    backgroundColor: '#2196F3',
    marginBottom: 10,
  },
}); 