export interface HomeownerChatThread {
  id: string;
  name: string;
  avatar?: string;
  lastPreview: string;
  timeLabel: string;
  unread?: boolean;
  /** Initials when no avatar image */
  initials?: string;
  online?: boolean;
  subtitle?: string;
}

export const HOMEOWNER_CHAT_THREADS: HomeownerChatThread[] = [
  {
    id: "t1",
    name: "Elena Vance",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=96&h=96&fit=crop&q=80",
    lastPreview: "I've attached the revised 3D renders f…",
    timeLabel: "Just now",
    online: true,
    subtitle: "Lead Architect • Online",
  },
  {
    id: "t2",
    name: "Marco Rossi",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=96&h=96&fit=crop&q=80",
    lastPreview: "Did you see my note about the mar…",
    timeLabel: "2h ago",
    unread: true,
  },
  {
    id: "t3",
    name: "Studio Ten Group",
    initials: "ST",
    lastPreview: "The project timeline has been updated.",
    timeLabel: "Yesterday",
  },
];

export type HomeownerChatMessage = {
  id: string;
  author: "me" | "them";
  text: string;
};

export const HOMEOWNER_CHAT_MESSAGES: HomeownerChatMessage[] = [
  {
    id: "1",
    author: "them",
    text: "Hello! I've spent the morning refining the sun-tracking model for the terrace. The natural lighting at 4 PM will be exactly what we discussed.",
  },
  {
    id: "2",
    author: "me",
    text: "That sounds incredible, Elena. Did you manage to integrate the terracotta tile samples we looked at last week into the renders?",
  },
  {
    id: "3",
    author: "them",
    text: "Yes! I've attached the updated views. The warm tones of the terracotta really ground the modern architecture.",
  },
];
