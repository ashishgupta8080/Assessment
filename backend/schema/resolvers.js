import Post from '../models/Post.js';

const resolvers = {
  Query: {
    posts: async () => {
      try {
        return await Post.find().sort({ createdAt: -1 });
      } catch (error) {
        console.error('Error fetching posts:', error);
        throw new Error('Failed to fetch posts');
      }
    },
  },

  Mutation: {
    addPost: async (_, { title, content }) => {
      try {
        const post = new Post({ title, content });
        await post.save();
        return post;
      } catch (error) {
        console.error('Error adding post:', error);
        throw new Error('Failed to add post');
      }
    },

    updatePost: async (_, { id, title, content }) => {
      try {
        const updatedPost = await Post.findByIdAndUpdate(
          id,
          { $set: { title, content } },
          { new: true }
        );

        if (!updatedPost) {
          throw new Error('Post not found');
        }

        return updatedPost;
      } catch (error) {
        console.error('Error updating post:', error);
        throw new Error('Failed to update post');
      }
    },

    deletePost: async (_, { id }) => {
      try {
        const deletedPost = await Post.findByIdAndDelete(id);

        if (!deletedPost) {
          throw new Error('Post not found');
        }

        return 'Post deleted successfully';
      } catch (error) {
        console.error('Error deleting post:', error);
        throw new Error('Failed to delete post');
      }
    },
  },

  Post: {
    createdAt: (parent) => {
      if (!parent.createdAt) return '';
      try {
        return new Date(parent.createdAt).toISOString();
      } catch {
        return '';
      }
    },
  },
};

export default resolvers;
