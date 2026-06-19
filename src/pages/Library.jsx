import { useState } from "react";

export default function Library() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTrimester, setSelectedTrimester] = useState("All Trimesters");
  const [selectedType, setSelectedType] = useState("Activity Type");
  
  // Interactive Sattvic cookbook state
  const [cookbookOpen, setCookbookOpen] = useState(false);
  
  // Interactive Audio player state
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackProgress, setTrackProgress] = useState(35);

  const cookbookRecipes = [
    { name: "Sattvic Mung Dal Khichdi", trimester: "1st Trimester", benefits: "Easy to digest, balances all three doshas, high protein.", ingredients: "Split yellow mung dal, Basmati rice, Ghee, Cumin seeds, Ginger, Turmeric." },
    { name: "Almond Saffron Milk", trimester: "2nd Trimester", benefits: "Nourishes Ojas (vitality), rich in calcium and magnesium.", ingredients: "Almonds (soaked and peeled), Whole milk or Oat milk, Saffron threads, Cardamom, Honey." },
    { name: "Coconut Date Kheer", trimester: "3rd Trimester", benefits: "Provides energy, supports healthy lactation, naturally sweet.", ingredients: "Fresh grated coconut, Dates, Coconut milk, Cardamom powder, Pistachios." }
  ];

  const tracks = [
    { id: 1, title: "Raga Yaman Evening", time: "12:00", trimester: "2nd Trimester", type: "Music", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAF8grW2cioEiL0sERqtP6l-Xqfh91Imhhrpvpx9fNZ2Y9YojOBz2XhGvsfOt5iuEXRd8hNl5hpVAeL7EMof-53O81_SRMYtICBwzn21YZAEQiucKBnCDPhromHlEcvqZx-yFTRoUBGZ4uf3rpB5jawUPSRuTgzQ0Vgi7zZfETm8n-XBDilrpSYZ_1ubMMHw9DO8n3cCF_X0ylx8jxXwUAHp9ii8BwQS9RlAsOYLDDhsMxfxwSYmteupByZ_xfF8adpwp7hfQfdwUA8" },
    { id: 2, title: "Morning Forest Walk", time: "08:30", trimester: "All Stages", type: "Meditation", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD07j7EvkoLVE9wrCGTbovz4X_Gn7jyGC-ZKzzeac_UhepAl4Fg9j5AqUicFGaShgyiF2elMArKkPQMbQNmWCAinH7MhttCteoe14fOTZ1SlanWZ-n922vRHTP-bVm_ErjduziloPPb4tRvu-kcBhgZSb4-iFCW9LJ1rD330xWTTOxm5s06F-msdf8GUMpBoRLzHGBPzRzxOTc_QIOSQxCA7FztB5f7GNLGL649Sv42NACAVgCIOS84IqHiG0kswHbxUt5qhDvpWVNq" },
    { id: 3, title: "Om Mani Padme Hum", time: "22:00", trimester: "All Stages", type: "Chanting", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhEe6Ys0fV3xdBALpqVunEs6Pfk5lK_HMhKRHk8EuyvBMODGhW9T2iUL0gQARahot5zsFHfTeTP80rYfaPfPoAkm99-5LBR0Hig54M3AI8jjB6yI-d8MuPludeMQn4BHvZZVG5oSOfrfvh9cD2dWllYBJjD03PJhWxID-901Itq21keqR1hlIhrM8hZDqe9YSfC6Mp-jkCIveZbEg49JEChG-ufY3oRhSjY96LwhRrFfVj1PJdVS880ECVvrgGhdG6-rlC9ZlAJHAf" },
    { id: 4, title: "Focus & Clarity Chants", time: "15:00", trimester: "All Stages", type: "Chanting", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB3qk0U0Gfg5cCtxumTW8YDn6pmpmZ5XRFQT88hLPn3iabv3Sqz3fkntthY368diIjaTbDNiw2AHXeRqSd0-06-Ne6EbuQSBnd1G8qfU2m9YAntfs0rfNm9Mnum1zNAc-5g6vbXhqJ7LtjfxH5qWxJgivPySQ_9fYhQGSq7AXX6eH324QWLMRfTud8w8xvS2pSTw7uPRmCyn9RI4G_B1vaAHgbMQCGvjLXa3McWtyNiAdL6d-dxOmUP2SGD1-R_13m0UHgEp1Bq_pjl" }
  ];

  const handlePlayTrack = (track) => {
    if (currentTrack?.id === track.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
      setTrackProgress(20);
    }
  };

  const filteredTracks = tracks.filter(track => {
    const matchesSearch = track.title.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesTrimester = selectedTrimester === "All Trimesters" || 
      track.trimester === selectedTrimester || 
      track.trimester === "All Stages";

    const matchesType = selectedType === "Activity Type" || 
      track.type.toLowerCase() === selectedType.toLowerCase();

    return matchesSearch && matchesTrimester && matchesType;
  });

  return (
    <main class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 text-left animate-in fade-in duration-500 pb-36">
      {/* Hero Section */}
      <section class="mb-12">
        <h1 class="font-headline-lg text-headline-lg text-primary mb-2">Activity Library</h1>
        <p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
          Discover a sanctuary of wisdom curated for your journey. From ancient melodies to mindful movement.
        </p>
      </section>

      {/* Search & Filter Bar */}
      <section class="mb-10 flex flex-col md:flex-row gap-4">
        <div class="relative flex-1 group">
          <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">search</span>
          <input 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            class="w-full pl-12 pr-4 py-4 bg-surface-container-lowest border border-outline-variant/30 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all soft-shadow font-body-md" 
            placeholder="Search activities, ragas, or recipes..." 
            type="text"
          />
        </div>
        
        <div class="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
          <div class="relative min-w-[140px]">
            <select 
              value={selectedTrimester}
              onChange={(e) => setSelectedTrimester(e.target.value)}
              class="w-full appearance-none pr-10 pl-4 py-4 bg-surface-container-lowest border border-outline-variant/30 rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-label-md text-on-surface-variant cursor-pointer soft-shadow"
            >
              <option>All Trimesters</option>
              <option>1st Trimester</option>
              <option>2nd Trimester</option>
              <option>3rd Trimester</option>
            </select>
            <span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline">expand_more</span>
          </div>
          
          <div class="relative min-w-[140px]">
            <select 
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              class="w-full appearance-none pr-10 pl-4 py-4 bg-surface-container-lowest border border-outline-variant/30 rounded-2xl focus:ring-2 focus:ring-primary/20 outline-none font-label-md text-on-surface-variant cursor-pointer soft-shadow"
            >
              <option>Activity Type</option>
              <option>Music</option>
              <option>Meditation</option>
              <option>Chanting</option>
            </select>
            <span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-outline">filter_list</span>
          </div>
        </div>
      </section>

      {/* Main Categories Bento Grid */}
      <div class="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Category 1: Music Therapy */}
        <div class="md:col-span-8 group relative overflow-hidden rounded-3xl soft-shadow bg-surface-container-lowest p-1 border border-outline-variant/10">
          <div class="h-[400px] rounded-3xl overflow-hidden relative">
            <img 
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3qjuWbIx9Iz81oQjJMqlvMchXMMZ_gcrsO39YkMJ5HdIWgKOzFpsw6L07EiYt3yqUmyJBASHZrFuPfO1wleF65l_6h0F6XK9lWWka9sSK-sUiuScW5mWVBUrZEb3exaJebOvVwMopFtpEyyAv56S79BO5X37GZLFKGGubMxssfjhq9-1aCvi2OD-qCdm_16Zs6AZkTuFKIw7YgiVWWw-FJa3vZtCpNAkWQiGSSFbQaoH6Ks0sq_zHaeb9Hw8DSVN2asu837nuWb5k" 
              alt="Veena musical instrument close up" 
            />
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
            
            <div class="absolute bottom-0 left-0 p-8 w-full flex justify-between items-end z-10">
              <div>
                <span class="inline-block px-3 py-1 rounded-full bg-tertiary/25 backdrop-blur-md text-tertiary-fixed-dim font-label-md mb-3 border border-tertiary/30 font-semibold">Raga Chikitsa</span>
                <h3 class="font-headline-md text-headline-md text-white mb-2">Music Therapy for Vitality</h3>
                <p class="text-white/80 font-body-md max-w-md text-sm">
                  Ancient melodic structures designed to harmonize the mother's heartbeat and fetal growth.
                </p>
              </div>
              <button 
                onClick={() => handlePlayTrack({ id: 1, title: "Raga Yaman (Music Therapy)", time: "12:00", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuB3qjuWbIx9Iz81oQjJMqlvMchXMMZ_gcrsO39YkMJ5HdIWgKOzFpsw6L07EiYt3yqUmyJBASHZrFuPfO1wleF65l_6h0F6XK9lWWka9sSK-sUiuScW5mWVBUrZEb3exaJebOvVwMopFtpEyyAv56S79BO5X37GZLFKGGubMxssfjhq9-1aCvi2OD-qCdm_16Zs6AZkTuFKIw7YgiVWWw-FJa3vZtCpNAkWQiGSSFbQaoH6Ks0sq_zHaeb9Hw8DSVN2asu837nuWb5k" })}
                class="w-16 h-16 rounded-full organic-gradient flex items-center justify-center shadow-lg active:scale-95 transition-all text-white cursor-pointer hover:rotate-6"
              >
                <span class="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {currentTrack?.id === 1 && isPlaying ? "pause" : "play_arrow"}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Category 2: Meditation */}
        <div class="md:col-span-4 group flex flex-col bg-surface-container-lowest rounded-3xl soft-shadow border border-outline-variant/10 overflow-hidden">
          <div class="h-48 overflow-hidden">
            <img 
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoIbxl6GAoAjVeZ5tBhXhIu3mnqbQdTDHlxESK9slwiiFv-DWvo0UKHgZ9jhkRjbjmtmT19A9N6pWlhXxh_BX-iXcBDWAQff-dAz4IsxsKsAnkgy5x-qKjzZEZs9TbLX1xL44sXtQZy9sHA10ES_FB9G5XphJ906B0YXPaenC32w0z55Mbes9n6Nzzu4DbXWuiUTBDWqshClnMw7FHx1XXa6pv1AyMro1u7RnYxNovznCdzuiTilIPcZZ9cTK2IQKp1rxQFvRvG_V2" 
              alt="Zen garden"
            />
          </div>
          <div class="p-6 flex flex-col flex-grow">
            <span class="text-secondary font-label-md mb-2 font-semibold">Meditation</span>
            <h3 class="font-headline-md text-headline-md text-on-surface mb-3">Breath of Connection</h3>
            <p class="text-on-surface-variant font-body-md mb-6 flex-grow text-sm">
              A 15-minute visualization to strengthen the bond between you and your baby.
            </p>
            <button 
              onClick={() => handlePlayTrack({ id: 2, title: "Breath of Connection (Guided)", time: "15:00", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAoIbxl6GAoAjVeZ5tBhXhIu3mnqbQdTDHlxESK9slwiiFv-DWvo0UKHgZ9jhkRjbjmtmT19A9N6pWlhXxh_BX-iXcBDWAQff-dAz4IsxsKsAnkgy5x-qKjzZEZs9TbLX1xL44sXtQZy9sHA10ES_FB9G5XphJ906B0YXPaenC32w0z55Mbes9n6Nzzu4DbXWuiUTBDWqshClnMw7FHx1XXa6pv1AyMro1u7RnYxNovznCdzuiTilIPcZZ9cTK2IQKp1rxQFvRvG_V2" })}
              class="w-full py-3 rounded-xl bg-secondary-container text-on-secondary-container font-label-md flex items-center justify-center gap-2 hover:bg-secondary-fixed transition-colors font-bold cursor-pointer"
            >
              <span class="material-symbols-outlined text-xl">spa</span>
              Begin Journey
            </button>
          </div>
        </div>

        {/* Category 3: Vedic Chants */}
        <div class="md:col-span-4 group flex flex-col bg-surface-container-lowest rounded-3xl soft-shadow border border-outline-variant/10 overflow-hidden">
          <div class="h-48 overflow-hidden">
            <img 
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBeZ6ggQF39VI1BNj1oIT6VmhnL3yXKQ_YbmSeLP-oxEuh124CjysfJYur5lo4O2s7h462-u06JL4zK2G9-mtmMva9XG6LfvluHaDlhxsCice3tf0Bw_RcqwcCpBzx61u-OzDjehCbA1yzAB0awQGVBfD0H4p462N2FHn5qK2alucLel3F_tr9G-A_h879OOb7osLLIJocqxjoyc8q1bbkGskIrVWd5yR06WkSYxZSOnJHfOCCZZt_87s6DOJiw9xFn2fI7s10kb3yx" 
              alt="Sanskrit writing scrolls"
            />
          </div>
          <div class="p-6 flex flex-col flex-grow">
            <span class="text-tertiary font-label-md mb-2 font-semibold">Vedic Wisdom</span>
            <h3 class="font-headline-md text-headline-md text-on-surface mb-3">Garbha Raksha Stotram</h3>
            <p class="text-on-surface-variant font-body-md mb-6 flex-grow text-sm">
              Protective chants for healthy development and spiritual aura.
            </p>
            <div class="flex items-center justify-between">
              <span class="text-caption font-caption text-on-surface-variant/80 font-medium">12 Tracks • 45 mins</span>
              <button 
                onClick={() => handlePlayTrack({ id: 3, title: "Garbha Raksha Stotram", time: "45:00", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBeZ6ggQF39VI1BNj1oIT6VmhnL3yXKQ_YbmSeLP-oxEuh124CjysfJYur5lo4O2s7h462-u06JL4zK2G9-mtmMva9XG6LfvluHaDlhxsCice3tf0Bw_RcqwcCpBzx61u-OzDjehCbA1yzAB0awQGVBfD0H4p462N2FHn5qK2alucLel3F_tr9G-A_h879OOb7osLLIJocqxjoyc8q1bbkGskIrVWd5yR06WkSYxZSOnJHfOCCZZt_87s6DOJiw9xFn2fI7s10kb3yx" })}
                class="w-10 h-10 rounded-full bg-tertiary-container text-white flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <span class="material-symbols-outlined text-lg">queue_music</span>
              </button>
            </div>
          </div>
        </div>

        {/* Category 4: Sattvic Recipes */}
        <div class="md:col-span-8 group relative overflow-hidden rounded-3xl soft-shadow bg-surface-container-lowest p-1 border border-outline-variant/10">
          <div class="h-[400px] rounded-3xl overflow-hidden relative">
            <img 
              class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDTcZCuXa9Kg4J0WnWHUuy3sOdaAKNGuxcB0rUFSvy7KwyrZoTmxCMKQtzJ2ZIpdMxoQtqp_0HWj3vUpq2B6Sanoqxhprm8Eq1ouWINTqsVFPv0aHBeUkvQd1kNCREUiPhg8SC6KQA3ztJKWhL4Wn900mMS8y-ebKGiKyaZQP17kRSFNjHTLR7AMEzC4gjW-augFe3FBaH9xhmMGq4ZERRyokbYnVJhHj3sR-EK5cmp5ZcSqqJtCLVN9j1uQ2njrQzAkZFPnchQqtbR" 
              alt="Sattvic meal arrangement"
            />
            <div class="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent"></div>
            <div class="absolute top-6 right-6 z-10">
              <div class="bg-white/90 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 shadow-md">
                <span class="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>nutrition</span>
                <span class="font-label-md text-on-surface text-sm font-semibold">New Recipes</span>
              </div>
            </div>
            <div class="absolute bottom-0 left-0 p-8 w-full md:w-2/3 z-10">
              <h3 class="font-headline-md text-headline-md text-white mb-2 font-bold">Nutritional Harmony</h3>
              <p class="text-white/90 font-body-md mb-6 text-sm">
                Discover Sattvic recipes designed to balance your Doshas and provide optimal nourishment during each trimester.
              </p>
              <button 
                onClick={() => setCookbookOpen(true)}
                class="inline-flex items-center gap-2 bg-white text-primary px-6 py-3 rounded-full font-label-md shadow-lg hover:bg-surface-container-lowest hover:scale-105 transition-all cursor-pointer font-bold"
              >
                Browse Cookbook
                <span class="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Audio Feed */}
      <section class="mt-16">
        <h2 class="font-headline-md text-headline-md text-on-surface mb-8">Weekly Recommendations</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {filteredTracks.map((track) => {
            const isPlayingThis = currentTrack?.id === track.id && isPlaying;
            return (
              <div 
                key={track.id} 
                onClick={() => handlePlayTrack(track)}
                class="flex flex-col gap-3 group cursor-pointer"
              >
                <div class="relative aspect-square rounded-2xl overflow-hidden soft-shadow bg-surface-container">
                  <img 
                    class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    src={track.img} 
                    alt={track.title} 
                  />
                  <div class={`absolute inset-0 flex items-center justify-center bg-black/30 transition-opacity ${isPlayingThis ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
                    <span class="material-symbols-outlined text-white text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                      {isPlayingThis ? "pause_circle" : "play_circle"}
                    </span>
                  </div>
                </div>
                <div>
                  <p class="font-label-md text-label-md text-on-surface group-hover:text-primary transition-colors font-semibold">{track.title}</p>
                  <p class="font-caption text-caption text-outline mt-0.5">{track.time} • {track.trimester}</p>
                </div>
              </div>
            );
          })}
          
          {filteredTracks.length === 0 && (
            <p class="col-span-full text-center text-on-surface-variant py-10 italic">No activities match your filters.</p>
          )}
        </div>
      </section>

      {/* Interactive Bottom Audio Player Dock */}
      {currentTrack && (
        <div class="fixed bottom-0 left-0 w-full bg-white/95 border-t border-outline-variant/30 px-6 py-4 flex flex-col md:flex-row items-center justify-between shadow-[0_-10px_30px_rgba(140,73,99,0.08)] backdrop-blur-md z-[60] animate-in slide-in-from-bottom duration-300">
          <div class="flex items-center gap-4 w-full md:w-auto">
            <img class="w-14 h-14 object-cover rounded-xl shadow-md" src={currentTrack.img} alt={currentTrack.title} />
            <div class="text-left">
              <h4 class="font-label-md text-on-surface font-bold text-sm md:text-base">{currentTrack.title}</h4>
              <p class="text-[11px] text-primary font-semibold">{isPlaying ? "Now Playing" : "Paused"}</p>
            </div>
          </div>

          <div class="flex flex-col items-center gap-2 flex-1 max-w-xl w-full my-4 md:my-0 px-8">
            <div class="flex items-center gap-4">
              <button class="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer">skip_previous</button>
              <button 
                onClick={() => setIsPlaying(!isPlaying)}
                class="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-md"
              >
                <span class="material-symbols-outlined">{isPlaying ? "pause" : "play_arrow"}</span>
              </button>
              <button class="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer">skip_next</button>
            </div>
            
            <div class="flex items-center gap-3 w-full">
              <span class="text-xs text-on-surface-variant font-medium">02:45</span>
              <div class="flex-grow h-1.5 bg-surface-container rounded-full overflow-hidden cursor-pointer relative">
                <div class="absolute top-0 left-0 h-full bg-primary rounded-full transition-all duration-300" style={{ width: `${trackProgress}%` }}></div>
              </div>
              <span class="text-xs text-on-surface-variant font-medium">{currentTrack.time}</span>
            </div>
          </div>

          <div class="flex items-center gap-4 justify-end w-full md:w-auto">
            <span class="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer">volume_up</span>
            <button 
              onClick={() => { setCurrentTrack(null); setIsPlaying(false); }}
              class="material-symbols-outlined text-on-surface-variant hover:text-error cursor-pointer p-1 rounded-full hover:bg-surface-container"
            >
              close
            </button>
          </div>
        </div>
      )}

      {/* Sattvic Cookbook Overlay Dialog */}
      {cookbookOpen && (
        <div class="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div class="bg-white rounded-3xl p-6 md:p-8 max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-outline-variant/30 text-left">
            <div class="flex justify-between items-center mb-6">
              <h3 class="font-headline-md text-headline-md text-primary flex items-center gap-2">
                <span class="material-symbols-outlined text-3xl">restaurant</span>
                Sattvic Cookbook
              </h3>
              <button 
                onClick={() => setCookbookOpen(false)}
                class="material-symbols-outlined text-on-surface-variant hover:bg-surface-container p-2 rounded-full cursor-pointer transition-colors"
              >
                close
              </button>
            </div>

            <p class="font-body-md text-on-surface-variant mb-6">
              Sattvic meals are cooked fresh with organic ingredients to supply vital force (prana) to the mother and fetal cells.
            </p>

            <div class="space-y-6">
              {cookbookRecipes.map((recipe, index) => (
                <div key={index} class="p-5 rounded-2xl bg-surface border border-outline-variant/30 flex flex-col gap-3">
                  <div class="flex justify-between items-center flex-wrap gap-2">
                    <h4 class="font-label-md text-lg text-primary font-bold">{recipe.name}</h4>
                    <span class="bg-secondary-container/30 text-secondary px-3 py-1 rounded-full text-xs font-bold">{recipe.trimester}</span>
                  </div>
                  <p class="text-body-md text-on-surface-variant text-sm font-semibold">
                    <span class="text-on-surface">Benefits: </span> {recipe.benefits}
                  </p>
                  <div class="text-body-md text-on-surface-variant text-sm bg-white p-3 rounded-xl border border-outline-variant/20">
                    <span class="text-on-surface font-bold text-xs uppercase tracking-wider block mb-1">Key Ingredients:</span>
                    {recipe.ingredients}
                  </div>
                </div>
              ))}
            </div>
            
            <button 
              onClick={() => setCookbookOpen(false)}
              class="w-full mt-6 bg-primary text-white py-4 rounded-full font-label-md shadow-md hover:scale-[1.01] active:scale-[0.98] transition-all cursor-pointer font-bold text-center"
            >
              Close Cookbook
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
