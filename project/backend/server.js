// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const connectDB = require('./config/db');

// const app = express();
// app.use(cors());
// app.use(express.json());

// connectDB(process.env.MONGODB_URI);

// app.use('/auth', require('./routes/auth'));
// app.use('/posts', require('./routes/posts'));
// app.use('/posts/:id/comments', require('./routes/comments'));

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Dummy routes for demo

let posts = [
  {
    _id: '1',
    title: 'My First Blog Post',
    content: 'Welcome to my blog! This is a demo post.',
    author: { id: '123', name: 'Alice' },
  },
  {
    _id: '2',
    title: 'React Tips & Tricks',
    content: 'Here are some tips to make React easier...',
    author: { id: '124', name: 'Bob' },
  },
];

// GET all posts
app.get('/posts', (req, res) => {
  res.json(posts);
});

// GET one post
app.get('/posts/:id', (req, res) => {
  const post = posts.find(p => p._id === req.params.id);
  res.json(post || {});
});

app.post('/posts', (req, res) => {
  const newPost = { ...req.body, _id: Date.now().toString() };
  posts.unshift(newPost);
  res.json(newPost);
});

app.put('/posts/:id', (req, res) => {
  posts = posts.map(p => p._id === req.params.id ? { ...p, ...req.body } : p);
  const updated = posts.find(p => p._id === req.params.id);
  res.json(updated);
});

app.delete('/posts/:id', (req, res) => {
  posts = posts.filter(p => p._id !== req.params.id);
  res.json({ success: true });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
