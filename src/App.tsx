import { AnimatePresence, motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import { quickSessions, dailyCards, type TabId } from './data/appData';

const tabs: { id: TabId; label: string; icon: string }[] = [
  { id: 'home', label: 'მედიტაცია', icon: '🧘' },
  { id: 'library', label: 'ბიბლიოთეკა', icon: '🔖' },
  { id: 'sleep', label: 'ძილი', icon: '🌙' },
  { id: 'search', label: 'აღმოაჩინე', icon: '🔍' },
  { id: 'profile', label: 'პროფილი', icon: '👤' },
];

function HomeTab() {
  return (
    <div className="space-y-4 pb-28">
      <p className="pt-1 text-xl text-sky-100/80">დილა მშვიდობისა, მომხმარებელო</p>
      <h1 className="text-5xl font-bold leading-tight text-cyan-300">დაიწყეთ თქვენი მოგზაურობა</h1>
      <div className="glass rounded-3xl p-5"><p className="text-3xl">🎁 სპეციალური შეთავაზება</p><p className="mt-1 text-2xl text-sky-200/80">იწურება 12:41:59-ში</p></div>
      <div className="glass rounded-3xl p-5"><p className="text-3xl">🌬️ სუნთქვის სავარჯიშო</p><p className="mt-2 text-2xl text-sky-200/80">2 წუთიანი რელაქსაცია</p></div>
      {quickSessions.slice(0, 2).map((item) => (
        <div key={item.id} className="glass flex items-center justify-between rounded-3xl p-5">
          <div><p className="text-cyan-300">{item.subtitle}</p><p className="mt-1 text-4xl font-bold leading-tight">{item.title}</p><p className="mt-2 text-2xl text-sky-200/80">{item.duration}</p></div>
          <div className="grid h-24 w-24 place-content-center rounded-3xl bg-[#0d3157] text-4xl">{item.icon}</div>
        </div>
      ))}
    </div>
  );
}

function LibraryTab() {
  return (
    <div className="space-y-4 pb-28">
      <h1 className="pt-2 text-6xl font-bold">ბიბლიოთეკა</h1>
      <div className="glass grid grid-cols-2 rounded-3xl p-6 text-center">
        <div><p className="text-6xl font-bold text-cyan-300">4</p><p className="text-2xl text-sky-200/75">შენახული</p></div>
        <div className="border-l border-cyan-300/30"><p className="text-6xl font-bold text-cyan-300">38</p><p className="text-2xl text-sky-200/75">წუთი სულ</p></div>
      </div>
      {quickSessions.map((item) => (
        <div key={item.id} className="glass flex items-center gap-4 rounded-3xl p-4">
          <div className="grid h-20 w-20 place-content-center rounded-3xl bg-[#0d3157] text-4xl">{item.icon}</div>
          <div className="flex-1"><p className="text-4xl font-semibold">{item.title}</p><p className="text-2xl text-sky-200/80">🕒 {item.duration}</p></div>
          <span className="text-5xl text-cyan-300">›</span>
        </div>
      ))}
    </div>
  );
}

function SleepTab() {
  return (
    <div className="space-y-5 pb-28">
      <div className="glass flex items-center justify-between rounded-3xl p-5"><div><p className="text-4xl font-semibold">ძილის ტაიმერი</p><p className="text-2xl text-sky-200/80">გამორთეთ აუდიო ავტომატურად</p></div><span className="text-5xl text-cyan-300">›</span></div>
      <div className="glass rounded-3xl p-8 text-center"><div className="text-6xl">🌬️</div><p className="mt-4 text-5xl font-semibold">4-7-8 სუნთქვა</p><p className="mt-2 text-2xl text-sky-200/80">ძილის მოსამზადებელი სავარჯიშო</p></div>
      <div className="grid grid-cols-2 gap-4">
        {dailyCards.map((card) => <div key={card.title} className="glass rounded-3xl p-6"><p className="text-5xl">{card.icon}</p><p className="mt-16 text-4xl font-semibold">{card.title}</p><p className="mt-2 text-2xl text-sky-200/80">🕒 {card.duration}</p></div>)}
      </div>
    </div>
  );
}

function SearchTab() {
  return <div className="space-y-4 pb-28"><h1 className="pt-2 text-6xl font-bold">აღმოაჩინე</h1><div className="glass rounded-3xl p-5 text-2xl text-sky-200/75">🔎 სათაური, ტრენერი ან თემა</div></div>;
}
function ProfileTab() {
  return <div className="space-y-4 pb-28 text-center"><h1 className="pt-2 text-6xl font-bold">ტესტ მომხმარებელი</h1><p className="text-3xl text-sky-200/80 underline">test@test.com</p></div>;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const content = useMemo(() => ({home:<HomeTab/>,library:<LibraryTab/>,sleep:<SleepTab/>,search:<SearchTab/>,profile:<ProfileTab/>}[activeTab]), [activeTab]);

  return (
    <main className="mx-auto min-h-screen w-full max-w-md px-4 pt-8 text-white">
      <AnimatePresence mode="wait"><motion.section key={activeTab} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.25 }}>{content}</motion.section></AnimatePresence>
      <nav className="glass fixed bottom-0 left-1/2 z-40 flex w-full max-w-md -translate-x-1/2 justify-between rounded-t-3xl px-3 py-3 backdrop-blur-2xl">
        {tabs.map((tab) => <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex flex-col items-center gap-1 rounded-2xl px-2 py-1 text-sm transition ${tab.id===activeTab ? 'text-cyan-300' : 'text-sky-200/70'}`}><span className="text-2xl">{tab.icon}</span><span>{tab.label}</span></button>)}
      </nav>
    </main>
  );
}
