import React from 'react';
import { X, Pin, Edit2, Trash2, Calendar, Tag, Paperclip, ExternalLink, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NoteDetailModal = ({ isOpen, onClose, note, onEdit, onDelete, onTogglePin }) => {
  if (!isOpen || !note) return null;

  const formattedDate = new Date(note.createdAt).toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const isImage = (filePath) => {
    if (!filePath) return false;
    return /\.(jpg|jpeg|png|webp|gif)$/i.test(filePath);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden z-10 my-8 flex flex-col max-h-[85vh]"
        >
          {/* Header */}
          <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" /> Created {formattedDate}
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => onTogglePin(note)}
                className={`p-1.5 rounded-lg transition-colors ${
                  note.pinned
                    ? 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50'
                    : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
                title={note.pinned ? 'Unpin note' : 'Pin note'}
              >
                <Pin className={`w-4 h-4 ${note.pinned ? 'fill-amber-500 text-amber-500' : ''}`} />
              </button>

              <button
                onClick={() => {
                  onClose();
                  onEdit(note);
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Edit note"
              >
                <Edit2 className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  onClose();
                  onDelete(note);
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
                title="Delete note"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <div className="w-px h-4 bg-slate-200 dark:bg-slate-800 mx-1" />

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Content Body */}
          <div className="p-6 overflow-y-auto space-y-5 flex-1">
            {/* Title & Pinned Tag */}
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-bold text-slate-900 dark:text-white">
                  {note.title}
                </h1>
                {note.pinned && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300 border border-amber-300/60 dark:border-amber-700/60 flex items-center gap-1 shrink-0">
                    <Pin className="w-2.5 h-2.5 fill-amber-500 text-amber-500" /> Pinned
                  </span>
                )}
              </div>

              {/* Tags */}
              {note.tags && note.tags.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {note.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    >
                      <Tag className="w-3 h-3 text-slate-400" />
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Note Text */}
            <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap font-sans border-t border-slate-100 dark:border-slate-800/80 pt-4">
              {note.content}
            </div>

            {/* Attachment Display */}
            {note.attachment && (
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <Paperclip className="w-3.5 h-3.5 text-brand-500" /> Attached Media / Document:
                </span>

                {isImage(note.attachment) ? (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-100 dark:bg-slate-950 max-h-72">
                    <img
                      src={note.attachment}
                      alt={note.attachmentOriginalName || 'Attached image'}
                      className="w-full h-full object-contain max-h-72"
                    />
                  </div>
                ) : (
                  <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex items-center justify-between">
                    <div className="flex items-center space-x-2 truncate">
                      <FileText className="w-5 h-5 text-brand-500 shrink-0" />
                      <span className="text-xs font-medium text-slate-700 dark:text-slate-300 truncate">
                        {note.attachmentOriginalName || 'Download File'}
                      </span>
                    </div>

                    <a
                      href={note.attachment}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 rounded-lg bg-brand-50 dark:bg-brand-950 text-brand-600 dark:text-brand-400 hover:bg-brand-100 text-xs font-semibold flex items-center gap-1 transition-colors"
                    >
                      Open File <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default NoteDetailModal;
