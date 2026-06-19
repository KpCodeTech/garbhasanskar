import { useState } from "react";

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState("monthly"); // 'monthly' or 'yearly'
  const [activeFaq, setActiveFaq] = useState(null);

  const plans = [
    {
      name: "Free",
      desc: "The Essentials",
      priceMonthly: 0,
      priceYearly: 0,
      periodMonthly: "/forever",
      periodYearly: "/forever",
      features: [
        { text: "Daily Vedic Wisdom", included: true },
        { text: "Basic Mood Tracker", included: true },
        { text: "Expert Access", included: false }
      ],
      btnText: "Choose Free"
    },
    {
      name: "1 Month",
      desc: "Trial Period",
      priceMonthly: 29,
      priceYearly: 23,
      periodMonthly: "/mo",
      periodYearly: "/mo",
      features: [
        { text: "Everything in Free", included: true },
        { text: "Guided Meditations", included: true },
        { text: "Community Support", included: true }
      ],
      btnText: "Start Trial"
    },
    {
      name: "3 Month",
      desc: "Trimester Focused",
      priceMonthly: 75,
      priceYearly: 60,
      periodMonthly: "",
      periodYearly: "",
      subMonthly: "$25/month",
      subYearly: "$20/month",
      features: [
        { text: "Everything in 1 Month", included: true },
        { text: "Personalized Diet Plans", included: true },
        { text: "Monthly Expert Q&A", included: true }
      ],
      btnText: "Select Plan"
    },
    {
      name: "Full Journey",
      desc: "9 Month Comprehensive Care",
      priceMonthly: 180,
      priceYearly: 144,
      periodMonthly: "",
      periodYearly: "",
      subMonthly: "$20/month • Save $81 total",
      subYearly: "$16/month • Save $162 total",
      recommended: true,
      features: [
        { text: "Unlimited Expert Access", included: true, bold: true },
        { text: "Priority 24/7 AI Chat", included: true, bold: true },
        { text: "Weekly Wellness Kits", included: true },
        { text: "Legacy Birth Journal", included: true },
        { text: "Community Masterclasses", included: true }
      ],
      btnText: "Enroll in Journey"
    },
    {
      name: "6 Month",
      desc: "The Harmony Plan",
      priceMonthly: 132,
      priceYearly: 105,
      periodMonthly: "",
      periodYearly: "",
      subMonthly: "$22/month",
      subYearly: "$17.50/month",
      features: [
        { text: "Everything in 3 Month", included: true },
        { text: "Bi-Weekly Expert Calls", included: true },
        { text: "Pregnancy Progress Kit", included: true }
      ],
      btnText: "Select Plan"
    }
  ];

  const faqs = [
    {
      q: "Can I upgrade my plan mid-journey?",
      a: "Absolutely. You can upgrade from a 1 month to the Full Journey plan at any time. We will prorate your remaining balance towards the new plan."
    },
    {
      q: "What makes the \"Full Journey\" plan special?",
      a: "The Full Journey plan covers all three trimesters with tailored content for each phase. It includes exclusive 1-on-1 expert sessions and our physical \"Wisdom Kit\" delivered to your home."
    },
    {
      q: "Is there a refund policy?",
      a: "We offer a 14-day no-questions-asked refund policy for all our subscription plans if you feel the sanctuary isn't the right fit for you."
    },
    {
      q: "How secure is my health data?",
      a: "Your privacy is our priority. We use hospital-grade encryption (AES-256) and we never sell your data to third parties. Your journey remains your own."
    }
  ];

  const toggleFaq = (idx) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  return (
    <main class="pt-12 pb-20 text-left animate-in fade-in duration-500">
      {/* Hero Section */}
      <section class="relative px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center py-16 overflow-hidden">
        <div class="absolute -z-10 top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl aspect-square bg-primary-container/20 blur-[100px] rounded-full"></div>
        <h1 class="font-display-lg text-display-lg text-on-surface mb-6 max-w-3xl mx-auto leading-tight">
          Investment in a <span class="text-primary">Conscious Future</span>
        </h1>
        <p class="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-12">
          Join a sanctuary designed for expectant mothers, blending ancient Garbhasanskar wisdom with personalized AI guidance for your unique journey.
        </p>
        
        {/* Toggle (Monthly/Yearly) */}
        <div class="flex items-center justify-center gap-4 mb-16">
          <span class={`font-label-md text-label-md transition-colors ${billingCycle === "monthly" ? "text-on-surface font-semibold" : "text-on-surface-variant"}`}>Monthly Billing</span>
          <button 
            onClick={() => setBillingCycle(billingCycle === "monthly" ? "yearly" : "monthly")}
            class="w-14 h-7 bg-primary-container/40 rounded-full relative p-1 transition-all cursor-pointer"
          >
            <div class={`w-5 h-5 bg-primary rounded-full transition-transform ${billingCycle === "yearly" ? "translate-x-7" : "translate-x-0"}`}></div>
          </button>
          <span class={`font-label-md text-label-md transition-colors ${billingCycle === "yearly" ? "text-on-surface font-semibold" : "text-on-surface-variant"}`}>Full Journey Savings</span>
          <span class="bg-secondary-container text-on-secondary-container px-2.5 py-0.5 rounded-full font-caption text-[11px] font-bold">SAVE 20%</span>
        </div>
      </section>

      {/* Pricing Grid */}
      <section class="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-32">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 items-end">
          {plans.map((plan) => {
            const isRecommended = plan.recommended;
            const price = billingCycle === "monthly" ? plan.priceMonthly : plan.priceYearly;
            const sub = billingCycle === "monthly" ? plan.subMonthly : plan.subYearly;
            const period = billingCycle === "monthly" ? plan.periodMonthly : plan.periodYearly;

            return (
              <div 
                key={plan.name}
                class={`relative p-8 rounded-3xl flex flex-col justify-between transition-all ${
                  isRecommended 
                    ? "bg-white p-8 rounded-3xl highlight-shadow border-2 border-primary h-[105%] scale-105 z-10 -translate-y-4 ring-8 ring-primary/5" 
                    : "bg-surface-container-lowest border border-outline-variant/30 card-shadow h-full hover:border-primary/20"
                }`}
              >
                {isRecommended && (
                  <div class="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-on-primary px-4 py-1 rounded-full font-label-md text-[11px] whitespace-nowrap shadow-lg font-bold">
                    RECOMMENDED JOURNEY
                  </div>
                )}
                
                <div class={isRecommended ? "pt-4" : ""}>
                  <div class="mb-6">
                    <h3 class={`font-headline-md text-headline-md mb-2 font-bold ${isRecommended ? "text-primary" : "text-on-surface"}`}>{plan.name}</h3>
                    <p class="font-caption text-caption text-on-surface-variant font-medium">{plan.desc}</p>
                  </div>
                  
                  <div class="mb-8">
                    <span class={`font-display-lg font-extrabold ${isRecommended ? "text-primary text-[48px]" : "text-on-surface text-[40px]"}`}>${price}</span>
                    <span class="text-on-surface-variant text-sm">{period}</span>
                    {sub && <div class="font-caption text-caption text-secondary font-bold mt-1">{sub}</div>}
                  </div>
                  
                  <ul class="space-y-4 mb-10">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} class="flex items-start gap-3 text-left">
                        {feature.included ? (
                          isRecommended ? (
                            <div class="bg-primary-container rounded-full p-0.5 text-on-primary-container flex-shrink-0">
                              <span class="material-symbols-outlined text-[16px] font-bold">done</span>
                            </div>
                          ) : (
                            <span class="material-symbols-outlined text-primary text-[20px] flex-shrink-0">check_circle</span>
                          )
                        ) : (
                          <span class="material-symbols-outlined text-outline/40 text-[20px] flex-shrink-0">cancel</span>
                        )}
                        <span class={`font-body-md text-sm leading-tight ${
                          feature.included 
                            ? feature.bold ? "text-on-surface font-semibold" : "text-on-surface-variant"
                            : "text-outline/65 line-through"
                        }`}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <button class={`w-full py-3.5 rounded-full font-label-md text-sm font-bold transition-all cursor-pointer ${
                  isRecommended 
                    ? "bg-primary text-on-primary shadow-lg shadow-primary/30 hover:scale-[0.98]" 
                    : "border border-primary text-primary hover:bg-primary/5 active:scale-95"
                }`}>
                  {plan.btnText}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Feature Comparison */}
      <section class="bg-surface-container-low/50 py-24 mb-32 relative overflow-hidden">
        <div class="absolute top-0 left-0 w-full h-32 bg-surface wavy-divider rotate-180"></div>
        <div class="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div class="text-center mb-16">
            <h2 class="font-headline-lg text-headline-lg text-on-surface mb-4">Purely Holistic, Tech-Infused</h2>
            <p class="font-body-md text-body-md text-on-surface-variant font-medium">Compare how our features nurture your pregnancy journey.</p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
            <div class="bg-white p-6 rounded-2xl card-shadow border border-secondary-container/30">
              <div class="w-12 h-12 bg-secondary-container/20 rounded-xl flex items-center justify-center text-secondary mb-4">
                <span class="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span>
              </div>
              <h4 class="font-label-md text-label-md font-bold mb-2 text-on-surface">Daily Vedic Wisdom</h4>
              <p class="font-caption text-caption text-on-surface-variant">Curated slokas and mantras personalized for your baby's development stage.</p>
            </div>
            
            <div class="bg-white p-6 rounded-2xl card-shadow border border-primary-container/30">
              <div class="w-12 h-12 bg-primary-container/20 rounded-xl flex items-center justify-center text-primary mb-4">
                <span class="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
              </div>
              <h4 class="font-label-md text-label-md font-bold mb-2 text-on-surface">Guided Meditations</h4>
              <p class="font-caption text-caption text-on-surface-variant">Audio journeys designed to reduce stress and foster a deep connection.</p>
            </div>
            
            <div class="bg-white p-6 rounded-2xl card-shadow border border-tertiary-container/30">
              <div class="w-12 h-12 bg-tertiary-container/20 rounded-xl flex items-center justify-center text-tertiary mb-4">
                <span class="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>medical_services</span>
              </div>
              <h4 class="font-label-md text-label-md font-bold mb-2 text-on-surface">Expert Access</h4>
              <p class="font-caption text-caption text-on-surface-variant">Direct line to Ayurvedic doctors, yoga instructors, and nutritionists.</p>
            </div>
            
            <div class="bg-white p-6 rounded-2xl card-shadow border border-outline-variant/30">
              <div class="w-12 h-12 bg-surface-variant/30 rounded-xl flex items-center justify-center text-on-surface-variant mb-4">
                <span class="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>groups</span>
              </div>
              <h4 class="font-label-md text-label-md font-bold mb-2 text-on-surface">Community Support</h4>
              <p class="font-caption text-caption text-on-surface-variant">Join sisterhood circles of mothers going through the same trimester.</p>
            </div>
          </div>
        </div>
        <div class="absolute bottom-0 left-0 w-full h-32 bg-surface wavy-divider"></div>
      </section>

      {/* FAQ Section */}
      <section class="px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto py-20">
        <h2 class="font-headline-lg text-headline-lg text-on-surface text-center mb-12">Common Questions</h2>
        
        <div class="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <div 
                key={idx} 
                class="group border border-outline-variant/30 rounded-2xl overflow-hidden bg-white transition-all hover:border-primary/30 shadow-sm"
              >
                <button 
                  onClick={() => toggleFaq(idx)}
                  class="w-full flex items-center justify-between p-6 text-left cursor-pointer"
                >
                  <span class="font-label-md text-label-md font-bold text-on-surface">{faq.q}</span>
                  <span class={`material-symbols-outlined transition-transform duration-300 ${isOpen ? "rotate-180 text-primary" : "text-on-surface-variant"}`}>
                    expand_more
                  </span>
                </button>
                
                {isOpen && (
                  <div class="px-6 pb-6 text-on-surface-variant font-body-md text-body-md animate-in fade-in duration-300">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
