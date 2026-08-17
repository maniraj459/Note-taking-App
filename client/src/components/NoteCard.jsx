import React from 'react';
import { Pin, Edit2, Trash2, Paperclip, Calendar, Tag, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';

const NoteCard = ({ note, onEdit, onDelete, onTogglePin, onViewDetails }) => {
  const formattedDate = new Date(note.createdAt).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  const isImage = (filePath) => {
    if (!filePath) return false;
    return /\.(jpg|jpeg|png|webp|gif)$/i.test(filePath);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
      className={`group relative p-4 rounded-xl border transition-all duration-150 ${
        note.pinned
          ? 'bg-amber-50/40 dark:bg-amber-950/20 border-amber-200/80 dark:border-amber-800/40'
          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Title and Pin Status */}
        <div className="flex-1 min-w-0 cursor-pointer" onClick={() => onViewDetails(note)}>
          <div className="flex items-center space-x-2">
            <h3 className="text-base font-semibold text-slate-900 dark:text-white truncate group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
              {note.title}
            </h3>
            {note.pinned && (
              <span className="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300 border border-amber-300/60 dark:border-amber-700/60 flex items-center gap-1">
                <Pin className="w-2.5 h-2.5 fill-amber-500 text-amber-500" /> Pinned
              </span>
            )}
          </div>
          <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed whitespace-pre-wrap">
            {note.content}
          </p>
        </div>

        {/* Quick Action Icons */}
        <div className="flex items-center space-x-1 shrink-0">
          <button
            onClick={() => onTogglePin(note)}
            className={`p-1.5 rounded-lg transition-colors ${
              note.pinned
                ? 'text-amber-600 dark:text-amber-400 hover:bg-amber-100/60 dark:hover:bg-amber-900/40'
                : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title={note.pinned ? 'Unpin note' : 'Pin note to top'}
            aria-label="Toggle pin"
          >
            <Pin className={`w-4 h-4 ${note.pinned ? 'fill-amber-500' : ''}`} />
          </button>

          <button
            onClick={() => onEdit(note)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title="Edit note"
            aria-label="Edit note"
          >
            <Edit2 className="w-4 h-4" />
          </button>

          <button
            onClick={() => onDelete(note)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors"
            title="Delete note"
            aria-label="Delete note"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Attachment Preview / Badge */}
      {note.attachment && (
        <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400 truncate">
            <Paperclip className="w-3.5 h-3.5 text-brand-500 shrink-0" />
            <span className="truncate max-w-[200px]" title={note.attachmentOriginalName || 'Attachment'}>
              {note.attachmentOriginalName || 'Attachment file'}
            </span>
          </div>

          <a
            href={note.attachment}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] font-medium text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            View File <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}

      {/* Tags and Meta Footer */}
      <div className="mt-3 flex items-center justify-between text-xs text-slate-400 dark:text-slate-500">
        <div className="flex flex-wrap items-center gap-1.5">
          {note.tags && note.tags.length > 0 ? (
            note.tags.map((tag, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"
              >
                <Tag className="w-2.5 h-2.5 text-slate-400" />
                {tag}
              </span>
            ))
          ) : (
            <span className="text-[11px] italic text-slate-400">Untagged</span>
          )}
        </div>

        <div className="flex items-center space-x-1 shrink-0 text-[11px]">
          <Calendar className="w-3 h-3" />
          <span>{formattedDate}</span>
        </div>
      </div>
    </motion.div>
  );
};

export default NoteCard;
