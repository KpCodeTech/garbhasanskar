import { useState } from "react";

export default function Experts() {
  const [selectedDate, setSelectedDate] = useState(5);
  const [selectedSlot, setSelectedSlot] = useState("10:30 AM");
  const [selectedExpert, setSelectedExpert] = useState("Dr. Ananya Iyer");
  const [bookings, setBookings] = useState([]);
  const [showBookingSuccess, setShowBookingSuccess] = useState(false);
  const [watchRecording, setWatchRecording] = useState(null);

  const experts = [
    {
      name: "Dr. Ananya Iyer",
      title: "Ayurvedic Practitioner",
      rating: "4.9",
      reviews: "124",
      tags: ["Garbha Sanskar", "Nutrition"],
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXpJmo4lgvSGDahsTmrHK_jOe0ysHm4yLc36a-j9y5tjTfxwMVkX6fTTKVk9zM-qCd4mBDyCwX9w9TEt4s9z_oaPupV_qOtUre63CxqX4Edm79ND6vCR0HZPd3Tg2i9bygPGuBCqDOBqX5DoTGBBso-Ayxe4lWcnFI-v-ABv8_ORLDytwU59vzRbywpJShjgKYAi1e9k-FOOuqYkbmLOBZNzWx-VecZFg8QI9yu1twJANlH29xuqWyGhCkKGb-BBBXdc0PKayi_LO5"
    },
    {
      name: "Rohan Varma",
      title: "Prenatal Yoga Coach",
      rating: "4.8",
      reviews: "89",
      tags: ["Meditation", "Posture"],
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDdIrDjoaxz-l4UAKeZrK2wyE01MIoJ_HoBh3gOCcr5UnrRminN6qwKWw6iXUPzEZMbSL1qj1k0opfMyOg6Q4Bd1c9bNREn_tvMxswV8eflaAMV6i8WjjDcfJyn0eUry7fnxjrBhG3T0vQJrBQpNtZXsCRUImCuC0aI2E_qONAW1_JvKDPb867gHyjSlZutaJOzr3Gm9CRTltju_dAbtaeZfZB3NOm4VzIJEfwGz6GbSJW380YmHQE_Bs8hx31jhTwurx65Q69KXdkk"
    }
  ];

  const pastSessions = [
    { name: "Dr. Priya Sharma", date: "Oct 12, 2025", type: "Lifestyle", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDIBscTJVbS92AhxN5vxxEPzFCn-frM6oHN3OiY9n6HwwOR3nFl5Dy_u199D5O9rR4Z6TtHu1XtqWrZu__NP4NhntThfWR0azvRR-xFkI9x419JQz7Wf0ve2HSLuvL9tPhKz1wzKfLtRnPu2rlWaJcZw2NWQ4SrBwOduF2fHMmUsknA7jdIYBt-hlacKS-SxOhKf98YGJdQtFZLuuPPfpZGcPzFrbDH4e_pio9At4WCqYQhGzep4YgtWstJiFGeaBu6pdZnqgDAsU12" },
    { name: "Meera Kapur", date: "Sep 28, 2025", type: "Wellness", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBTj2YwgGqAe9xS9VRS_Lv1aHe91XmJUGGHsvcH6FsUiT9ELny51quOu9E7NwYMlqu86gmiPihBBb_DUh1uIIg-LEw-TqWM7bzK-q3EQpQTb7YME0sDwgdz90zDzimwy27iCDmu7r10XXeyD82pTxoCEsRLc2vVA0ng5X0LObgaBFrjaT20_UGliIBjpdvM-vHXGvlf4sUNWUkWChSHa9co_n-BfHgQ3-w4tuEL2EcahR3WWEkrKUk09_o3l5j0praNXgP7O2hxLzMQ" }
  ];

  const handleBooking = () => {
    const newBooking = {
      expert: selectedExpert,
      date: `Nov ${selectedDate}, 2026`,
      time: selectedSlot
    };
    setBookings([newBooking, ...bookings]);
    setShowBookingSuccess(true);
    setTimeout(() => {
      setShowBookingSuccess(false);
    }, 5000);
  };

  const handleBookExpert = (expertName) => {
    setSelectedExpert(expertName);
    // Auto scroll to calendar side panel on mobile
    const calendarElement = document.getElementById("booking-schedule");
    if (calendarElement) {
      calendarElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-12 text-left animate-in fade-in duration-500">
      {/* Hero Section */}
      <section class="mb-16">
        <div class="flex flex-col md:flex-row justify-between items-end gap-6">
          <div class="max-w-2xl">
            <span class="text-primary font-label-md tracking-wider uppercase mb-2 block font-semibold">Personalized Guidance</span>
            <h1 class="font-display-lg text-display-lg text-on-surface mb-4">Nurture with Wisdom</h1>
            <p class="text-on-surface-variant font-body-lg max-w-xl">
              Connect with certified experts who blend ancient Garbhasanskar traditions with modern science to support your unique journey.
            </p>
          </div>
          <div>
            <button class="bg-primary-container text-on-primary-container px-6 py-3 rounded-full font-label-md flex items-center gap-2 hover:opacity-90 active:scale-95 shadow-sm font-semibold cursor-pointer">
              <span class="material-symbols-outlined">filter_list</span> Filter Experts
            </button>
          </div>
        </div>
      </section>

      {/* Success Banner */}
      {showBookingSuccess && (
        <div class="mb-8 p-4 bg-secondary-container/30 border border-secondary/20 text-on-secondary-container rounded-2xl flex items-center gap-3 animate-in slide-in-from-top-4 duration-300">
          <span class="material-symbols-outlined text-secondary">check_circle</span>
          <div>
            <span class="font-bold">Appointment Booked!</span> Confirmed consultation with <span class="font-semibold">{selectedExpert}</span> for Nov {selectedDate} at {selectedSlot}.
          </div>
        </div>
      )}

      {/* Main Bento Content */}
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
        {/* Featured Experts & Past Sessions Column */}
        <div class="lg:col-span-8 flex flex-col gap-gutter">
          <div class="flex justify-between items-center">
            <h2 class="font-headline-md text-headline-md text-on-surface">Featured Experts</h2>
            <button class="text-primary font-label-md hover:underline font-bold cursor-pointer">View All</button>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experts.map((expert) => (
              <div 
                key={expert.name} 
                class={`bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/20 shadow-sm hover:shadow-primary/10 transition-all group relative overflow-hidden flex flex-col justify-between ${selectedExpert === expert.name ? 'ring-2 ring-primary/20 bg-primary-container/5' : ''}`}
              >
                <div class="absolute top-0 right-0 w-32 h-32 bg-primary-container/10 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                <div>
                  <div class="flex items-start gap-4 mb-6 relative z-10">
                    <div class="w-20 h-20 rounded-2xl overflow-hidden shadow-md flex-shrink-0">
                      <img class="w-full h-full object-cover" src={expert.img} alt={expert.name} />
                    </div>
                    <div>
                      <h3 class="font-headline-md text-on-surface leading-tight font-bold">{expert.name}</h3>
                      <p class="text-primary font-label-md font-semibold">{expert.title}</p>
                      <div class="flex items-center gap-1 mt-1">
                        <span class="material-symbols-outlined text-tertiary text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                        <span class="text-on-surface-variant font-label-md text-xs font-semibold">{expert.rating} ({expert.reviews} reviews)</span>
                      </div>
                    </div>
                  </div>
                  
                  <div class="flex flex-wrap gap-2 mb-6">
                    {expert.tags.map(tag => (
                      <span key={tag} class="bg-secondary-container/30 text-secondary px-3 py-1 rounded-full text-caption font-bold">{tag}</span>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={() => handleBookExpert(expert.name)}
                  class="w-full bg-primary-container text-on-primary-container py-3 rounded-2xl font-label-md hover:bg-primary hover:text-white transition-all active:scale-95 font-semibold cursor-pointer z-10"
                >
                  Book Consultation
                </button>
              </div>
            ))}
          </div>
          
          {/* Past Sessions Section */}
          <div class="mt-8">
            <h2 class="font-headline-md text-headline-md text-on-surface mb-6">Past Sessions</h2>
            <div class="bg-surface-container-lowest rounded-3xl border border-outline-variant/20 overflow-hidden">
              <div class="overflow-x-auto custom-scrollbar">
                <table class="w-full text-left border-collapse">
                  <thead class="bg-surface-container">
                    <tr>
                      <th class="px-6 py-4 font-label-md text-on-surface-variant text-sm font-semibold">Expert</th>
                      <th class="px-6 py-4 font-label-md text-on-surface-variant text-sm font-semibold">Date</th>
                      <th class="px-6 py-4 font-label-md text-on-surface-variant text-sm font-semibold">Type</th>
                      <th class="px-6 py-4 font-label-md text-on-surface-variant text-sm font-semibold">Recording</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-outline-variant/10">
                    {pastSessions.map((session) => (
                      <tr key={session.name} class="hover:bg-surface-container/30 transition-colors">
                        <td class="px-6 py-4 flex items-center gap-3">
                          <div class="w-8 h-8 rounded-full overflow-hidden bg-surface-variant flex-shrink-0">
                            <img class="w-full h-full object-cover" src={session.img} alt={session.name} />
                          </div>
                          <span class="font-medium text-sm text-on-surface">{session.name}</span>
                        </td>
                        <td class="px-6 py-4 text-on-surface-variant text-xs font-semibold">{session.date}</td>
                        <td class="px-6 py-4">
                          <span class="bg-secondary-container/20 text-secondary px-2 py-1 rounded-md text-xs font-bold">{session.type}</span>
                        </td>
                        <td class="px-6 py-4">
                          <button 
                            onClick={() => setWatchRecording(session)}
                            class="text-primary flex items-center gap-1 hover:opacity-75 font-label-md text-xs font-bold cursor-pointer"
                          >
                            <span class="material-symbols-outlined text-lg">play_circle</span> Watch
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Bookings log */}
          {bookings.length > 0 && (
            <div class="mt-8 bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/20">
              <h3 class="font-headline-md text-headline-md text-primary mb-4 font-bold">Your Booked Appointments</h3>
              <div class="space-y-3">
                {bookings.map((booking, idx) => (
                  <div key={idx} class="p-4 bg-surface rounded-2xl flex justify-between items-center border border-outline-variant/20">
                    <div>
                      <p class="font-bold text-on-surface">{booking.expert}</p>
                      <p class="text-caption text-on-surface-variant font-medium">{booking.date} at {booking.time}</p>
                    </div>
                    <span class="bg-secondary-container/30 text-secondary px-3 py-1 rounded-full text-xs font-bold">Scheduled</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Booking Calendar Column */}
        <aside id="booking-schedule" class="lg:col-span-4 flex flex-col gap-gutter">
          <div class="bg-surface-container-lowest p-6 rounded-3xl border border-outline-variant/20 shadow-sm sticky top-24">
            <h2 class="font-headline-md text-headline-md text-on-surface mb-6 flex items-center gap-2 font-bold">
              <span class="material-symbols-outlined text-primary">calendar_month</span> Schedule
            </h2>
            
            {/* Calendar Widget */}
            <div class="mb-8">
              <div class="flex justify-between items-center mb-4">
                <span class="font-label-md font-semibold text-sm">November 2026</span>
                <div class="flex gap-2">
                  <button class="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer">chevron_left</button>
                  <button class="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer">chevron_right</button>
                </div>
              </div>
              
              <div class="grid grid-cols-7 gap-1 text-center mb-2">
                {["M", "T", "W", "T", "F", "S", "S"].map((day, idx) => (
                  <span key={idx} class="text-caption font-bold text-on-surface-variant text-[11px]">{day}</span>
                ))}
              </div>
              
              <div class="grid grid-cols-7 gap-2">
                {/* Grayed pre-dates */}
                {[28, 29, 30, 31].map(d => (
                  <div key={d} class="h-10 flex items-center justify-center text-on-surface-variant/30 text-xs font-semibold">{d}</div>
                ))}
                
                {/* Active calendar days */}
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(day => {
                  const isSelected = selectedDate === day;
                  return (
                    <button
                      key={day}
                      onClick={() => setSelectedDate(day)}
                      class={`h-10 w-10 flex items-center justify-center rounded-full transition-all text-xs font-semibold cursor-pointer ${
                        isSelected 
                          ? "bg-primary text-white font-bold shadow-md shadow-primary/20" 
                          : "hover:bg-surface-container text-on-surface"
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time slot picker */}
            <div class="mb-8">
              <h3 class="font-label-md text-on-surface-variant mb-4 uppercase text-xs tracking-widest font-bold">Available Slots</h3>
              <div class="grid grid-cols-2 gap-3">
                {["09:00 AM", "10:30 AM", "01:00 PM", "04:30 PM"].map((slot) => {
                  const isSelected = selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      class={`py-2.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                        isSelected 
                          ? "bg-secondary-container/40 border-secondary text-secondary" 
                          : "border-outline-variant/30 text-on-surface-variant hover:bg-primary-container/20 hover:border-primary-container"
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </div>

            <div class="bg-surface-container p-4 rounded-xl mb-6">
              <div class="flex items-start gap-3 text-left">
                <span class="material-symbols-outlined text-secondary text-sm mt-0.5">info</span>
                <p class="text-caption text-on-surface-variant leading-normal text-xs font-medium">
                  Currently booking with <span class="font-bold text-primary">{selectedExpert}</span>. Sessions are 45 minutes long and conducted via secure video link.
                </p>
              </div>
            </div>

            <button 
              onClick={handleBooking}
              class="w-full bg-primary text-white py-4 rounded-full font-label-md shadow-lg shadow-primary/20 hover:opacity-90 transition-all active:scale-95 cursor-pointer font-bold"
            >
              Confirm Appointment
            </button>
          </div>
        </aside>
      </div>

      {/* Recording Player Modal */}
      {watchRecording && (
        <div class="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div class="bg-white rounded-3xl p-6 md:p-8 max-w-xl w-full shadow-2xl border border-outline-variant/30 text-left">
            <div class="flex justify-between items-center mb-6">
              <h3 class="font-headline-md text-headline-md text-primary flex items-center gap-2 font-bold">
                <span class="material-symbols-outlined text-3xl">play_circle</span>
                Session Recording
              </h3>
              <button 
                onClick={() => setWatchRecording(null)}
                class="material-symbols-outlined text-on-surface-variant hover:bg-surface-container p-2 rounded-full cursor-pointer transition-colors"
              >
                close
              </button>
            </div>
            
            <p class="font-label-md text-sm mb-4 text-on-surface-variant">
              Consultation with <span class="font-bold text-on-surface">{watchRecording.name}</span> (Recorded on {watchRecording.date})
            </p>

            {/* Video Player Box Mock */}
            <div class="aspect-video w-full rounded-2xl bg-black flex flex-col items-center justify-center text-white relative overflow-hidden group shadow-inner">
              <img class="absolute inset-0 w-full h-full object-cover opacity-50 blur-[2px]" src={watchRecording.img} alt="recording preview" />
              <div class="z-10 flex flex-col items-center gap-2">
                <button class="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-all text-white cursor-pointer shadow-lg">
                  <span class="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
                </button>
                <span class="text-xs font-semibold text-white/90">Play Back Recorded Session</span>
              </div>
            </div>

            <button 
              onClick={() => setWatchRecording(null)}
              class="w-full mt-6 bg-surface-container text-on-surface py-3.5 rounded-full font-label-md hover:bg-surface-container-high transition-all cursor-pointer font-bold text-center"
            >
              Close Recording
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
