import { create } from 'zustand';
import { Product, Message } from '@/types';

interface ChatState {
  currentProduct: Product | null;
  isOpen: boolean;
  messages: Message[];
  setCurrentProduct: (product: Product | null) => void;
  setIsOpen: (open: boolean) => void;
  setMessages: (messages: Message[]) => void;
  addMessage: (message: Message) => void;
}

export const useChatStore = create<ChatState>((set) => ({
  currentProduct: null,
  isOpen: false,
  messages: [],
  setCurrentProduct: (product) => set({ currentProduct: product }),
  setIsOpen: (open) => set({ isOpen: open }),
  setMessages: (messages) => set({ messages }),
  addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),
}));

