import type { Timestamp } from 'firebase/firestore';

export type Client = {
  id: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  userId: string;
  createdAt: Timestamp;
};
