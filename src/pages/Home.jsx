import { Link } from "react-router";

export default function Home() {
  return (
    <div class="animate-in fade-in duration-500">
      {/* Hero Section */}
      <section class="relative min-h-[80vh] flex items-center pt-8 overflow-hidden">
        <div class="max-w-container-max mx-auto px-margin-desktop w-full grid grid-cols-1 md:grid-cols-12 gap-gutter items-center relative z-10">
          <div class="md:col-span-6 space-y-6 text-left">
            <div class="inline-flex items-center gap-2 bg-primary-container/20 text-primary px-4 py-1.5 rounded-full border border-primary-container/30">
              <span class="material-symbols-outlined text-[18px]">auto_awesome</span>
              <span class="font-label-md text-label-md">Ancient Wisdom &amp; AI Wellness</span>
            </div>
            
            <h1 class="font-display-lg text-display-lg text-primary leading-tight">
              Nurture Your Soul,<br />
              <span class="italic text-secondary">Nurture Your Child.</span>
            </h1>
            
            <p class="font-body-lg text-body-lg text-on-surface-variant max-w-md">
              Experience the profound science of Garbhasanskar through personalized AI guidance. Cultivate a serene environment for your baby's holistic growth.
            </p>
            
            <div class="flex flex-wrap gap-4 pt-4">
              <Link 
                to="/join" 
                class="bg-primary text-on-primary px-8 py-4 rounded-full font-label-md text-label-md hover:scale-105 hover:shadow-lg hover:shadow-primary/20 transition-all shadow-md inline-block text-center cursor-pointer"
              >
                Start Your Journey
              </Link>
              <Link
                to="/library"
                class="flex items-center justify-center gap-2 text-primary px-8 py-4 rounded-full font-label-md text-label-md border-2 border-primary/20 hover:bg-primary/5 transition-all cursor-pointer"
              >
                <span class="material-symbols-outlined">play_circle</span>
                How it works
              </Link>
            </div>
          </div>
          
          <div class="md:col-span-6 relative mt-10 md:mt-0">
            <div class="aspect-[4/5] rounded-[3rem] overflow-hidden soft-glow border-8 border-white/50 relative">
              <img 
                class="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCO-yoVf1BMh69Lv1XSPaWzxqx-x8h02k1mWP0wtaGOBpp_eXUJ7UK6iOM0TDqrTSZ9X3g_Bg-N7U5hB5lncZQHC38U8V_GgBHNYiCzjpTc3AFe-HoP-S-l0Fd2jD0ZKGini-sOhFPZsPSyI23xeSJ6W5EXZ6LD5PFqPeCNKsUPOsVTp2X505ROSq0B_B84UVVjMwXGjxAnbV9ktJcg0mWga07nNvroDHfqdsecr0Ax-x1Q85aADfhdq_hRxg_65HyXseU_V8q0GoCO"
                alt="Serene pregnant woman sitting in a meadow meditating at sunset" 
              />
              
              {/* Subtle floating UI element */}
              <div class="absolute bottom-8 right-8 glass bg-white/60 p-4 rounded-2xl shadow-xl border border-white/30 backdrop-blur-md animate-bounce duration-[4000ms]">
                <div class="flex items-center gap-3">
                  <div class="bg-tertiary-container p-2 rounded-full text-white">
                    <span class="material-symbols-outlined">spa</span>
                  </div>
                  <div class="text-left">
                    <p class="font-label-md text-label-md text-on-surface">Daily Calm</p>
                    <p class="text-[11px] text-on-surface-variant font-medium">Completed with 84% Focus</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Saffron Accent circles */}
            <div class="absolute -top-12 -right-12 w-32 h-32 bg-tertiary-container/20 rounded-full blur-3xl -z-10"></div>
            <div class="absolute -bottom-12 -left-12 w-48 h-48 bg-primary-container/20 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>
        
        {/* Decorative organic background shape */}
        <div class="absolute top-0 right-0 -z-10 opacity-5">
          <svg class="w-[600px] h-[600px] fill-primary" viewBox="0 0 500 500">
            <path d="M434,138C479,191,489,282,460,351C431,420,364,467,294,476C224,485,152,456,98,409C44,362,8,296,5,229C2,162,31,93,86,52C141,11,222,-3,303,23C384,49,389,85,434,138Z" />
          </svg>
        </div>
      </section>

      {/* Wavy Divider */}
      <div class="w-full relative -mt-1 bg-surface">
        <svg class="wavy-divider" preserveAspectRatio="none" viewBox="0 0 1440 320">
          <path d="M0,160L80,144C160,128,320,96,480,101.3C640,107,800,149,960,160C1120,171,1280,149,1360,138.7L1440,128L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z" fill="#f4f4f0" />
        </svg>
      </div>

      {/* Philosophy Section */}
      <section class="bg-surface-container-low py-24 organic-bg">
        <div class="max-w-container-max mx-auto px-margin-desktop">
          <div class="text-center mb-16 space-y-4">
            <h2 class="font-headline-lg text-headline-lg text-primary">The Philosophy of Garbhasanskar</h2>
            <div class="w-24 h-1 bg-tertiary-container mx-auto rounded-full"></div>
            <p class="font-body-md text-body-md text-on-surface-variant max-w-2xl mx-auto italic">
              "An ancient science for the modern parent, focusing on the prenatal education and emotional well-being of your child from within."
            </p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-gutter text-left">
            {/* Card 1 */}
            <div class="bg-surface-container-lowest p-8 rounded-3xl soft-glow border border-outline-variant/10 hover:-translate-y-2 transition-all duration-300">
              <div class="w-14 h-14 bg-secondary-container/30 flex items-center justify-center rounded-2xl mb-6">
                <span class="material-symbols-outlined text-secondary text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
              </div>
              <h3 class="font-headline-md text-headline-md text-on-surface mb-4">Emotional Intelligence</h3>
              <p class="font-body-md text-body-md text-on-surface-variant">
                Your baby responds to your emotions. Our practices help stabilize your cortisol levels, fostering a calm temperament in your child.
              </p>
            </div>
            
            {/* Card 2 */}
            <div class="bg-surface-container-lowest p-8 rounded-3xl soft-glow border border-outline-variant/10 hover:-translate-y-2 transition-all duration-300">
              <div class="w-14 h-14 bg-primary-container/30 flex items-center justify-center rounded-2xl mb-6">
                <span class="material-symbols-outlined text-primary text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>auto_stories</span>
              </div>
              <h3 class="font-headline-md text-headline-md text-on-surface mb-4">Cognitive Foundation</h3>
              <p class="font-body-md text-body-md text-on-surface-variant">
                Stimulate early neural pathways through curated auditory and sensory activities designed for various stages of development.
              </p>
            </div>
            
            {/* Card 3 */}
            <div class="bg-surface-container-lowest p-8 rounded-3xl soft-glow border border-outline-variant/10 hover:-translate-y-2 transition-all duration-300">
              <div class="w-14 h-14 bg-tertiary-container/30 flex items-center justify-center rounded-2xl mb-6">
                <span class="material-symbols-outlined text-tertiary text-[32px]" style={{ fontVariationSettings: "'FILL' 1" }}>favorite</span>
              </div>
              <h3 class="font-headline-md text-headline-md text-on-surface mb-4">Soul Connection</h3>
              <p class="font-body-md text-body-md text-on-surface-variant">
                Strengthen the unique bond between mother and child through guided visualization and intentional communication techniques.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Bento Grid */}
      <section class="py-24 bg-surface">
        <div class="max-w-container-max mx-auto px-margin-desktop">
          <h2 class="font-headline-lg text-headline-lg text-primary text-center mb-16">Your Sanctuary of Support</h2>
          
          <div class="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-gutter h-auto md:h-[700px] text-left">
            {/* Featured: Daily Meditations */}
            <div class="md:col-span-2 md:row-span-2 relative group rounded-3xl overflow-hidden soft-glow">
              <div 
                class="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuADBvG4wmGv4nNg92fjEaocYpjRU8XcdAoYqlkHOymPiNiMp96rovigA6FqaWZsph9bLiIOsUClNDi_7Qt_1W-fca6Argm7o9HdRkzJo0-TtZB8mER_QnGmVzUOITbhKjSEfKvRH-6jQqRqgHBq4NyZm738B6DVmLdJNlVlXEaOs7gz3l7Smhg2AToMkKvo8xyACAEUg_JN8cpjnTLx8683A4CI_EOJ1Rr9mdXIS6IpuxRyf6JsVz6Ces4nwm8gmMVs2jmhWCE3kDy5')" }}
              ></div>
              <div class="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent"></div>
              <div class="absolute bottom-0 left-0 p-8 text-white z-10">
                <span class="bg-tertiary-container text-white px-3 py-1 rounded-full font-label-md text-[12px] mb-4 inline-block font-semibold">MOST LOVED</span>
                <h3 class="font-headline-lg text-headline-lg mb-2">Daily Meditations</h3>
                <p class="font-body-md text-body-md opacity-90">
                  Personalized sessions based on your trimester and current mood metrics.
                </p>
                <Link to="/library" class="mt-4 flex items-center gap-2 font-label-md text-label-md underline underline-offset-4 hover:text-tertiary-container transition-colors">
                  Explore Sessions <span class="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
              </div>
            </div>
            
            {/* Soothing Music */}
            <Link to="/library" class="md:col-span-2 md:row-span-1 bg-secondary-container/10 border border-secondary/10 rounded-3xl p-8 flex flex-col md:flex-row gap-6 hover:bg-secondary-container/20 transition-all cursor-pointer">
              <div class="flex-1 space-y-4">
                <div class="w-10 h-10 bg-secondary rounded-full flex items-center justify-center text-white">
                  <span class="material-symbols-outlined">music_note</span>
                </div>
                <h3 class="font-headline-md text-headline-md text-secondary">Soothing Music</h3>
                <p class="font-body-md text-body-md text-on-secondary-container">
                  Vedic chants and soft acoustic melodies scientifically tuned to fetal heart rates.
                </p>
              </div>
              <div class="w-full md:w-48 h-full rounded-2xl overflow-hidden">
                <img 
                  class="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfANeKV9ocljQdbNN0b8fWU28oGtJwhUKQMnvF44sl-7lRzn-VIwFzrbKTrqIkaEfX2zThjhUJay6jz4PMoHXWw_DqilRF_ckGLtdBhJfW4XtCUPnBKBGLFHizymhRhcSvuTej5g_zKbntNitRPShpsWy_zP8MSc80wKjRn9SSBf1UUf3mQWIm7fAZc9l6LzZLdTL0NLYTn3txJpTPkvB1r3mYSyGWAKszvUunTzCpHY9nDWAJXFvceQT-mdJ1TKHDuTWmJ6sZejSu"
                  alt="Sound bowl and speakers"
                />
              </div>
            </Link>
            
            {/* Expert Guidance */}
            <Link to="/experts" class="md:col-span-1 md:row-span-1 bg-surface-container-high rounded-3xl p-6 flex flex-col justify-between group cursor-pointer overflow-hidden transition-all hover:bg-surface-container-highest">
              <div>
                <span class="material-symbols-outlined text-primary text-[40px]">medical_services</span>
                <h3 class="font-headline-md text-headline-md mt-4">Expert Guidance</h3>
              </div>
              <p class="text-on-surface-variant font-label-md text-sm mt-4">
                Direct access to certified Garbhasanskar practitioners.
              </p>
              <div class="flex -space-x-3 mt-4 overflow-visible">
                <img class="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB16UwiZWIkXf9PsCz1dQ8j00pcMvV3lY0E0zq2ls_8kq_WvyY6s8Vo1OQ9gkgvL66NYJ5kJJxJNytceaanK48qyTjHzl4sTbi70Nso9-JHDvPhLgtmyzDd7nd7SG6nBXp2B0hxvCGKtC3F-I-oCGRdRlOYSL6yFpr5pMKiWuqaUqkCFXW6a-5FNkkXRAeEk2MjRI8bApr40HYIL-5-sN3U89Z9Lx8RqpCgOT2-MKEpeIL9lTd4r09o3Dz2u2rqdTGXhfIqu786MeA_" alt="Doctor Ananya" />
                <img class="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuClb6dPNorjbZj9ME4fFGl5UlxIVO_7zIzQ4zdgex3EkvrZksqOiHQgAtlOXm5AnMXTffnn7C3hegEYdE2mig-G2xe8viZB1rRhUu42PcbD5u8PYLklRYH5uPGQyExFz6HGc4V4P9oNbhASqd8DbZm0F0raVh8g-5owAMcAayXfVdkV8_JoAmDRC6_J5KA69ugMWbsMUfTwhue5-L4muxFox7EWSCbWh9lefNuk2AGGHV3i1sadz200P7mDgNXig88ClMaH6Cy_XeWn" alt="Doctor Priya" />
                <div class="w-10 h-10 rounded-full border-2 border-white bg-primary-container flex items-center justify-center text-on-primary-container font-label-md text-[12px] font-bold">+12</div>
              </div>
            </Link>
            
            {/* Community */}
            <Link to="/join" class="md:col-span-1 md:row-span-1 bg-primary-container/20 rounded-3xl p-6 flex flex-col justify-between hover:scale-[1.02] transition-transform cursor-pointer">
              <span class="material-symbols-outlined text-primary text-[40px]">forum</span>
              <h3 class="font-headline-md text-headline-md">The Circle</h3>
              <p class="text-on-surface-variant font-label-md text-sm">
                Join thousands of mothers sharing their sanctuary journey.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section class="py-24">
        <div class="max-w-container-max mx-auto px-margin-desktop">
          <div class="bg-primary rounded-[3rem] p-12 md:p-24 text-center text-on-primary relative overflow-hidden shadow-2xl shadow-primary/30">
            {/* Background decoration */}
            <div class="absolute inset-0 opacity-10 pointer-events-none">
              <svg class="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                <circle cx="0" cy="0" fill="white" r="50" />
                <circle cx="100" cy="100" fill="white" r="40" />
              </svg>
            </div>
            
            <div class="relative z-10 space-y-8 max-w-3xl mx-auto">
              <h2 class="font-display-lg text-[40px] md:text-display-lg leading-tight text-white">
                Ready to begin your journey of mindful motherhood?
              </h2>
              <p class="font-body-lg text-body-lg opacity-90 text-white/90">
                Start your 14-day free trial today and experience the difference of AI-enhanced nurturing.
              </p>
              <div class="flex flex-col md:flex-row justify-center items-center gap-6 pt-4">
                <Link 
                  to="/join" 
                  class="bg-white text-primary px-10 py-5 rounded-full font-headline-md text-headline-md hover:bg-surface hover:scale-105 transition-all soft-glow inline-block cursor-pointer font-bold"
                >
                  Start Your Journey
                </Link>
                <p class="font-label-md text-label-md text-white/80">No credit card required</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
