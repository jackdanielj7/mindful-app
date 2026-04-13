export type TabId = 'home' | 'library' | 'sleep' | 'search' | 'profile';

export interface QuickSession {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  icon: string;
  category: 'focus' | 'stress' | 'sleep' | 'morning';
}

export const quickSessions: QuickSession[] = [
  {
    id: 'morning-mindfulness',
    title: 'დაიწყეთ მაინდფულნესით',
    subtitle: 'შესავალი კურსი',
    duration: '10 წუთი',
    icon: '🧘',
    category: 'morning',
  },
  {
    id: 'sleep-relax',
    title: 'ჩაიძინეთ ძილის ამბავით',
    subtitle: 'საღამოს სესია',
    duration: '15 წუთი',
    icon: '💤',
    category: 'sleep',
  },
  {
    id: 'stress-reset',
    title: 'სტრესის შემსუბუქება',
    subtitle: 'სწრაფი პაუზა',
    duration: '5 წუთი',
    icon: '🧠',
    category: 'stress',
  },
  {
    id: 'focus-timer',
    title: 'ფოკუსირება',
    subtitle: 'ღრმა სუნთქვა',
    duration: '12 წუთი',
    icon: '⏱️',
    category: 'focus',
  },
];

export const dailyCards = [
  { title: 'წვიმის ხმა', duration: '60 წუთი', icon: '🌧️' },
  { title: 'ღამის ცა', duration: '25 წუთი', icon: '🌙' },
];