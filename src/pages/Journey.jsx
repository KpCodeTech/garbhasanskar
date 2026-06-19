import { useState, useRef } from "react";
import { useNavigate } from "react-router";

export default function Journey() {
  const navigate = useNavigate();
  const timelineRef = useRef(null);
  const [activeTrimester, setActiveTrimester] = useState(1); // 1, 2, or 3

  const kanbanColumns = [
    {
      title: "Sattvic Diet",
      icon: "restaurant",
      color: "text-secondary",
      items: [
        { category: "Morning Nutrition", name: "Almond & Saffron Milk", desc: "15 mins • Energizing" },
        { category: "Lunch", name: "Tri-Doshic Mung Dal", desc: "45 mins • Balancing" }
      ]
    },
    {
      title: "Prenatal Yoga",
      icon: "self_improvement",
      color: "text-secondary",
      items: [
        { category: "Flexibility", name: "Gentle Hip Openers", desc: "20 mins • Soothing" }
      ]
    },
    {
      title: "Vedic Stories",
      icon: "auto_stories",
      color: "text-secondary",
      items: [
        { category: "Garba Rakshambika", name: "The Story of Abhimanyu", desc: "10 mins • Educational" }
      ]
    },
    {
      title: "Daily Activities",
      icon: "eco",
      color: "text-secondary",
      items: [
        { category: "Creative", name: "Mindful Mandala Art", desc: "30 mins • Creative" }
      ]
    },
    {
      title: "Lessons & Videos",
      icon: "movie",
      color: "text-secondary",
      items: [
        { category: "Science", name: "Developing Baby's Senses", desc: "12 mins • Scientific" }
      ]
    }
  ];

  const weeksData = [
    // Trimester 1
    { week: 1, text: "Focus on folic acid rich sprouts and greens.", cat: "Diet" },
    { week: 2, text: "Gentle breathing (Anulom Vilom) for 5 mins.", cat: "Yoga" },
    { week: 3, text: "Read the story of Krishna's birth.", cat: "Story" },
    { week: 4, text: "Listen to Raag Yaman for peace.", cat: "Activity" },
    { week: 5, text: "Introduction to Embryonic Development.", cat: "Lesson" },
    { week: 6, text: "Ginger tea for morning sickness.", cat: "Diet" },
    { week: 7, text: "Cat-Cow pose for spine flexibility.", cat: "Yoga" },
    { week: 8, text: "Vedic Mantras for positive vibrations.", cat: "Story" },
    { week: 9, text: "Walk in nature for 15 minutes.", cat: "Activity" },
    { week: 10, text: "Understanding the Heartbeat.", cat: "Lesson" },
    { week: 11, text: "Iron-rich Pomegranate juice.", cat: "Diet" },
    { week: 12, text: "Tadasana for better posture.", cat: "Yoga" },
    { week: 13, text: "Wisdom from Bhagavad Gita Ch. 2.", cat: "Story" },
    
    // Trimester 2
    { week: 14, text: "Increase calcium and proteins with paneer and leafy salads.", cat: "Diet" },
    { week: 15, text: "Perform Butterfly stretch for opening hip flexors.", cat: "Yoga" },
    { week: 16, text: "Read the story of Abhimanyu's learning inside the womb.", cat: "Story" },
    { week: 17, text: "Listen to calming bansuri/flute music in Raag Bhairav.", cat: "Activity" },
    { week: 18, text: "Lesson on baby's sensory cells beginning to form.", cat: "Lesson" },
    { week: 19, text: "Hydration with organic coconut water and chia seeds.", cat: "Diet" },
    { week: 20, text: "Child's pose (Balasana) to relieve lumbar stress.", cat: "Yoga" },
    { week: 21, text: "Explore Vedic architectural patterns and environment flow.", cat: "Story" },
    { week: 22, text: "Practice sketching and coloring mindful mandalas.", cat: "Activity" },
    { week: 23, text: "Scientific lesson on fetal hearing capability.", cat: "Lesson" },
    { week: 24, text: "Protein-rich boiled sprouts salad with lemon juice.", cat: "Diet" },
    { week: 25, text: "Pelvic tilts for strengthening abdominal muscles.", cat: "Yoga" },
    { week: 26, text: "Read the spiritual story of Savitri's persistence.", cat: "Story" },
    
    // Trimester 3
    { week: 27, text: "Chant 'Om' for 10 minutes to stabilize hormones.", cat: "Activity" },
    { week: 28, text: "Lesson on gestational glucose monitoring and health.", cat: "Lesson" },
    { week: 29, text: "Eat vitamin C rich citrus fruits for iron absorption.", cat: "Diet" },
    { week: 30, text: "Squatting exercises (Malasana) for pelvic floor prep.", cat: "Yoga" },
    { week: 31, text: "Read descriptions of ancient Rishis and wisdom.", cat: "Story" },
    { week: 32, text: "Watercolor sketching for creative focus and tranquility.", cat: "Activity" },
    { week: 33, text: "Learn about baby's rapid brain growth and sleep cycles.", cat: "Lesson" },
    { week: 34, text: "High-fiber oats porridge with crushed dates.", cat: "Diet" },
    { week: 35, text: "Safe chest-opening postures to expand breathing space.", cat: "Yoga" },
    { week: 36, text: "Story of Dhruva's unshakeable meditation focus.", cat: "Story" },
    { week: 37, text: "Listen to calming Raag Bhairavi classical melodies.", cat: "Activity" },
    { week: 38, text: "Breathing techniques for smooth uterine contractions.", cat: "Lesson" },
    { week: 39, text: "Easily-digestible Sattvic soup with ghee.", cat: "Diet" },
    { week: 40, text: "Deep relaxation (Shavasana) and affirmative baby-talk.", cat: "Yoga" }
  ];

  const scrollToTimeline = () => {
    const timelineSection = document.getElementById("timeline-title-divider");
    if (timelineSection) {
      timelineSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollTimelineLeft = () => {
    if (timelineRef.current) {
      timelineRef.current.scrollBy({ left: -320, behavior: "smooth" });
    }
  };

  const scrollTimelineRight = () => {
    if (timelineRef.current) {
      timelineRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  const getTrimesterWeeks = () => {
    if (activeTrimester === 1) return weeksData.filter(w => w.week <= 13);
    if (activeTrimester === 2) return weeksData.filter(w => w.week >= 14 && w.week <= 26);
    return weeksData.filter(w => w.week >= 27);
  };

  return (
    <main class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-12 text-left animate-in fade-in duration-500">
      {/* Header */}
      <header class="mb-12 text-center md:text-left">
        <h1 class="font-headline-lg text-headline-lg text-primary mb-2 font-bold">Your Activity Journey</h1>
        <p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
          Nurture your well-being and your baby's growth with our personalized 40-week holistic activity plan, blending ancient wisdom and modern science.
        </p>
      </header>

      {/* Kanban Columns */}
      <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 pb-8">
        {kanbanColumns.map((col, idx) => (
          <div key={idx} class="flex flex-col gap-4">
            <div class="flex items-center justify-between px-2 mb-2">
              <h3 class="font-headline-md text-headline-md text-on-surface flex items-center gap-2 font-bold text-lg">
                <span class={`material-symbols-outlined ${col.color}`}>{col.icon}</span>
                {col.title}
              </h3>
            </div>
            
            {col.items.map((item, itemIdx) => (
              <div 
                key={itemIdx} 
                class="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 shadow-[0_10px_30px_rgba(248,165,194,0.05)] flex flex-col justify-between"
              >
                <div class="flex flex-col mb-4">
                  <span class="font-label-md text-[11px] text-secondary bg-secondary-container/30 px-3 py-1 rounded-full w-fit mb-2 font-bold">
                    {item.category}
                  </span>
                  <h4 class="font-headline-md text-on-surface text-base font-semibold">{item.name}</h4>
                  <p class="font-caption text-caption text-on-surface-variant mt-1 font-medium">{item.desc}</p>
                </div>
                <button 
                  onClick={scrollToTimeline}
                  class="w-full text-primary font-label-md text-label-md py-2 border border-primary/20 rounded-xl hover:bg-primary/5 transition-all cursor-pointer font-bold"
                >
                  View 40-Week Plan
                </button>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* 40-Week Sacred Timeline Divider */}
      <div id="timeline-title-divider" class="my-20 relative">
        <div aria-hidden="true" class="absolute inset-0 flex items-center">
          <div class="w-full border-t border-outline-variant/30"></div>
        </div>
        <div class="relative flex justify-center">
          <span class="bg-surface px-6 font-headline-md text-headline-md text-primary font-bold">The 40-Week Sacred Timeline</span>
        </div>
      </div>

      {/* Timeline Controls & Filter Buttons */}
      <section class="mb-24">
        <div class="flex items-center justify-between mb-8 overflow-x-auto gap-4 hide-scrollbar py-2">
          <div class="flex gap-3">
            {[1, 2, 3].map((tri) => (
              <button
                key={tri}
                onClick={() => setActiveTrimester(tri)}
                class={`px-6 py-2 rounded-full font-label-md text-label-md shrink-0 transition-all font-bold cursor-pointer ${
                  activeTrimester === tri
                    ? "bg-primary text-on-primary shadow-lg shadow-primary/20"
                    : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
                }`}
              >
                Trimester {tri}
              </button>
            ))}
          </div>
          
          <div class="flex gap-2">
            <button 
              onClick={scrollTimelineLeft}
              class="p-2 border border-outline-variant rounded-full text-outline hover:bg-surface-container transition-all cursor-pointer"
            >
              <span class="material-symbols-outlined">arrow_back</span>
            </button>
            <button 
              onClick={scrollTimelineRight}
              class="p-2 border border-outline-variant rounded-full text-outline hover:bg-surface-container transition-all cursor-pointer"
            >
              <span class="material-symbols-outlined">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Timeline Horizontal Scroll Container */}
        <div 
          ref={timelineRef}
          class="grid grid-flow-col auto-cols-[280px] md:auto-cols-[320px] gap-6 overflow-x-auto pb-12 hide-scrollbar scroll-smooth"
        >
          {getTrimesterWeeks().map((w) => (
            <div 
              key={w.week} 
              class="timeline-card bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 flex flex-col justify-between gap-4 shadow-sm hover:shadow-md hover:border-primary/20 transition-all"
            >
              <div class="flex items-center justify-between">
                <span class="font-headline-md text-headline-md text-primary/40 font-bold">Week {w.week}</span>
                <span class="material-symbols-outlined text-secondary opacity-50">spa</span>
              </div>
              
              <div class="h-16 flex items-center">
                <p class="font-body-md text-body-md text-on-surface line-clamp-2 text-sm leading-relaxed">{w.text}</p>
              </div>
              
              <div class="flex items-center gap-2 mt-2">
                <div class="flex-grow h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                  <div class="h-full bg-primary-container transition-all" style={{ width: `${w.week * 2.5}%` }}></div>
                </div>
                <span class="text-[9px] font-bold text-outline uppercase tracking-wider">{w.cat}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Consult Expert CTA */}
      <section class="bg-primary-container/20 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden border border-primary-container/30">
        <div class="absolute -top-12 -right-12 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10"></div>
        <div class="flex-1 text-center md:text-left z-10">
          <h2 class="font-headline-lg text-headline-lg text-on-primary-container mb-4 font-bold">Need a personalized adjustment?</h2>
          <p class="font-body-lg text-body-lg text-on-surface-variant mb-8 leading-relaxed max-w-xl">
            Talk to our AI-powered Ayurvedic Experts to tailor your 40-week journey to your specific needs.
          </p>
          <button 
            onClick={() => navigate("/experts")}
            class="gradient-pill text-on-primary font-label-md text-label-md px-8 py-4 rounded-full shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-transform cursor-pointer font-bold"
          >
            Consult Expert
          </button>
        </div>
        <div class="w-full md:w-1/3 aspect-square bg-surface-container-lowest rounded-2xl shadow-xl overflow-hidden relative group">
          <img 
            class="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfDyKda3ARNhHyDCi7wwusP3_rsp-MPygQEZtqWhS74YFH3-5-fva_jAY4qC2JDaTeA628spF_yPPoUXLs76Y098dc-6-WFVaTq7eez1g1ZiDOe2EV1dm8lwM51keTOkZ1B5pF033emys9fBZezJGupiRCXbZPsak0VrdTE8_lxzRDRGBoWpjOzgRv28ZPElk7hHEyzEs9GEeqUCWzkPmuCVVLe4w7KwFC4juwED6qDFcqVt9jpiH8q-iPL06pO4T9l0e59Hg3Jnpn"
            alt="Pregnant woman yoga" 
          />
          <div class="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors"></div>
        </div>
      </section>
    </main>
  );
}
