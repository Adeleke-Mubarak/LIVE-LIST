import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  getDocs,
  limit,
  writeBatch,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { seedQuests } from '../data/seedQuests';

const getUserQuestsRef = (userId) =>
  collection(db, 'users', userId, 'quests');

export const subscribeToQuests = (userId, callback) => {
  const q = query(getUserQuestsRef(userId), orderBy('createdAt', 'asc'));
  return onSnapshot(q, (snapshot) => {
    const quests = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    callback(quests);
  });
};

export const addQuest = async (userId, quest) => {
  return addDoc(getUserQuestsRef(userId), {
    ...quest,
    createdAt: serverTimestamp(),
  });
};

export const updateQuest = async (userId, questId, updates) => {
  const questRef = doc(db, 'users', userId, 'quests', questId);
  return updateDoc(questRef, updates);
};

export const deleteQuest = async (userId, questId) => {
  const questRef = doc(db, 'users', userId, 'quests', questId);
  return deleteDoc(questRef);
};

export const seedUserQuests = async (userId) => {
  // Check if user already has quests
  const q = query(getUserQuestsRef(userId), limit(1));
  const snapshot = await getDocs(q);
  if (!snapshot.empty) return; // Already seeded

  // Batch write all seed quests
  const batchSize = 500; // Firestore batch limit
  let batch = writeBatch(db);
  let count = 0;

  for (const quest of seedQuests) {
    const questRef = doc(getUserQuestsRef(userId));
    batch.set(questRef, {
      ...quest,
      createdAt: Timestamp.now(),
    });
    count++;

    if (count % batchSize === 0) {
      await batch.commit();
      batch = writeBatch(db);
    }
  }

  if (count % batchSize !== 0) {
    await batch.commit();
  }
};
