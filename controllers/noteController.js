const Note = require('../models/Note');

// Get all notes for a user
exports.getAllNotes = async (req, res, next) => {
  try {
    const notes = await Note.find({ user: req.userId }).sort({ isPinned: -1, createdAt: -1 });
    res.status(200).render('dashboard', { notes });
  } catch (error) {
    next(error);
  }
};

// Get note form
exports.getNoteForm = (req, res) => {
  res.status(200).render('noteForm', { note: null });
};

// Create a new note
exports.createNote = async (req, res, next) => {
  try {
    const { title, content, category } = req.body;

    if (!title || !content) {
      return res.status(400).render('noteForm', {
        note: null,
        message: 'Please provide title and content',
      });
    }

    const note = await Note.create({
      title,
      content,
      category: category || 'personal',
      user: req.userId,
    });

    res.status(201).redirect('/dashboard');
  } catch (error) {
    next(error);
  }
};

// Get a single note
exports.getNote = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).render('error', { error: 'Note not found' });
    }

    if (note.user.toString() !== req.userId) {
      return res.status(403).render('error', { error: 'Not authorized' });
    }

    res.status(200).render('noteForm', { note });
  } catch (error) {
    next(error);
  }
};

// Update a note
exports.updateNote = async (req, res, next) => {
  try {
    let note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).render('error', { error: 'Note not found' });
    }

    if (note.user.toString() !== req.userId) {
      return res.status(403).render('error', { error: 'Not authorized' });
    }

    note = await Note.findByIdAndUpdate(
      req.params.id,
      { title: req.body.title, content: req.body.content, category: req.body.category },
      { new: true, runValidators: true }
    );

    res.status(200).redirect('/dashboard');
  } catch (error) {
    next(error);
  }
};

// Delete a note
exports.deleteNote = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).render('error', { error: 'Note not found' });
    }

    if (note.user.toString() !== req.userId) {
      return res.status(403).render('error', { error: 'Not authorized' });
    }

    await Note.findByIdAndDelete(req.params.id);

    res.status(200).redirect('/dashboard');
  } catch (error) {
    next(error);
  }
};

// Toggle pin note
exports.togglePin = async (req, res, next) => {
  try {
    let note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    if (note.user.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    note.isPinned = !note.isPinned;
    await note.save();

    res.status(200).json({ isPinned: note.isPinned });
  } catch (error) {
    next(error);
  }
};
