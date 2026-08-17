import React, { useState, useEffect, useMemo } from 'react';
import Navbar from '../components/Navbar';
import SearchBar from '../components/SearchBar';
import NoteCard from '../components/NoteCard';
import NoteModal from '../components/NoteModal';
import NoteDetailModal from '../components/NoteDetailModal';
import DeleteConfirmModal from '../components/DeleteConfirmModal';
import { notesApi } from '../services/api';
import { Plus, StickyNote, Loader2, Sparkles, Pin, LayoutGrid, List } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Dashboard = () => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTag, setActiveTag] = useState(null);

  // View Mode: 'list' or 'grid'
  const [viewMode, setViewMode] = useState('list');

  // Modal States
  const [isNoteModalOpen, setIsNoteModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deletingNote, setDeletingNote] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const [selectedNote, setSelectedNote] = useState(null);

  // Fetch all notes on initial load
  const fetchNotes = async () => {
    try {
      setLoading(true);
      const data = await notesApi.getAll();
      setNotes(data);
    } catch (err) {
      setError(err.message || 'Failed to load notes.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  // Compute unique available tags across all notes
  const availableTags = useMemo(() => {
    const tagSet = new Set();
    notes.forEach((note) => {
      if (Array.isArray(note.tags)) {
        note.tags.forEach((tag) => tagSet.add(tag));
      }
    });
    return Array.from(tagSet);
  }, [notes]);

  // Filter & sort notes (Pinned first, then date)
  const filteredNotes = useMemo(() => {
    return notes.filter((note) => {
      const matchesSearch =
        note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        note.content.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesTag = activeTag
        ? Array.isArray(note.tags) && note.tags.includes(activeTag)
        : true;

      return matchesSearch && matchesTag;
    });
  }, [notes, searchTerm, activeTag]);

  // Separate into pinned and unpinned notes
  const pinnedNotes = useMemo(() => filteredNotes.filter((n) => n.pinned), [filteredNotes]);
  const otherNotes = useMemo(() => filteredNotes.filter((n) => !n.pinned), [filteredNotes]);

  // Create or Update Note handler
  const handleSaveNote = async (formData) => {
    try {
      setModalLoading(true);
      if (editingNote) {
        await notesApi.update(editingNote._id, formData);
      } else {
        await notesApi.create(formData);
      }
      setIsNoteModalOpen(false);
      setEditingNote(null);
      await fetchNotes();
    } catch (err) {
      alert(err.message || 'Failed to save note.');
    } finally {
      setModalLoading(false);
    }
  };

  // Toggle Pin Status
  const handleTogglePin = async (note) => {
    try {
      const formData = new FormData();
      formData.append('pinned', !note.pinned);
      await notesApi.update(note._id, formData);
      setNotes((prevNotes) =>
        prevNotes.map((n) => (n._id === note._id ? { ...n, pinned: !n.pinned } : n))
      );
    } catch (err) {
      alert('Failed to update pin status.');
    }
  };

  // Delete Note handler
  const handleDeleteConfirm = async () => {
    if (!deletingNote) return;
    try {
      setDeleteLoading(true);
      await notesApi.delete(deletingNote._id);
      setIsDeleteModalOpen(false);
      setDeletingNote(null);
      setNotes((prevNotes) => prevNotes.filter((n) => n._id !== deletingNote._id));
    } catch (err) {
      alert(err.message || 'Failed to delete note.');
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-16">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Top Header & New Note Action */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
              My Workspace
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {notes.length} {notes.length === 1 ? 'note' : 'notes'} saved in your account
            </p>
          </div>

          <div className="flex items-center space-x-3">
            {/* View Mode Switcher */}
            <div className="flex items-center p-1 rounded-xl bg-slate-200/60 dark:bg-slate-800/60 text-slate-600 dark:text-slate-400">
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-all ${
                  viewMode === 'list'
                    ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm'
                    : 'hover:text-slate-900 dark:hover:text-white'
                }`}
                title="List View"
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-all ${
                  viewMode === 'grid'
                    ? 'bg-white dark:bg-slate-900 text-brand-600 dark:text-brand-400 shadow-sm'
                    : 'hover:text-slate-900 dark:hover:text-white'
                }`}
                title="Grid View"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>

            {/* Create New Note Button */}
            <button
              onClick={() => {
                setEditingNote(null);
                setIsNoteModalOpen(true);
              }}
              className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 active:bg-brand-700 text-white text-xs font-semibold shadow-sm transition-all duration-150 transform hover:-translate-y-0.5"
            >
              <Plus className="w-4 h-4" />
              <span>Create Note</span>
            </button>
          </div>
        </div>

        {/* Search & Tag Filter Bar */}
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          activeTag={activeTag}
          setActiveTag={setActiveTag}
          availableTags={availableTags}
        />

        {/* Loading Spinner */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-brand-600 dark:text-brand-400 animate-spin" />
            <p className="text-xs text-slate-400 mt-3 font-medium">Loading your notes...</p>
          </div>
        ) : error ? (
          <div className="p-4 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-xs text-red-600 dark:text-red-400 text-center">
            {error}
          </div>
        ) : filteredNotes.length === 0 ? (
          /* Empty State */
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center py-20 px-4 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl bg-white/50 dark:bg-slate-900/40"
          >
            <div className="w-14 h-14 rounded-2xl bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 flex items-center justify-center mb-4">
              <StickyNote className="w-7 h-7" />
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {searchTerm || activeTag ? 'No matching notes found' : 'No notes yet'}
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 max-w-sm">
              {searchTerm || activeTag
                ? 'Try adjusting your search criteria or filter tags.'
                : 'Click "Create Note" above to write your first note.'}
            </p>
            {!searchTerm && !activeTag && (
              <button
                onClick={() => {
                  setEditingNote(null);
                  setIsNoteModalOpen(true);
                }}
                className="mt-5 flex items-center space-x-2 px-4 py-2 rounded-xl bg-brand-600 text-white text-xs font-semibold shadow-sm hover:bg-brand-500 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Your First Note</span>
              </button>
            )}
          </motion.div>
        ) : (
          /* Notes Display Layout */
          <div className="space-y-8">
            {/* Pinned Notes Section */}
            {pinnedNotes.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-xs font-bold text-amber-600 dark:text-amber-400 tracking-wider uppercase">
                  <Pin className="w-3.5 h-3.5 fill-amber-500" />
                  <span>Pinned ({pinnedNotes.length})</span>
                </div>

                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
                      : 'space-y-3'
                  }
                >
                  <AnimatePresence>
                    {pinnedNotes.map((note) => (
                      <NoteCard
                        key={note._id}
                        note={note}
                        onEdit={(n) => {
                          setEditingNote(n);
                          setIsNoteModalOpen(true);
                        }}
                        onDelete={(n) => {
                          setDeletingNote(n);
                          setIsDeleteModalOpen(true);
                        }}
                        onTogglePin={handleTogglePin}
                        onViewDetails={(n) => setSelectedNote(n)}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )}

            {/* Other / Regular Notes Section */}
            {otherNotes.length > 0 && (
              <div className="space-y-3">
                {pinnedNotes.length > 0 && (
                  <div className="text-xs font-bold text-slate-400 dark:text-slate-500 tracking-wider uppercase">
                    All Notes ({otherNotes.length})
                  </div>
                )}

                <div
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'
                      : 'space-y-3'
                  }
                >
                  <AnimatePresence>
                    {otherNotes.map((note) => (
                      <NoteCard
                        key={note._id}
                        note={note}
                        onEdit={(n) => {
                          setEditingNote(n);
                          setIsNoteModalOpen(true);
                        }}
                        onDelete={(n) => {
                          setDeletingNote(n);
                          setIsDeleteModalOpen(true);
                        }}
                        onTogglePin={handleTogglePin}
                        onViewDetails={(n) => setSelectedNote(n)}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Note Create/Edit Modal */}
      <NoteModal
        isOpen={isNoteModalOpen}
        onClose={() => {
          setIsNoteModalOpen(false);
          setEditingNote(null);
        }}
        onSave={handleSaveNote}
        editingNote={editingNote}
        loading={modalLoading}
      />

      {/* Note Detail Full View Modal */}
      <NoteDetailModal
        isOpen={!!selectedNote}
        onClose={() => setSelectedNote(null)}
        note={selectedNote}
        onEdit={(n) => {
          setEditingNote(n);
          setIsNoteModalOpen(true);
        }}
        onDelete={(n) => {
          setDeletingNote(n);
          setIsDeleteModalOpen(true);
        }}
        onTogglePin={handleTogglePin}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setDeletingNote(null);
        }}
        onConfirm={handleDeleteConfirm}
        noteTitle={deletingNote?.title || ''}
        loading={deleteLoading}
      />
    </div>
  );
};

export default Dashboard;
