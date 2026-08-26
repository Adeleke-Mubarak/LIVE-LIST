import React, { useState } from 'react';
import StarRating from './StarRating';
import { generateCaption, copyToClipboard } from './ShareableCaption';
import { AnimatePresence, motion } from 'framer-motion';

export default function JournalView({ quests }) {
  const [showToast, setShowToast] = useState(false);
  const completedQuests = quests
    .filter(q => q.status === 'completed' && q.dateCompleted)
    .sort((a, b) => new Date(b.dateCompleted) - new Date(a.dateCompleted));

  const handleCopy = async (quest) => {
    const text = generateCaption(quest);
    await copyToClipboard(text);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  if (completedQuests.length === 0) {
    return (
      <div className="journal-view">
        <div className="journal-empty">
          No quests completed yet. Your story starts when you do.
        </div>
      </div>
    );
  }

  return (
    <div className="journal-view">
      {completedQuests.map(quest => (
        <div key={quest.id} className="journal-entry">
          <span className="journal-date">{quest.dateCompleted}</span>
          <h3 className="journal-text">{quest.text}</h3>
          <span className="category-badge" style={{ display: 'inline-block', marginBottom: '16px' }}>
            {quest.category} • {quest.cost}
          </span>
          
          {quest.note && (
            <div className="journal-note">
              "{quest.note}"
            </div>
          )}

          <div className="journal-stats">
            <div className="rating-row" style={{ margin: 0 }}>
              <span className="rating-label" style={{ width: 'auto' }}>Difficulty</span>
              <StarRating value={quest.difficulty} color="#FFB627" size={16} readonly />
            </div>
            <div className="rating-row" style={{ margin: 0 }}>
              <span className="rating-label" style={{ width: 'auto' }}>Fear</span>
              <StarRating value={quest.fear} color="#FF5C7A" size={16} readonly />
            </div>
            <div className="rating-row" style={{ margin: 0 }}>
              <span className="rating-label" style={{ width: 'auto' }}>Story Value</span>
              <StarRating value={quest.storyValue} color="#4C6EF5" size={16} readonly />
            </div>
          </div>
          
          <div style={{ marginTop: '20px' }}>
            <button className="copy-btn" style={{ borderColor: 'var(--text-primary)', color: 'var(--text-primary)' }} onClick={() => handleCopy(quest)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
              Copy Caption
            </button>
          </div>
        </div>
      ))}

      <AnimatePresence>
        {showToast && (
          <motion.div 
            className="toast"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
          >
            Copied!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
