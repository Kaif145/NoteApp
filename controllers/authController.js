const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'your-secret-key', {
    expiresIn: '7d',
  });
};

// Register User
exports.register = async (req, res, next) => {
  try {
    const { username, email, password, passwordConfirm } = req.body;

    if (!username || !email || !password || !passwordConfirm) {
      return res.status(400).render('register', {
        message: 'Please provide all required fields',
      });
    }

    if (password !== passwordConfirm) {
      return res.status(400).render('register', {
        message: 'Passwords do not match',
      });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).render('register', {
        message: 'Email is already in use',
      });
    }

    const user = await User.create({
      username,
      email,
      password,
    });

    const token = generateToken(user._id);

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.status(201).redirect('/dashboard');
  } catch (error) {
    next(error);
  }
};

// Login User
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).render('login', {
        message: 'Please provide email and password',
      });
    }

    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).render('login', {
        message: 'Email or password is incorrect',
      });
    }

    const token = generateToken(user._id);

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.status(200).redirect('/dashboard');
  } catch (error) {
    next(error);
  }
};

// Demo Login
exports.demoLogin = async (req, res, next) => {
  try {
    const Note = require('../models/Note');
    
    // Find or create demo user
    let demoUser = await User.findOne({ email: 'demo@notesapp.com' });
    
    if (!demoUser) {
      demoUser = await User.create({
        username: 'Demo User',
        email: 'demo@notesapp.com',
        password: 'demo123456',
      });

      // Create sample notes for new demo user
      const sampleNotes = [
        {
          title: '🎯 Welcome to Notes App',
          content: 'Welcome to your personal note-taking assistant! This is a demo account where you can explore all the features. Feel free to create, edit, and delete notes. Your notes are organized by categories: Personal, Work, Ideas, and Todo.',
          category: 'personal',
          isPinned: true,
          user: demoUser._id,
        },
        {
          title: '📝 How to Use',
          content: 'Click "New Note" to create a note. You can categorize your notes, pin important ones, and manage them all in one place. Try editing or deleting notes to see how it works!',
          category: 'personal',
          isPinned: true,
          user: demoUser._id,
        },
        {
          title: '💡 Sample Work Note',
          content: 'This is a sample work note. You can organize work-related tasks and ideas here. Use categories to keep your notes organized.',
          category: 'work',
          user: demoUser._id,
        },
        {
          title: '🎨 Creative Ideas',
          content: 'Track your creative ideas and inspirations. This category is perfect for brainstorming and capturing moments of inspiration.',
          category: 'ideas',
          user: demoUser._id,
        },
        {
          title: '✅ Things to Do',
          content: 'Create a todo list here. Keep track of your tasks and mark them as completed.',
          category: 'todo',
          user: demoUser._id,
        },
      ];

      await Note.insertMany(sampleNotes);
    }

    const token = generateToken(demoUser._id);

    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    return res.status(200).redirect('/dashboard');
  } catch (error) {
    console.error('Demo login error:', error);
    next(error);
  }
};

// Logout User
exports.logout = (req, res) => {
  res.clearCookie('token');
  res.status(200).redirect('/');
};
