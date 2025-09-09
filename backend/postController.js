const Post = require('../models/Post');
const slugify = require('slugify');

// Create a new post
exports.createPost = async (req, res) => {
  try {
    const { title, content, excerpt, featuredImage } = req.body;
    const slug = slugify(title, { lower: true, strict: true });
    
    const post = new Post({
      title,
      content,
      excerpt,
      slug,
      featuredImage
    });
    
    await post.save();
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Get all posts
exports.getAllPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Get single post
exports.getPostBySlug = async (req, res) => {
  try {
    const post = await Post.findOne({ slug: req.params.slug });
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Update post
exports.updatePost = async (req, res) => {
  try {
    const { title, content, excerpt, featuredImage } = req.body;
    let slug;
    
    if (title) {
      slug = slugify(title, { lower: true, strict: true });
    }
    
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { title, content, excerpt, featuredImage, slug, updatedAt: Date.now() },
      { new: true, runValidators: true }
    );
    
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json(post);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

// Delete post
exports.deletePost = async (req, res) => {
  try {
    const post = await Post.findByIdAndDelete(req.params.id);
    if (!post) return res.status(404).json({ error: 'Post not found' });
    res.json({ message: 'Post deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};