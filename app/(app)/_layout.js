import { Stack, Redirect } from 'expo-router';
import { useAuth } from '../../context/AuthContext';
import { Platform, TouchableOpacity, Text } from 'react-native';

export default function AppLayout() {
  const { user, loading, logout } = useAuth();

  if (loading) {
    return null;
  }

  if (!user) {
    return <Redirect href="/(auth)/login" />;
  }

  const LogoutButton = () => {
    if (Platform.OS === 'web') {
      return (
        <button 
          onClick={logout}
          style={{
            backgroundColor: 'transparent',
            border: 'none',
            color: '#4CAF50',
            cursor: 'pointer',
            padding: '8px 16px',
            fontSize: '16px'
          }}
        >
          Logout
        </button>
      );
    }

    return (
      <TouchableOpacity 
        onPress={logout}
        style={{ marginRight: 15 }}
      >
        <Text style={{ color: '#4CAF50' }}>Logout</Text>
      </TouchableOpacity>
    );
  };

  return (
    <Stack>
      <Stack.Screen 
        name="index" 
        options={{ 
          title: "Mom's Cooking Assistant",
          headerRight: LogoutButton
        }}
      />
      <Stack.Screen 
        name="add-recipe" 
        options={{ title: "Add New Recipe" }}
      />
      <Stack.Screen 
        name="recipe-list" 
        options={{ title: "My Recipes" }}
      />
    </Stack>
  );
} 