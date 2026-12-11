import Post from '../models/Post.js';

// 1. Create a new post
export const createPost = async (req, res) => {
  try {
    const { content, codeSnippet, language } = req.body;

    const newPost = new Post({
      author: req.user.id || req.user.userId || req.user._id,
      content,
      codeSnippet,
      language,
    });

    const savedPost = await newPost.save();
    res.status(201).json(savedPost);
  } catch (error) {
    res.status(500).json({ message: 'Server error while creating post', error: error.message });
  }
};

// 2. Fetch all posts (with optional Search filter)
export const getAllPosts = async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};

    // If the user typed something in the search bar, filter by content, code, or language
    if (search) {
      query = {
        $or: [
          { content: { $regex: search, $options: 'i' } },
          { codeSnippet: { $regex: search, $options: 'i' } },
          { language: { $regex: search, $options: 'i' } },
        ],
      };
    }

    const posts = await Post.find(query)
      .populate('author', 'username')
      .sort({ createdAt: -1 });

    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching posts', error: error.message });
  }
};

// 3. Fetch posts created by a specific user (For Profile Page)
export const getUserPosts = async (req, res) => {
  try {
    const posts = await Post.find({ author: req.params.userId })
      .populate('author', 'username')
      .sort({ createdAt: -1 });

    res.status(200).json(posts);
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching user posts', error: error.message });
  }
};

// 4. Like or Unlike a post
export const toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const userId = req.user.id || req.user.userId || req.user._id;
    const alreadyLiked = post.likes.includes(userId);

    if (alreadyLiked) {
      post.likes = post.likes.filter((id) => id.toString() !== userId.toString());
    } else {
      post.likes.push(userId);
    }

    await post.save();
    res.status(200).json(post);
  } catch (error) {
    res.status(500).json({ message: 'Server error while liking post', error: error.message });
  }
};

// 5. Delete a post
export const deletePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    const userId = req.user.id || req.user.userId || req.user._id;

    if (post.author.toString() !== userId.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this post' });
    }

    await post.deleteOne();
    res.status(200).json({ message: 'Post deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error while deleting post', error: error.message });
  }
};