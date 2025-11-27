'use client';
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
  doc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import type { Client } from './definitions';

const CLIENTS_COLLECTION = 'clients';

// Get all clients for a user
export async function getClients(userId: string): Promise<Client[]> {
  const q = query(
    collection(db, CLIENTS_COLLECTION),
    where('userId', '==', userId)
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(
    (doc) => ({ id: doc.id, ...doc.data() } as Client)
  );
}

// Add a new client
export async function addClient(
  userId: string,
  clientData: Omit<Client, 'id' | 'createdAt' | 'userId'>
) {
  try {
    const docRef = await addDoc(collection(db, CLIENTS_COLLECTION), {
      ...clientData,
      userId,
      createdAt: serverTimestamp(),
    });
    return { id: docRef.id, ...clientData };
  } catch (error) {
    console.error('Error adding document: ', error);
    throw new Error('Failed to add client.');
  }
}

// Update an existing client
export async function updateClient(
  clientId: string,
  clientData: Partial<Omit<Client, 'id' | 'createdAt' | 'userId'>>
) {
  try {
    const clientRef = doc(db, CLIENTS_COLLECTION, clientId);
    await updateDoc(clientRef, clientData);
  } catch (error) {
    console.error('Error updating document: ', error);
    throw new Error('Failed to update client.');
  }
}

// Delete a client
export async function deleteClient(clientId: string) {
  try {
    const clientRef = doc(db, CLIENTS_COLLECTION, clientId);
    await deleteDoc(clientRef);
  } catch (error) {
    console.error('Error deleting document: ', error);
    throw new Error('Failed to delete client.');
  }
}
