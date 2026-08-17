const fs = require('fs');
const path = require('path');
const Note = require('../models/Note');

// Helper to remove attachment file from filesystem
const deleteAttachmentFile = (filePath) => {
  if (!filePath) return;
  const absolutePath = path.isAbsolute(filePath)
    ? filePath
    : path.join(__dirname, '..', filePath);
  if (fs.existsSync(absolutePath)) {
    try {
      fs.unlinkSync(absolutePath);
    } catch (err) {
      console.error('Failed to delete file:', err);
    }
  }
};

// Create a new note
exports.createNote = async (req, res) => {
  try {
    const { title, content, tags, pinned } = req.body;

    if (!title || !content) {
      // Clean up uploaded file if validation fails
      if (req.file) deleteAttachmentFile(req.file.path);
      return res.status(400).json({ message: 'Title and content are required.' });
    }

    let parsedTags = [];
    if (tags) {
      if (Array.isArray(tags)) {
        parsedTags = tags;
      } else if (typeof tags === 'string') {
        try {
          parsedTags = JSON.parse(tags);
        } catch {
          parsedTags = tags.split(',').map((t) => t.trim()).filter(Boolean);
        }
      }
    }

    const noteData = {
      title,
      content,
      tags: parsedTags,
      pinned: pinned === 'true' || pinned === true,
      user: req.session.userId,
    };

    if (req.file) {
      noteData.attachment = `/uploads/${req.file.filename}`;
      noteData.attachmentOriginalName = req.file.originalname;
    }

    const note = await Note.create(noteData);
    res.status(201).json(note);
  } catch (error) {
    if (req.file) deleteAttachmentFile(req.file.path);
    console.error('Create note error:', error);
    res.status(500).json({ message: 'Failed to create note.' });
  }
};

// Get all notes for the logged-in user
exports.getNotes = async (req, res) => {
  try {
    const notes = await Note.find({ user: req.session.userId }).sort({
      pinned: -1,
      createdAt: -1,
    });
    res.json(notes);
  } catch (error) {
    console.error('Get notes error:', error);
    res.status(500).json({ message: 'Failed to fetch notes.' });
  }
};

// Get single note by ID
exports.getNoteById = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      user: req.session.userId,
    });

    if (!note) {
      return res.status(404).json({ message: 'Note not found or access denied.' });
    }

    res.json(note);
  } catch (error) {
    console.error('Get note by id error:', error);
    res.status(500).json({ message: 'Failed to fetch note.' });
  }
};

// Update note
exports.updateNote = async (req, res) => {
  try {
    const note = await Note.findOne({
      _id: req.params.id,
      user: req.session.userId,
    });

    if (!note) {
      if (req.file) deleteAttachmentFile(req.file.path);
      return res.status(404).json({ message: 'Note not found or access denied.' });
    }

    const { title, content, tags, pinned, removeAttachment } = req.body;

    if (title !== undefined) note.title = title;
    if (content !== undefined) note.content = content;
    if (pinned !== undefined) note.pinned = pinned === 'true' || pinned === true;

    if (tags !== undefined) {
      if (Array.isArray(tags)) {
        note.tags = tags;
      } else if (typeof tags === 'string') {
        try {
          note.tags = JSON.parse(tags);
        } catch {
          note.tags = tags.split(',').map((t) => t.trim()).filter(Boolean);
        }
      }
    }

    // Handle attachment updates
    if (req.file) {
      // Remove old file if replaced
      if (note.attachment) {
        deleteAttachmentFile(note.attachment);
      }
      note.attachment = `/uploads/${req.file.filename}`;
      note.attachmentOriginalName = req.file.originalname;
    } else if (removeAttachment === 'true' || removeAttachment === true) {
      if (note.attachment) {
        deleteAttachmentFile(note.attachment);
      }
      note.attachment = null;
      note.attachmentOriginalName = null;
    }

    await note.save();
    res.json(note);
  } catch (error) {
    if (req.file) deleteAttachmentFile(req.file.path);
    console.error('Update note error:', error);
    res.status(500).json({ message: 'Failed to update note.' });
  }
};

// Delete note
exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findOneAndDelete({
      _id: req.params.id,
      user: req.session.userId,
    });

    if (!note) {
      return res.status(404).json({ message: 'Note not found or access denied.' });
    }

    if (note.attachment) {
      deleteAttachmentFile(note.attachment);
    }

    res.json({ message: 'Note deleted successfully.' });
  } catch (error) {
    console.error('Delete note error:', error);
    res.status(500).json({ message: 'Failed to delete note.' });
  }
};
