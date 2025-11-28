import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, ActivityIndicator } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import { RootStackParamList } from '../types';
import { getStoryById } from '../utils/firebase-helpers';
import { Story } from '../types';

type StoryDetailRouteProp = RouteProp<RootStackParamList, 'StoryDetail'>;

export default function StoryDetailScreen() {
  const route = useRoute<StoryDetailRouteProp>();
  const { storyId } = route.params;
  const [story, setStory] = useState<Story | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStory = async () => {
      try {
        const fetchedStory = await getStoryById(storyId);
        setStory(fetchedStory);
      } catch (error) {
        console.error('Error loading story:', error);
      } finally {
        setLoading(false);
      }
    };

    loadStory();
  }, [storyId]);

  if (loading) {
    return (
      <View className="flex-1 bg-white items-center justify-center">
        <ActivityIndicator size="large" color="#3b82f6" />
        <Text className="text-gray-500 mt-4">Loading story...</Text>
      </View>
    );
  }

  if (!story) {
    return (
      <View className="flex-1 bg-white items-center justify-center px-4">
        <Text className="text-gray-500 text-lg">Story not found</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="px-4 pt-4 pb-6">
        <Text className="text-3xl font-bold text-gray-800 mb-2">
          {story.title}
        </Text>
        {story.authorName && (
          <Text className="text-sm text-gray-500 mb-2">
            By {story.authorName}
          </Text>
        )}
        {story.category && (
          <Text className="text-sm text-blue-600 mb-6">{story.category}</Text>
        )}
        
        <View className="bg-gray-50 rounded-lg p-4 mb-4">
          <Text className="text-base leading-7 text-gray-700">
            {story.content}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}


