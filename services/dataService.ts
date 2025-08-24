import AsyncStorage from '@react-native-async-storage/async-storage';
import { mockPosts } from '@/data/mockData';

export interface Post {
  id: string;
  userId: string;
  userName: string;
  userImage: string;
  content: string;
  media?: string;
  type: 'post' | 'story';
  timestamp: number;
  likes: number;
  liked: boolean;
  comments: number;
  shares: number;
}

export interface Story {
  id: string;
  userId: string;
  userName: string;
  userImage: string;
  media: string;
  timestamp: number;
  views: number;
}

class DataService {
  private readonly POSTS_KEY = 'posts_data';
  private readonly STORIES_KEY = 'stories_data';

  // Get all posts
  async getPosts(): Promise<Post[]> {
    try {
      const postsData = await AsyncStorage.getItem(this.POSTS_KEY);
      if (postsData) {
        return JSON.parse(postsData);
      } else {
        // If no posts, initialize with mockPosts
        const defaultPosts: Post[] = mockPosts.map((p) => ({
          id: p.id,
          userId: p.user.id,
          userName: p.user.name,
          userImage: p.user.avatar,
          content: p.content,
          media: p.image,
          type: 'post',
          timestamp: Date.now(),
          likes: p.likes,
          liked: p.liked,
          comments: p.comments,
          shares: p.shares,
        }));
        await AsyncStorage.setItem(this.POSTS_KEY, JSON.stringify(defaultPosts));
        return defaultPosts;
      }
    } catch (error) {
      console.error('Error getting posts:', error);
      return [];
    }
  }

  // Get all stories
  async getStories(): Promise<Story[]> {
    try {
      const storiesData = await AsyncStorage.getItem(this.STORIES_KEY);
      return storiesData ? JSON.parse(storiesData) : [];
    } catch (error) {
      console.error('Error getting stories:', error);
      return [];
    }
  }

  // Add a new post
  async addPost(post: Omit<Post, 'id' | 'timestamp' | 'likes' | 'liked' | 'comments' | 'shares'>): Promise<Post> {
    try {
      const posts = await this.getPosts();
      const newPost: Post = {
        ...post,
        id: Date.now().toString(),
        timestamp: Date.now(),
        likes: 0,
        liked: false,
        comments: 0,
        shares: 0,
      };
      
      posts.unshift(newPost); // Add to beginning
      await AsyncStorage.setItem(this.POSTS_KEY, JSON.stringify(posts));
      return newPost;
    } catch (error) {
      console.error('Error adding post:', error);
      throw error;
    }
  }

  // Add a new story
  async addStory(story: Omit<Story, 'id' | 'timestamp' | 'views'>): Promise<Story> {
    try {
      const stories = await this.getStories();
      const newStory: Story = {
        ...story,
        id: Date.now().toString(),
        timestamp: Date.now(),
        views: 0,
      };
      
      stories.unshift(newStory); // Add to beginning
      await AsyncStorage.setItem(this.STORIES_KEY, JSON.stringify(stories));
      return newStory;
    } catch (error) {
      console.error('Error adding story:', error);
      throw error;
    }
  }

  // Delete a post (admin only)
  async deletePost(postId: string): Promise<boolean> {
    try {
      const posts = await this.getPosts();
      const filteredPosts = posts.filter(post => post.id !== postId);
      await AsyncStorage.setItem(this.POSTS_KEY, JSON.stringify(filteredPosts));
      return true;
    } catch (error) {
      console.error('Error deleting post:', error);
      return false;
    }
  }

  // Delete a story (admin only)
  async deleteStory(storyId: string): Promise<boolean> {
    try {
      const stories = await this.getStories();
      const filteredStories = stories.filter(story => story.id !== storyId);
      await AsyncStorage.setItem(this.STORIES_KEY, JSON.stringify(filteredStories));
      return true;
    } catch (error) {
      console.error('Error deleting story:', error);
      return false;
    }
  }

  // Update post likes
  async updatePostLikes(postId: string, liked: boolean): Promise<boolean> {
    try {
      const posts = await this.getPosts();
      const updatedPosts = posts.map(post => 
        post.id === postId 
          ? { 
              ...post, 
              liked, 
              likes: liked ? post.likes + 1 : post.likes - 1 
            }
          : post
      );
      await AsyncStorage.setItem(this.POSTS_KEY, JSON.stringify(updatedPosts));
      return true;
    } catch (error) {
      console.error('Error updating post likes:', error);
      return false;
    }
  }

  // Update story views
  async updateStoryViews(storyId: string): Promise<boolean> {
    try {
      const stories = await this.getStories();
      const updatedStories = stories.map(story => 
        story.id === storyId 
          ? { ...story, views: story.views + 1 }
          : story
      );
      await AsyncStorage.setItem(this.STORIES_KEY, JSON.stringify(updatedStories));
      return true;
    } catch (error) {
      console.error('Error updating story views:', error);
      return false;
    }
  }
}

export const dataService = new DataService();
