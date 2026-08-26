import React, { useEffect, useState } from 'react';
import { subscribeToQuests, seedUserQuests } from '../firebase/firestore';
import { logout } from '../firebase/auth';
import QuestList from './QuestList';
import JournalView from './JournalView';

export default function MainApp({ user }) {
  const [quests, setQuests] = useState([]);
  const [activeTab, setActiveTab] = useState('free');

  useEffect(() => {
    seedUserQuests(user.uid).catch(console.error);
    const unsubscribe = subscribeToQuests(user.uid, setQuests);
    return () => unsubscribe();
  }, [user.uid]);

  return (
    <div className="main-app">
      <header className="app-header">
        <h1 className="app-title">LIVE LIST<span className="pulse-dot"></span></h1>
        <div className="user-info">
          <span>{user.displayName || user.email}</span>
          <button className="logout-btn" onClick={logout}>Logout</button>
        </div>
      </header>

      <div className="tab-bar">
        <button 
          className={`tab tab-free ${activeTab === 'free' ? 'active' : ''}`}
          onClick={() => setActiveTab('free')}
        >
          ✦ Free
        </button>
        <button 
          className={`tab tab-money ${activeTab === 'money' ? 'active' : ''}`}
          onClick={() => setActiveTab('money')}
        >
          ✦ Money
        </button>
        <button 
          className={`tab tab-journal ${activeTab === 'journal' ? 'active' : ''}`}
          onClick={() => setActiveTab('journal')}
        >
          ✦ Journal
        </button>
      </div>

      <main className="tab-content">
        {activeTab === 'free' && <QuestList quests={quests} section="free" userId={user.uid} />}
        {activeTab === 'money' && <QuestList quests={quests} section="money" userId={user.uid} />}
        {activeTab === 'journal' && <JournalView quests={quests} />}
      </main>
    </div>
  );
}
