// User types
export interface User {
  id: string;
  email: string;
  displayName?: string;
  createdAt: Date;
}

// Story types
export interface Story {
  id: string;
  title: string;
  content: string;
  authorId: string;
  authorName?: string;
  createdAt: Date;
  updatedAt: Date;
  coverImageUrl?: string;
  category?: string;
  ageRange?: string;
}

// Navigation types
export type RootStackParamList = {
  Home: undefined;
  StoryDetail: { storyId: string };
  Profile: undefined;
  CreateStory: undefined;
  SignIn: undefined;
  SignUp: undefined;
};


