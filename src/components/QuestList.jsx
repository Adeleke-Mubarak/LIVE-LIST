import React, { useState } from 'react';
import ProgressBar from './ProgressBar';
import FilterChips from './FilterChips';
import QuestCard from './QuestCard';
import { addQuest, updateQuest, deleteQuest } from '../firebase/firestore';

export default function QuestList({ quests, section, userId }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [newText, setNewText] = useState('');

  const sectionQuests = quests.filter(q => q.section === section);
  
  const filteredQuests = sectionQuests.filter(q => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Not Started') return q.status === 'not_started';
    if (activeFilter === 'Planned') return q.status === 'planned';
    if (activeFilter === 'Completed') return q.status === 'completed';
    return true;
  });

  const completedCount = sectionQuests.filter(q => q.status === 'completed').length;
  const accentColor = section === 'free' ? 'var(--accent-gold)' : 'var(--accent-teal)';
  const title = section === 'free' ? 'Free to Start' : "When There's Money";

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newText.trim()) return;
    
    await addQuest(userId, {
      text: newText.trim(),
      category: 'Random',
      section,
      difficulty: 3,
      fear: 3,
      storyValue: 3,
      cost: section === 'free' ? 'Free' : '₦',
      status: 'not_started',
      dateCompleted: null,
      note: ''
    });
    setNewText('');
  };

  const handleUpdate = async (questId, updates) => {
    await updateQuest(userId, questId, updates);
  };

  const handleDelete = async (questId) => {
    await deleteQuest(userId, questId);
  };

  return (
    <div className="quest-section">
      <h2 className="section-header" style={{ color: accentColor }}>{title}</h2>
      
      <ProgressBar 
        completed={completedCount} 
        total={sectionQuests.length} 
        color={accentColor} 
      />
      
      <FilterChips activeFilter={activeFilter} onFilterChange={setActiveFilter} />
      
      <form className="add-quest-row" onSubmit={handleAdd}>
        <input 
          type="text" 
          className="add-input"
          placeholder="Add a new quest..."
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
        />
        <button type="submit" className="add-btn" style={{ backgroundColor: accentColor }}>
          +
        </button>
      </form>

      <div className="quest-list">
        {filteredQuests.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>
            No quests found.
          </p>
        ) : (
          filteredQuests.map(quest => (
            <QuestCard 
              key={quest.id} 
              quest={quest} 
              onUpdate={handleUpdate} 
              onDelete={handleDelete}
              accentColor={accentColor}
            />
          ))
        )}
      </div>
    </div>
  );
}
