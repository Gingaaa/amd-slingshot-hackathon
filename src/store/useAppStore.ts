import { create } from 'zustand';

export type NotificationType = 'alert' | 'tip' | 'update';

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  time: string;
  type: NotificationType;
  isRead: boolean;
}

interface AppState {
  showAiChat: boolean;
  toggleAiChat: () => void;
  setAiChat: (isOpen: boolean) => void;
  
  notifications: AppNotification[];
  markAllRead: () => void;
  markAsRead: (id: string) => void;
  removeNotification: (id: string) => void;
  clearAllNotifications: () => void;
}

const initialNotifications: AppNotification[] = [
  {
    id: "1",
    title: "High Sodium Warning",
    description: "Yesterday's dinner exceeded your sodium limit. Drink extra water today!",
    time: "2 hours ago",
    type: "alert",
    isRead: false,
  },
  {
    id: "2",
    title: "Daily Health Tip",
    description: "Eating an apple before a heavy meal reduces overall calorie absorption by 15%.",
    time: "5 hours ago",
    type: "tip",
    isRead: false,
  },
  {
    id: "3",
    title: "Weekly Report Ready",
    description: "Your AI Health report for this week is generated. You scored 84/100!",
    time: "1 day ago",
    type: "update",
    isRead: true, // Example of an already read notification
  }
];

export const useAppStore = create<AppState>((set) => ({
  showAiChat: false,
  toggleAiChat: () => set((state) => ({ showAiChat: !state.showAiChat })),
  setAiChat: (isOpen: boolean) => set({ showAiChat: isOpen }),

  notifications: initialNotifications,
  markAllRead: () => set((state) => ({
    notifications: state.notifications.map(n => ({ ...n, isRead: true }))
  })),
  markAsRead: (id) => set((state) => ({
    notifications: state.notifications.map(n => n.id === id ? { ...n, isRead: true } : n)
  })),
  removeNotification: (id) => set((state) => ({
    notifications: state.notifications.filter(n => n.id !== id)
  })),
  clearAllNotifications: () => set({ notifications: [] }),
}));
