import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { useAuth } from '../context/AuthContext';

export default function ProfileScreen() {
  const { user, signOut } = useAuth();

  const handleSignOut = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            try {
              await signOut();
            } catch (error) {
              Alert.alert('Error', 'Failed to sign out. Please try again.');
            }
          },
        },
      ]
    );
  };

  return (
    <View className="flex-1 bg-white">
      <View className="px-4 pt-12 pb-4 bg-blue-500">
        <Text className="text-3xl font-bold text-white">Profile</Text>
      </View>

      <View className="flex-1 px-4 py-6">
        {user ? (
          <>
            <View className="bg-gray-50 rounded-lg p-4 mb-4">
              <Text className="text-sm text-gray-500 mb-1">Email</Text>
              <Text className="text-lg font-semibold text-gray-800">
                {user.email}
              </Text>
            </View>

            {user.displayName && (
              <View className="bg-gray-50 rounded-lg p-4 mb-4">
                <Text className="text-sm text-gray-500 mb-1">Display Name</Text>
                <Text className="text-lg font-semibold text-gray-800">
                  {user.displayName}
                </Text>
              </View>
            )}

            <TouchableOpacity
              onPress={handleSignOut}
              className="bg-red-500 rounded-lg py-4 px-6 items-center mt-4"
            >
              <Text className="text-white font-semibold text-lg">Sign Out</Text>
            </TouchableOpacity>
          </>
        ) : (
          <View className="items-center justify-center flex-1">
            <Text className="text-gray-500 text-lg mb-4">
              Please sign in to view your profile
            </Text>
            <TouchableOpacity
              className="bg-blue-500 rounded-lg py-4 px-6"
            >
              <Text className="text-white font-semibold text-lg">Sign In</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
}


