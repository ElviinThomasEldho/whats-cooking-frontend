import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import HomeScreen from './screens/HomeScreen';
import AddRecipeScreen from './screens/AddRecipeScreen';
import RecipeListScreen from './screens/RecipeListScreen';
import { TouchableOpacity, Text } from 'react-native';

const Stack = createNativeStackNavigator();

function Navigation() {
  const { user, loading } = useAuth();

  if (loading) {
    return null; // Or a loading screen
  }

  return (
    <Stack.Navigator>
      {!user ? (
        // Auth Stack
        <>
          <Stack.Screen 
            name="Login" 
            component={LoginScreen} 
            options={{ headerShown: false }}
          />
          <Stack.Screen 
            name="Register" 
            component={RegisterScreen} 
            options={{ headerShown: false }}
          />
        </>
      ) : (
        // App Stack
        <>
          <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ 
              title: "Mom's Cooking Assistant",
              headerRight: () => (
                <TouchableOpacity 
                  onPress={() => useAuth().logout()}
                  style={{ marginRight: 15 }}
                >
                  <Text style={{ color: '#4CAF50' }}>Logout</Text>
                </TouchableOpacity>
              )
            }}
          />
          <Stack.Screen 
            name="AddRecipe" 
            component={AddRecipeScreen} 
            options={{ title: "Add New Recipe" }}
          />
          <Stack.Screen 
            name="RecipeList" 
            component={RecipeListScreen} 
            options={{ title: "My Recipes" }}
          />
        </>
      )}
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <NavigationContainer>
        <Navigation />
      </NavigationContainer>
    </AuthProvider>
  );
} 