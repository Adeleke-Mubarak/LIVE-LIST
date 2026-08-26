import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import StarRating from './StarRating';
import { generateCaption, copyToClipboard } from './ShareableCaption';

export default function QuestCard({ quest, onUpdate, onDelete, accentColor }) {
  const [expanded, setExpanded] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const toggleStatus = (e) => {
    e.stopPropagation();
    const statuses = ['not_started', 'planned', 'completed'];
    const currentIndex = statuses.indexOf(quest.status);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];
    
    let updates = { status: nextStatus };
    if (nextStatus === 'completed') {
      updates.dateCompleted = new Date().toISOString().split('T')[0];
    } else if (quest.status === 'completed') {
      updates.dateCompleted = null;
    }
    
    onUpdate(quest.id, updates);
  };

  const handleUpdate = (field, value) => {
    onUpdate(quest.id, { [field]: value });
  };

  const handleStatusBtnClick = (status) => {
    let updates = { status };
    if (status === 'completed' && quest.status !== 'completed') {
      updates.dateCompleted = new Date().toISOString().split('T')[0];
    } else if (status !== 'completed' && quest.status === 'completed') {
      updates.dateCompleted = null;
    }
    onUpdate(quest.id, updates);
  };

  const cycleCost = () => {
    const costs = ['Free', '₦', '₦₦', '₦₦₦'];
    const idx = costs.indexOf(quest.cost);
    const nextCost = costs[(idx + 1) % costs.length] || 'Free';
    handleUpdate('cost', nextCost);
  };

  const handleCopy = async () => {
    const text = generateCaption(quest);
    await copyToClipboard(text);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this quest?")) {
      onDelete(quest.id);
    }
  };

  return (
    <>
      <div className="quest-card" onClick={() => setExpanded(!expanded)}>
        <div className="quest-card-header">
          <div 
            className={`status-dot ${quest.status}`} 
            onClick={toggleStatus}
          />
          <div className="quest-text-col">
            <span className={`quest-text ${quest.status === 'completed' ? 'completed' : ''}`}>
              {quest.text}
            </span>
            <span className="category-badge">{quest.category}</span>
          </div>
          <svg 
            className={`expand-icon ${expanded ? 'expanded' : ''}`} 
            width="20" height="20" viewBox="0 0 24 24" 
            fill="none" stroke="currentColor" strokeWidth="2"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{ overflow: 'hidden' }}
            >
              <div className="quest-details" onClick={e => e.stopPropagation()}>
                <div className="rating-row">
                  <span className="rating-label">Difficulty</span>
                  <StarRating value={quest.difficulty} onChange={v => handleUpdate('difficulty', v)} color="#FFB627" />
                </div>
                <div className="rating-row">
                  <span className="rating-label">Fear</span>
                  <StarRating value={quest.fear} onChange={v => handleUpdate('fear', v)} color="#FF5C7A" />
                </div>
                <div className="rating-row">
                  <span className="rating-label">Story Value</span>
                  <StarRating value={quest.storyValue} onChange={v => handleUpdate('storyValue', v)} color="#4C6EF5" />
                </div>
                
                <div className="rating-row">
                  <span className="rating-label">Cost</span>
                  <button className="cost-selector" onClick={cycleCost}>
                    {quest.cost || 'Free'}
                  </button>
                </div>

                <div className="status-buttons">
                  {['not_started', 'planned', 'completed'].map(s => (
                    <button 
                      key={s} 
                      className={`status-btn ${quest.status === s ? `active ${s}` : ''}`}
                      onClick={() => handleStatusBtnClick(s)}
                    >
                      {s.replace('_', ' ').toUpperCase()}
                    </button>
                  ))}
                </div>

                {quest.dateCompleted && (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginBottom: '16px' }}>
                    Completed on {quest.dateCompleted}
                  </p>
                )}

                <textarea 
                  className="story-textarea"
                  placeholder="What happened? How did it feel?"
                  value={quest.note || ''}
                  onChange={e => handleUpdate('note', e.target.value)}
                />

                <div className="card-actions">
                  <button className="copy-btn" style={{ borderColor: accentColor, color: accentColor }} onClick={handleCopy}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
                    Copy Caption
                  </button>
                  <button className="delete-btn" onClick={handleDelete}>Delete Quest</button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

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
    </>
  );
}
