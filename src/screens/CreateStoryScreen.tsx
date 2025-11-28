import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useAuth } from '../context/AuthContext';
import { createStory } from '../utils/firebase-helpers';

export default function CreateStoryScreen() {
  const { user } = useAuth();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    console.log('🎯 [CreateStoryScreen] handleSave called');
    console.log('🎯 [CreateStoryScreen] Title:', title);
    console.log('🎯 [CreateStoryScreen] Content length:', content.length);
    console.log('🎯 [CreateStoryScreen] Category:', category);
    console.log('🎯 [CreateStoryScreen] User:', user ? { uid: user.uid, email: user.email } : 'null');

    if (!title.trim() || !content.trim()) {
      console.warn('⚠️ [CreateStoryScreen] Validation failed: missing required fields');
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    if (!user) {
      console.error('❌ [CreateStoryScreen] No user logged in');
      Alert.alert('Error', 'You must be logged in to create a story');
      return;
    }

    console.log('✅ [CreateStoryScreen] Validation passed, starting save...');
    setLoading(true);
    
    const storyData = {
      title: title.trim(),
      content: content.trim(),
      category: category.trim() || undefined,
      authorId: user.uid,
      authorName: user.displayName || user.email || 'Anonymous',
    };
    
    console.log('📤 [CreateStoryScreen] Calling createStory with data:', JSON.stringify(storyData, null, 2));
    
    try {
      const storyId = await createStory(storyData);
      console.log('✅ [CreateStoryScreen] Story saved successfully! ID:', storyId);
      
      Alert.alert('Success', 'Story saved successfully!');
      setTitle('');
      setContent('');
      setCategory('');
    } catch (error: any) {
      console.error('❌ [CreateStoryScreen] Error in handleSave:', error);
      console.error('❌ [CreateStoryScreen] Error code:', error.code);
      console.error('❌ [CreateStoryScreen] Error message:', error.message);
      console.error('❌ [CreateStoryScreen] Full error object:', error);
      
      // Show more detailed error message
      let errorMessage = 'Failed to save story. Please try again.';
      if (error.code === 'permission-denied') {
        errorMessage = 'Permission denied. Please check Firestore security rules are set up correctly.';
      } else if (error.code === 'unavailable') {
        errorMessage = 'Firestore is unavailable. Please check your internet connection.';
      } else if (error.message) {
        errorMessage = error.message;
      }
      Alert.alert('Error', errorMessage);
    } finally {
      console.log('🏁 [CreateStoryScreen] handleSave completed');
      setLoading(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="px-4 pt-4 pb-6">
        <Text className="text-2xl font-bold text-gray-800 mb-6">
          Create a New Story
        </Text>

        <View className="mb-4">
          <Text className="text-sm font-semibold text-gray-700 mb-2">
            Title *
          </Text>
          <TextInput
            className="border border-gray-300 rounded-lg px-4 py-3 text-base bg-white"
            placeholder="Enter story title"
            value={title}
            onChangeText={setTitle}
          />
        </View>

        <View className="mb-4">
          <Text className="text-sm font-semibold text-gray-700 mb-2">
            Category
          </Text>
          <TextInput
            className="border border-gray-300 rounded-lg px-4 py-3 text-base bg-white"
            placeholder="e.g., Adventure, Friendship, Courage"
            value={category}
            onChangeText={setCategory}
          />
        </View>

        <View className="mb-6">
          <Text className="text-sm font-semibold text-gray-700 mb-2">
            Story Content *
          </Text>
          <TextInput
            className="border border-gray-300 rounded-lg px-4 py-3 text-base bg-white min-h-[200px]"
            placeholder="Write your story here..."
            value={content}
            onChangeText={setContent}
            multiline
            textAlignVertical="top"
          />
        </View>

        <TouchableOpacity
          onPress={handleSave}
          disabled={loading}
          className="bg-blue-500 rounded-lg py-4 px-6 items-center"
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="text-white font-semibold text-lg">Save Story</Text>
          )}
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}


