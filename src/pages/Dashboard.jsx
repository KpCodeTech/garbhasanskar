import { useState } from "react";

export default function Dashboard({ user }) {
  const [activities, setActivities] = useState([
    { id: 1, name: "Morning Garbh Dhyan", time: "08:00 AM", desc: "15 min guided meditation for calming the mind and baby-bonding.", completed: true },
    { id: 2, name: "Vedic Reading: Ahimsa", time: "11:00 AM", desc: "Focusing on the virtues of kindness and non-violence for fetal brain development.", completed: false, inProgress: true, progressVal: 45 },
    { id: 3, name: "Prenatal Yoga: Trimester 2 Flow", time: "05:00 PM", desc: "Gentle stretches to alleviate back pain and improve flexibility.", completed: false }
  ]);

  const [journalModalOpen, setJournalModalOpen] = useState(false);
  const [journalMood, setJournalMood] = useState("Serene");
  const [journalText, setJournalText] = useState("");
  const [journalLog, setJournalLog] = useState([]);

  // Calculate completed percentage
  const completedCount = activities.filter(a => a.completed).length;
  const inProgressCount = activities.filter(a => a.inProgress).length;
  const progressPercentage = Math.round(((completedCount + (inProgressCount * 0.5)) / activities.length) * 100);

  const toggleActivity = (id) => {
    setActivities(prev => prev.map(act => {
      if (act.id === id) {
        if (act.completed) {
          return { ...act, completed: false, inProgress: false };
        } else if (act.inProgress) {
          return { ...act, completed: true, inProgress: false };
        } else {
          return { ...act, inProgress: true, progressVal: 0 };
        }
      }
      return act;
    }));
  };

  const handleSaveJournal = (e) => {
    e.preventDefault();
    if (!journalText.trim()) return;

    const newLog = {
      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      time: new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
      mood: journalMood,
      text: journalText
    };

    setJournalLog([newLog, ...journalLog]);
    setJournalText("");
    setJournalModalOpen(false);
  };

  return (
    <main class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-12 text-left animate-in fade-in duration-500">
      {/* Header Section */}
      <section class="mb-12">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 class="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-background mb-2">
              Good Morning, {user?.name || "Ananya"}!
            </h2>
            <p class="font-body-lg text-body-lg text-on-surface-variant flex items-center gap-2">
              <span class="material-symbols-outlined text-primary-container">calendar_today</span>
              You are in <span class="font-bold text-primary">Week 24</span> (Trimester 2)
            </p>
          </div>
          <button 
            onClick={() => setJournalModalOpen(true)}
            class="bg-primary-container text-on-primary-container font-label-md text-label-md px-6 py-3 rounded-full hover:shadow-lg hover:shadow-primary/20 active:scale-95 transition-all flex items-center gap-2 cursor-pointer font-semibold"
          >
            <span class="material-symbols-outlined">edit_note</span>
            Log Daily Journal
          </button>
        </div>
      </section>

      {/* Bento Grid Layout */}
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Daily Journey: Left Column */}
        <section class="lg:col-span-7 flex flex-col gap-gutter">
          <div class="bg-surface-container-lowest rounded-3xl p-8 shadow-[0_10px_30px_rgba(248,165,194,0.1)] border border-outline-variant/10">
            <div class="flex items-center justify-between mb-8">
              <h3 class="font-headline-md text-headline-md text-on-surface flex items-center gap-3">
                Daily Journey
                <span class="text-secondary font-label-md text-label-md bg-secondary-container/30 px-3 py-1 rounded-full font-semibold">
                  {progressPercentage}% Completed
                </span>
              </h3>
            </div>
            
            {/* Timeline */}
            <div class="space-y-8 relative before:absolute before:left-[19px] before:top-2 before:bottom-2 before:w-0.5 before:bg-outline-variant/30">
              {activities.map((activity) => (
                <div 
                  key={activity.id} 
                  class={`relative pl-12 flex items-start gap-4 group transition-all`}
                >
                  {/* Status Checkbox Button */}
                  <button 
                    onClick={() => toggleActivity(activity.id)}
                    class={`absolute left-0 w-10 h-10 rounded-full flex items-center justify-center z-10 shadow-md border-2 transition-all cursor-pointer ${
                      activity.completed 
                        ? "bg-secondary border-secondary text-white" 
                        : activity.inProgress 
                          ? "bg-primary-container border-primary-container text-on-primary-container animate-pulse" 
                          : "bg-surface-container-lowest border-outline-variant/50 text-on-surface-variant hover:border-primary/50"
                    }`}
                  >
                    <span class="material-symbols-outlined">
                      {activity.completed ? "done" : activity.inProgress ? "play_circle" : "schedule"}
                    </span>
                  </button>

                  <div 
                    onClick={() => toggleActivity(activity.id)}
                    class={`flex-1 p-5 rounded-2xl border transition-all cursor-pointer ${
                      activity.completed
                        ? "bg-surface-container-low border-secondary/10 opacity-75"
                        : activity.inProgress
                          ? "bg-surface-container-lowest border-primary-container/30 shadow-md ring-2 ring-primary-container/10"
                          : "bg-surface-container-low/50 border-transparent hover:border-outline-variant/20"
                    }`}
                  >
                    <div class="flex justify-between items-start mb-1">
                      <h4 class={`font-label-md text-label-md text-on-surface ${activity.completed ? "line-through text-on-surface-variant" : ""}`}>
                        {activity.name}
                      </h4>
                      <span class="text-caption font-caption text-on-surface-variant">
                        {activity.completed ? "Done" : activity.inProgress ? "In Progress" : activity.time}
                      </span>
                    </div>
                    <p class="text-body-md text-on-surface-variant text-sm mt-1">{activity.desc}</p>
                    
                    {activity.inProgress && (
                      <div class="mt-4 w-full h-2 bg-surface-variant rounded-full overflow-hidden">
                        <div class="h-full bg-secondary rounded-full transition-all duration-300" style={{ width: `${activity.progressVal || 0}%` }}></div>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Journal Entries List (if logged) */}
          {journalLog.length > 0 && (
            <div class="bg-surface-container-lowest rounded-3xl p-8 shadow-[0_10px_30px_rgba(248,165,194,0.05)] border border-outline-variant/10">
              <h3 class="font-headline-md text-headline-md text-on-surface mb-6">Recent Journal Entries</h3>
              <div class="space-y-4">
                {journalLog.map((log, index) => (
                  <div key={index} class="bg-surface-container-low p-5 rounded-2xl">
                    <div class="flex justify-between items-center mb-2">
                      <span class="font-semibold text-primary">{log.mood} Mood</span>
                      <span class="text-caption text-on-surface-variant">{log.date} at {log.time}</span>
                    </div>
                    <p class="text-body-md text-on-surface">{log.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Right Column: Baby Stats & Experts */}
        <section class="lg:col-span-5 flex flex-col gap-gutter">
          {/* Baby's Development Card */}
          <div class="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-[0_10px_30px_rgba(248,165,194,0.1)] border border-outline-variant/10 text-left">
            <div class="p-8">
              <div class="flex items-center gap-3 mb-6">
                <span class="material-symbols-outlined text-tertiary">child_care</span>
                <h3 class="font-headline-md text-headline-md">Baby's Development</h3>
              </div>
              
              <div class="flex flex-col md:flex-row items-center gap-8 mb-6">
                <div class="w-40 h-40 relative flex items-center justify-center">
                  <div class="absolute inset-0 bg-primary-container/20 rounded-full animate-pulse"></div>
                  <img 
                    class="w-32 h-32 object-contain relative z-10" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCNwF6lb0lJrqD5T6LkxPya6UGC_4uK4H4PkO_xKUHxnTwW2X9ZijIvT25AWlBeNQzorvvCRHUJ2DJksaHs0hVR3ExPbHuT8iNTyyxr9RCOHBdrojJYSo2KVnRLj_JbSVM4llbBFDlX0diPJE3nCNEBOpwa7LsAR2s7Es-9yfqs09NCj54GIxK3n8IJgThGadVMS1nyX744r0JVjBZaw7oG4DAWaN1lL6NpZSRJ0ZL2K5TGNt0ijr1B6xE5DM5-P8IB7CKCsT3jA0eu"
                    alt="Baby size representation: Ear of Corn" 
                  />
                </div>
                <div class="text-center md:text-left">
                  <p class="font-label-md text-[12px] text-primary uppercase tracking-widest mb-1 font-bold">Current Size</p>
                  <h4 class="font-headline-lg text-headline-lg text-on-surface mb-2">Ear of Corn</h4>
                  <p class="text-body-md text-on-surface-variant text-sm">
                    Approximately 11.8 inches and 1.3 pounds. Baby's hearing is now fully developed!
                  </p>
                </div>
              </div>
              
              <div class="bg-surface-container rounded-2xl p-4 flex justify-between">
                <div class="text-center flex-1 border-r border-outline-variant/30">
                  <p class="text-caption font-caption text-on-surface-variant">Length</p>
                  <p class="font-label-md text-label-md text-on-surface font-semibold">30.0 cm</p>
                </div>
                <div class="text-center flex-1 border-r border-outline-variant/30">
                  <p class="text-caption font-caption text-on-surface-variant">Weight</p>
                  <p class="font-label-md text-label-md text-on-surface font-semibold">600 g</p>
                </div>
                <div class="text-center flex-1">
                  <p class="text-caption font-caption text-on-surface-variant">Due Date</p>
                  <p class="font-label-md text-label-md text-on-surface font-semibold">Oct 12</p>
                </div>
              </div>
            </div>
          </div>

          {/* Upcoming Expert Session */}
          <div class="bg-primary text-on-primary rounded-3xl p-8 shadow-[0_10px_30px_rgba(140,73,99,0.2)] flex flex-col gap-4 relative overflow-hidden group">
            <div class="absolute top-0 right-0 opacity-10 transform translate-x-1/4 -translate-y-1/4 group-hover:scale-110 transition-transform duration-700">
              <span class="material-symbols-outlined text-[120px] text-white">medical_services</span>
            </div>
            
            <div class="relative z-10">
              <span class="bg-white/20 px-3 py-1 rounded-full text-caption font-label-md mb-4 inline-block font-semibold">Tomorrow at 10:30 AM</span>
              <h3 class="font-headline-md text-headline-md mb-2 text-white">Expert Session</h3>
              <p class="font-body-md mb-6 opacity-90 text-white/95">Genetic Consultation &amp; Diet Review with Dr. Meera Sharma.</p>
              
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 rounded-full border-2 border-white/30 p-0.5">
                  <img 
                    class="w-full h-full object-cover rounded-full" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDccbQfgSPapRF7Tsi8QhU07ZpQTCjIg5O7TbPmdcsQBp_tNIMlxb2siXfBwQyT4ousw8HMjwlS0dJYJnOWoJ_ih9oX9yjWoksPlqV5zeaXzbe-Rm8SztUNN-ZDoSmePWynSzQEjY3ySaDJ6CTNadfT55nUiuWLO-G7D4WzzPx_HigDCFzEOOrCZiY9dpaDi31tYiHU6QwpAbCRapXajafH2X0nPEIi6UpqCbGDZU-z83SZp8bqFxurJ8XF0jpJ7Qty1sGm9DLO_hjs"
                    alt="Dr. Meera Sharma" 
                  />
                </div>
                <div>
                  <p class="font-label-md text-label-md text-white font-semibold">Dr. Meera Sharma</p>
                  <p class="text-caption font-caption text-white/80">Obstetrician-Gynecologist</p>
                </div>
              </div>
              
              <button class="w-full mt-8 bg-white text-primary font-label-md text-label-md py-3 rounded-full hover:bg-surface-container hover:shadow-lg transition-all active:scale-95 shadow-md cursor-pointer font-semibold">
                Add to Calendar
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Explore Quick Links */}
      <section class="mt-gutter">
        <h3 class="font-headline-md text-headline-md mb-6">Explore Wisdom</h3>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div class="bg-surface-container-high p-4 rounded-2xl hover:bg-primary-container/20 transition-all cursor-pointer group flex flex-col items-center text-center gap-3">
            <span class="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">restaurant</span>
            <p class="font-label-md text-label-md text-on-surface">Satvik Diet</p>
          </div>
          <div class="bg-surface-container-high p-4 rounded-2xl hover:bg-primary-container/20 transition-all cursor-pointer group flex flex-col items-center text-center gap-3">
            <span class="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">music_note</span>
            <p class="font-label-md text-label-md text-on-surface">Garbh Sangeet</p>
          </div>
          <div class="bg-surface-container-high p-4 rounded-2xl hover:bg-primary-container/20 transition-all cursor-pointer group flex flex-col items-center text-center gap-3">
            <span class="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">psychology</span>
            <p class="font-label-md text-label-md text-on-surface">Affirmations</p>
          </div>
          <div class="bg-surface-container-high p-4 rounded-2xl hover:bg-primary-container/20 transition-all cursor-pointer group flex flex-col items-center text-center gap-3">
            <span class="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">menu_book</span>
            <p class="font-label-md text-label-md text-on-surface">Ancient Lore</p>
          </div>
        </div>
      </section>

      {/* Journal Logging Dialog Modal */}
      {journalModalOpen && (
        <div class="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div class="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl border border-outline-variant/30 transform scale-100 transition-all">
            <div class="flex justify-between items-center mb-6">
              <h3 class="font-headline-md text-headline-md text-primary flex items-center gap-2">
                <span class="material-symbols-outlined">edit_note</span>
                Daily Journal
              </h3>
              <button 
                onClick={() => setJournalModalOpen(false)}
                class="material-symbols-outlined text-on-surface-variant hover:bg-surface-container p-2 rounded-full cursor-pointer transition-colors"
              >
                close
              </button>
            </div>
            
            <form onSubmit={handleSaveJournal} class="space-y-6">
              <div class="space-y-2">
                <label class="font-label-md text-on-surface-variant block text-sm">How is your energy mood today?</label>
                <div class="flex flex-wrap gap-2 justify-between">
                  {["Happy", "Serene", "Tired", "Anxious", "Energetic"].map((mood) => (
                    <button
                      key={mood}
                      type="button"
                      onClick={() => setJournalMood(mood)}
                      class={`px-4 py-2 rounded-full font-label-md text-sm transition-all border cursor-pointer ${
                        journalMood === mood
                          ? "bg-primary text-white border-primary shadow-md"
                          : "bg-surface-container-low border-outline-variant/30 text-on-surface-variant hover:border-primary/50"
                      }`}
                    >
                      {mood}
                    </button>
                  ))}
                </div>
              </div>

              <div class="space-y-2">
                <label class="font-label-md text-on-surface-variant block text-sm">Notes &amp; Reflections</label>
                <textarea
                  required
                  rows="4"
                  value={journalText}
                  onChange={(e) => setJournalText(e.target.value)}
                  placeholder="Record your thoughts, emotions, and how you bonded with the baby..."
                  class="w-full p-4 bg-surface border border-outline-variant rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-body-md text-on-surface"
                ></textarea>
              </div>

              <button
                type="submit"
                class="w-full bg-primary text-white py-4 rounded-full font-label-md hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg shadow-primary/20 cursor-pointer font-semibold"
              >
                Save Reflections
              </button>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
