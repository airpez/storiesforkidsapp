import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { getAllStories } from '../utils/firebase-helpers';
import { Story } from '../types';

type HomeScreenNavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const [stories, setStories] = useState<Story[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadStories = async () => {
    console.log('📚 [HomeScreen] Loading stories from Firestore...');
    try {
      const fetchedStories = await getAllStories();
      console.log('✅ [HomeScreen] Loaded stories:', fetchedStories.length);
      setStories(fetchedStories);
    } catch (error) {
      console.error('❌ [HomeScreen] Error loading stories:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Load stories on mount
  useEffect(() => {
    loadStories();
  }, []);

  // Reload stories when screen comes into focus (after creating a story)
  useFocusEffect(
    React.useCallback(() => {
      console.log('👀 [HomeScreen] Screen focused, reloading stories...');
      loadStories();
    }, [])
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadStories();
  };

  return (
    <View className="flex-1 bg-white">
      <View className="px-4 pt-12 pb-4 bg-blue-500">
        <Text className="text-3xl font-bold text-white">Stories for Kids</Text>
        <Text className="text-blue-100 mt-1">Discover amazing adventures</Text>
      </View>
      
      <ScrollView 
        className="flex-1 px-4 py-4"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <Text className="text-xl font-semibold mb-4 text-gray-800">Featured Stories</Text>
        
        {loading ? (
          <View className="py-8 items-center">
            <ActivityIndicator size="large" color="#3b82f6" />
            <Text className="text-gray-500 mt-4">Loading stories...</Text>
          </View>
        ) : stories.length === 0 ? (
          <View className="py-8 items-center">
            <Text className="text-gray-500 text-lg mb-2">No stories yet</Text>
            <Text className="text-gray-400 text-sm">Create your first story!</Text>
          </View>
        ) : (
          stories.map((story) => (
            <TouchableOpacity
              key={story.id}
              onPress={() => navigation.navigate('StoryDetail', { storyId: story.id })}
              className="bg-white rounded-lg shadow-md p-4 mb-4 border border-gray-200"
            >
              <Text className="text-lg font-semibold text-gray-800 mb-1">
                {story.title}
              </Text>
              {story.category && (
                <Text className="text-sm text-gray-500 mb-1">{story.category}</Text>
              )}
              {story.authorName && (
                <Text className="text-xs text-gray-400">By {story.authorName}</Text>
              )}
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
}


