import { useState, useEffect } from "react";
import { useNavigate } from "react-router";

export default function Join({ onLogin }) {
  const navigate = useNavigate();
  const [authMode, setAuthMode] = useState("login"); // 'login' or 'signup'
  const [isLoading, setIsLoading] = useState(false);
  const [showEmailFallback, setShowEmailFallback] = useState(false);

  // Login Inputs
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  
  // Signup Inputs
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPass, setSignupPass] = useState("");

  // Google Mock Popup states
  const [showMockPopup, setShowMockPopup] = useState(false);
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customName, setCustomName] = useState("");
  const [customEmail, setCustomEmail] = useState("");

  // Preset Mock Accounts for the Google simulation
  const mockAccounts = [
    {
      name: "Ananya Sharma",
      email: "ananya.sharma@gmail.com",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBrMta7Dw9h4JeX1hY6bOELUzJXOsT8NSeCOEHkPp855Fw_CoA7qdFSjUpd-nancjuOL9Fwpt2_RuuQIogJD1RHzdRnDAFQn5MYSRVHZ7mjdPjJOB5-hmsoasKfYBPiRzc8ZIMAHkwxsE0IK10Qc8zBHkqcgpw8hldP2_ikLw7oaDHZBynVmTkiEtpNbgLx2TEGw5tXiO4xnU_-Vv4cfPx6H0TDmYB28IzmI5aypXztAlq6rpYYhq2z3op94nb0PatNGMAA2YO5QukT"
    },
    {
      name: "Dr. Meera Sharma",
      email: "dr.meera.sharma@gmail.com",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDccbQfgSPapRF7Tsi8QhU07ZpQTCjIg5O7TbPmdcsQBp_tNIMlxb2siXfBwQyT4ousw8HMjwlS0dJYJnOWoJ_ih9oX9yjWoksPlqV5zeaXzbe-Rm8SztUNN-ZDoSmePWynSzQEjY3ySaDJ6CTNadfT55nUiuWLO-G7D4WzzPx_HigDCFzEOOrCZiY9dpaDi31tYiHU6QwpAbCRapXajafH2X0nPEIi6UpqCbGDZU-z83SZp8bqFxurJ8XF0jpJ7Qty1sGm9DLO_hjs"
    },
    {
      name: "Sarah Connor",
      email: "sarah.connor@gmail.com",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150"
    }
  ];

  // Helper: Decode Google JWT Token (Pure JS base64 decode)
  const decodeJwt = (token) => {
    try {
      const base64Url = token.split(".")[1];
      const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
      const jsonPayload = decodeURIComponent(
        window.atob(base64)
          .split("")
          .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
          .join("")
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error("Failed to decode Google JWT token:", error);
      return null;
    }
  };

  // Google Identity Services Integration
  useEffect(() => {
    const clientID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    if (!clientID) return;

    // Load GIS SDK if not already loaded
    const scriptId = "google-gis-sdk";
    const existingScript = document.getElementById(scriptId);

    const initGis = () => {
      if (window.google) {
        window.google.accounts.id.initialize({
          client_id: clientID,
          callback: handleGoogleCredentialResponse,
        });

        const targetDiv = document.getElementById("google-gis-btn");
        if (targetDiv) {
          window.google.accounts.id.renderButton(targetDiv, {
            theme: "outline",
            size: "large",
            width: "360",
            text: authMode === "login" ? "signin_with" : "signup_with",
            shape: "circle",
          });
        }
      }
    };

    if (!existingScript) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://accounts.google.com/gsi/client";
      script.async = true;
      script.defer = true;
      script.onload = initGis;
      document.body.appendChild(script);
    } else {
      initGis();
    }
  }, [authMode, showEmailFallback]); // Re-run when layout pivots

  // Google Auth SDK Callback
  const handleGoogleCredentialResponse = (response) => {
    setIsLoading(true);
    const decoded = decodeJwt(response.credential);
    if (decoded) {
      setTimeout(() => {
        const userPayload = {
          name: decoded.name,
          email: decoded.email,
          avatar: decoded.picture
        };
        onLogin(userPayload);
        setIsLoading(false);
        navigate("/dashboard");
      }, 800);
    } else {
      setIsLoading(false);
    }
  };

  // Trigger Google Sign-In Action (Fallback or Mock flow)
  const handleGoogleClick = () => {
    const clientID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
    if (clientID) {
      // Real Google Identity Services will render inside #google-gis-btn, 
      // but in case they click our custom styled button fallback, we prompt them.
      if (window.google) {
        window.google.accounts.id.prompt();
      }
    } else {
      // Open the custom high-fidelity Google accounts popup mock
      setShowMockPopup(true);
      setShowCustomInput(false);
    }
  };

  // Handle Mock Account Choice
  const handleMockAccountSelect = (account) => {
    setIsLoading(true);
    setShowMockPopup(false);
    
    // Simulate network delay
    setTimeout(() => {
      onLogin({
        name: account.name,
        email: account.email,
        avatar: account.avatar
      });
      setIsLoading(false);
      navigate("/dashboard");
    }, 1200);
  };

  // Handle Custom Input Mock Account
  const handleCustomMockSubmit = (e) => {
    e.preventDefault();
    if (!customName || !customEmail) return;

    setIsLoading(true);
    setShowMockPopup(false);

    setTimeout(() => {
      onLogin({
        name: customName,
        email: customEmail,
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBrMta7Dw9h4JeX1hY6bOELUzJXOsT8NSeCOEHkPp855Fw_CoA7qdFSjUpd-nancjuOL9Fwpt2_RuuQIogJD1RHzdRnDAFQn5MYSRVHZ7mjdPjJOB5-hmsoasKfYBPiRzc8ZIMAHkwxsE0IK10Qc8zBHkqcgpw8hldP2_ikLw7oaDHZBynVmTkiEtpNbgLx2TEGw5tXiO4xnU_-Vv4cfPx6H0TDmYB28IzmI5aypXztAlq6rpYYhq2z3op94nb0PatNGMAA2YO5QukT" // default Google blue avatar
      });
      setIsLoading(false);
      navigate("/dashboard");
    }, 1200);
  };

  // Traditional Email Form Handlers
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      const fakeUser = {
        name: loginEmail.split("@")[0] || "Ananya",
        email: loginEmail || "ananya@example.com",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBrMta7Dw9h4JeX1hY6bOELUzJXOsT8NSeCOEHkPp855Fw_CoA7qdFSjUpd-nancjuOL9Fwpt2_RuuQIogJD1RHzdRnDAFQn5MYSRVHZ7mjdPjJOB5-hmsoasKfYBPiRzc8ZIMAHkwxsE0IK10Qc8zBHkqcgpw8hldP2_ikLw7oaDHZBynVmTkiEtpNbgLx2TEGw5tXiO4xnU_-Vv4cfPx6H0TDmYB28IzmI5aypXztAlq6rpYYhq2z3op94nb0PatNGMAA2YO5QukT"
      };
      onLogin(fakeUser);
      setIsLoading(false);
      navigate("/dashboard");
    }, 800);
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      const fakeUser = {
        name: signupName || "Sarah",
        email: signupEmail || "sarah@example.com",
        avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBrMta7Dw9h4JeX1hY6bOELUzJXOsT8NSeCOEHkPp855Fw_CoA7qdFSjUpd-nancjuOL9Fwpt2_RuuQIogJD1RHzdRnDAFQn5MYSRVHZ7mjdPjJOB5-hmsoasKfYBPiRzc8ZIMAHkwxsE0IK10Qc8zBHkqcgpw8hldP2_ikLw7oaDHZBynVmTkiEtpNbgLx2TEGw5tXiO4xnU_-Vv4cfPx6H0TDmYB28IzmI5aypXztAlq6rpYYhq2z3op94nb0PatNGMAA2YO5QukT"
      };
      onLogin(fakeUser);
      setIsLoading(false);
      navigate("/dashboard");
    }, 800);
  };

  return (
    <div class="min-h-[85vh] flex flex-col justify-center relative overflow-hidden animate-in fade-in duration-500">
      {/* Background Decoration */}
      <div class="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div class="floating-orb w-[500px] h-[500px] bg-primary-container/20 -top-48 -left-48 rounded-full blur-[80px] animate-pulse"></div>
        <div class="floating-orb w-[400px] h-[400px] bg-secondary-container/20 -bottom-32 -right-32 rounded-full blur-[80px] animate-pulse duration-[6000ms]"></div>
      </div>

      {/* Main Content Canvas */}
      <main class="flex-grow flex items-center justify-center px-margin-mobile md:px-margin-desktop py-12 relative z-10">
        <div class="w-full max-w-md">
          {/* Branding */}
          <div class="text-center mb-10">
            <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white shadow-sm border border-outline-variant/30 mb-6">
              <span class="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span>
            </div>
            <h1 class="font-headline-lg text-headline-lg text-on-surface mb-2 font-bold">Welcome to GarbhAI</h1>
            <p class="font-body-md text-on-surface-variant max-w-xs mx-auto">Embrace your journey with ancient wisdom and modern care.</p>
          </div>

          {/* Toggle Switch between Sign In / Sign Up */}
          <div class="flex justify-center mb-8">
            <div class="toggle-switch w-[250px] state-login" id="auth-toggle">
              <div class="toggle-slider" style={{ transform: authMode === "signup" ? "translateX(116px)" : "translateX(0)" }}></div>
              <button 
                onClick={() => setAuthMode("login")}
                class={`relative z-10 w-1/2 py-2 text-label-md transition-colors cursor-pointer font-bold ${authMode === "login" ? "text-primary" : "text-on-surface-variant"}`}
              >
                Login
              </button>
              <button 
                onClick={() => setAuthMode("signup")}
                class={`relative z-10 w-1/2 py-2 text-label-md transition-colors cursor-pointer font-bold ${authMode === "signup" ? "text-primary" : "text-on-surface-variant"}`}
              >
                Sign Up
              </button>
            </div>
          </div>

          {/* Card Container */}
          <div class="bg-white rounded-3xl border border-outline-variant/20 shadow-[0_10px_30px_rgba(140,73,99,0.05)] p-8 md:p-10 relative overflow-hidden min-h-[320px] flex flex-col justify-between">
            {isLoading ? (
              /* Loading Spinner Card view */
              <div class="flex-grow flex flex-col items-center justify-center py-12 space-y-4">
                <div class="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                <p class="font-label-md text-on-surface-variant font-semibold">Authenticating securely...</p>
              </div>
            ) : (
              /* Primary Google-centric View */
              <div class="flex flex-col justify-between flex-grow">
                <div>
                  <h2 class="text-xl font-bold text-on-surface text-center mb-2">
                    {authMode === "login" ? "Sign In to Your Account" : "Create Your Account"}
                  </h2>
                  <p class="text-body-md text-on-surface-variant text-sm text-center mb-6">
                    Connect seamlessly with Google to access your dashboard.
                  </p>
                  
                  {/* Google Authenticator Action Container */}
                  <div class="flex justify-center mb-6">
                    {import.meta.env.VITE_GOOGLE_CLIENT_ID ? (
                      /* If client ID is present, let Google render standard button */
                      <div id="google-gis-btn" class="w-full flex justify-center"></div>
                    ) : (
                      /* Custom Styled Google button that opens mock pop-up */
                      <button 
                        type="button"
                        onClick={handleGoogleClick}
                        class="w-full py-3.5 bg-white border border-outline-variant/80 text-on-surface hover:bg-surface-container-low active:scale-[0.99] rounded-full font-label-md shadow-sm hover:shadow transition-all flex items-center justify-center gap-3 cursor-pointer font-bold"
                      >
                        <img 
                          alt="Google Logo" 
                          class="w-5 h-5" 
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeNQmWufErth6rzw5ntRYY8INlY6oe3dcxtPbp69yPJXAH3V_AHJULlnN_6flc1vehICZwTYUEgbb5DFyV-bGng3EhUQZrQhiQ7GmIlCOM92mlgtcGjovcbIVkWmrNyh42ozh-Rn3qgNmqu7_mVBqsX6SfRQuq9vpfLMmyfoJg36xTb0uyCBq_gJFL9imoqKa-7xaLnSHfC1A3Z4tIoaE5NejsKP8JLXy19woK5VvoQDugCMXlpSAA1nrS8uDEUO3z63eIc6TeU0Ek" 
                        />
                        <span>{authMode === "login" ? "Continue with Google" : "Sign up with Google"}</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Collapsible Secondary Email Fallback */}
                <div class="border-t border-outline-variant/30 pt-4 mt-2">
                  <button 
                    type="button"
                    onClick={() => setShowEmailFallback(!showEmailFallback)}
                    class="w-full flex items-center justify-center gap-2 py-2 text-caption text-on-surface-variant hover:text-primary transition-all font-bold cursor-pointer text-sm"
                  >
                    <span>Or continue with Email</span>
                    <span class={`material-symbols-outlined text-md transition-transform duration-300 ${showEmailFallback ? 'rotate-180' : ''}`}>
                      keyboard_arrow_down
                    </span>
                  </button>

                  {showEmailFallback && (
                    <div class="mt-4 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                      {authMode === "login" ? (
                        /* Legacy Login Email Form */
                        <form onSubmit={handleLoginSubmit} class="space-y-4 text-left">
                          <div class="space-y-1.5">
                            <label class="text-label-md text-on-surface-variant font-bold text-xs" for="login-email">Email Address</label>
                            <div class="relative">
                              <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-lg">mail</span>
                              <input 
                                required
                                value={loginEmail}
                                onChange={(e) => setLoginEmail(e.target.value)}
                                class="w-full pl-11 pr-4 py-3 bg-surface border border-outline-variant rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-body-md text-on-surface text-sm" 
                                id="login-email" 
                                placeholder="name@example.com" 
                                type="email"
                              />
                            </div>
                          </div>
                          
                          <div class="space-y-1.5">
                            <div class="flex justify-between items-center">
                              <label class="text-label-md text-on-surface-variant font-bold text-xs" for="login-password">Password</label>
                              <a class="text-caption text-primary hover:underline transition-all font-semibold text-xs" href="#">Forgot?</a>
                            </div>
                            <div class="relative">
                              <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-lg">lock</span>
                              <input 
                                required
                                value={loginPass}
                                onChange={(e) => setLoginPass(e.target.value)}
                                class="w-full pl-11 pr-4 py-3 bg-surface border border-outline-variant rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-body-md text-on-surface text-sm" 
                                id="login-password" 
                                placeholder="••••••••" 
                                type="password"
                              />
                            </div>
                          </div>
                          
                          <button 
                            type="submit" 
                            class="w-full py-3 bg-primary text-white rounded-full font-label-md shadow shadow-primary/25 hover:shadow-md transition-all cursor-pointer font-bold text-center text-sm"
                          >
                            Sign In
                          </button>
                        </form>
                      ) : (
                        /* Legacy Signup Email Form */
                        <form onSubmit={handleSignupSubmit} class="space-y-4 text-left">
                          <div class="space-y-1.5">
                            <label class="text-label-md text-on-surface-variant font-bold text-xs" for="signup-name">Full Name</label>
                            <div class="relative">
                              <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-lg">person</span>
                              <input 
                                required
                                value={signupName}
                                onChange={(e) => setSignupName(e.target.value)}
                                class="w-full pl-11 pr-4 py-3 bg-surface border border-outline-variant rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-body-md text-on-surface text-sm" 
                                id="signup-name" 
                                placeholder="Ananya Sharma" 
                                type="text"
                              />
                            </div>
                          </div>
                          
                          <div class="space-y-1.5">
                            <label class="text-label-md text-on-surface-variant font-bold text-xs" for="signup-email">Email Address</label>
                            <div class="relative">
                              <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-lg">mail</span>
                              <input 
                                required
                                value={signupEmail}
                                onChange={(e) => setSignupEmail(e.target.value)}
                                class="w-full pl-11 pr-4 py-3 bg-surface border border-outline-variant rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-body-md text-on-surface text-sm" 
                                id="signup-email" 
                                placeholder="ananya@example.com" 
                                type="email"
                              />
                            </div>
                          </div>
                          
                          <div class="space-y-1.5">
                            <label class="text-label-md text-on-surface-variant font-bold text-xs" for="signup-password">Create Password</label>
                            <div class="relative">
                              <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline text-lg">lock</span>
                              <input 
                                required
                                value={signupPass}
                                onChange={(e) => setSignupPass(e.target.value)}
                                class="w-full pl-11 pr-4 py-3 bg-surface border border-outline-variant rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-body-md text-on-surface text-sm" 
                                id="signup-password" 
                                placeholder="Min. 8 characters" 
                                type="password"
                              />
                            </div>
                          </div>
                          
                          <button 
                            type="submit" 
                            class="w-full py-3 bg-primary text-white rounded-full font-label-md shadow shadow-primary/25 hover:shadow-md transition-all cursor-pointer font-bold text-center text-sm"
                          >
                            Create Account
                          </button>
                        </form>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Terms and Policies */}
          <p class="mt-8 text-center text-caption text-on-surface-variant px-4 text-xs">
            By continuing, you agree to GarbhAI's{" "}
            <a class="text-primary hover:underline font-semibold" href="#">Terms of Service</a> and{" "}
            <a class="text-primary hover:underline font-semibold" href="#">Privacy Policy</a>.
          </p>
        </div>
      </main>

      <footer class="w-full py-8 border-t border-outline-variant/20 flex flex-col items-center">
        <p class="font-body-md text-caption text-on-surface-variant/80 font-medium text-xs">© 2026 GarbhAI. Nurturing wisdom for a new generation.</p>
      </footer>

      {/* ========================================================================= */}
      {/* SIMULATED GOOGLE SIGN-IN POPUP OVERLAY */}
      {/* ========================================================================= */}
      {showMockPopup && (
        <div class="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div class="bg-white rounded-3xl p-6 md:p-8 max-w-md w-full shadow-2xl border border-outline-variant/30 transform scale-100 transition-all text-left relative">
            
            {/* Google Header */}
            <div class="text-center mb-6">
              <img 
                alt="Google G logo" 
                class="w-8 h-8 mx-auto mb-3" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeNQmWufErth6rzw5ntRYY8INlY6oe3dcxtPbp69yPJXAH3V_AHJULlnN_6flc1vehICZwTYUEgbb5DFyV-bGng3EhUQZrQhiQ7GmIlCOM92mlgtcGjovcbIVkWmrNyh42ozh-Rn3qgNmqu7_mVBqsX6SfRQuq9vpfLMmyfoJg36xTb0uyCBq_gJFL9imoqKa-7xaLnSHfC1A3Z4tIoaE5NejsKP8JLXy19woK5VvoQDugCMXlpSAA1nrS8uDEUO3z63eIc6TeU0Ek" 
              />
              <h3 class="font-sans text-xl font-medium text-gray-900">Sign in with Google</h3>
              <p class="text-sm text-gray-500 mt-1">to continue to <span class="font-semibold text-primary">GarbhAI</span></p>
            </div>

            {/* Account List / Selection */}
            {!showCustomInput ? (
              <div class="space-y-2 mb-6">
                {mockAccounts.map((account) => (
                  <button
                    key={account.email}
                    onClick={() => handleMockAccountSelect(account)}
                    class="w-full flex items-center gap-3 p-3 hover:bg-gray-50 border border-transparent hover:border-gray-200 rounded-xl transition-all text-left cursor-pointer group"
                  >
                    <img 
                      src={account.avatar} 
                      alt={account.name} 
                      class="w-10 h-10 rounded-full object-cover border border-gray-100"
                    />
                    <div class="flex-grow">
                      <p class="font-sans text-sm font-semibold text-gray-800 group-hover:text-primary transition-colors">{account.name}</p>
                      <p class="font-sans text-[12px] text-gray-500">{account.email}</p>
                    </div>
                    <span class="material-symbols-outlined text-gray-400 group-hover:translate-x-0.5 transition-transform text-lg">chevron_right</span>
                  </button>
                ))}
                
                <button
                  onClick={() => {
                    setCustomName("");
                    setCustomEmail("");
                    setShowCustomInput(true);
                  }}
                  class="w-full flex items-center gap-3 p-3 hover:bg-gray-50 border border-transparent hover:border-gray-200 rounded-xl transition-all text-left cursor-pointer group"
                >
                  <div class="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                    <span class="material-symbols-outlined">add</span>
                  </div>
                  <div class="flex-grow">
                    <p class="font-sans text-sm font-semibold text-gray-800">Use another account</p>
                  </div>
                </button>
              </div>
            ) : (
              /* Custom Account Input Form */
              <form onSubmit={handleCustomMockSubmit} class="space-y-4 mb-6">
                <div class="space-y-1">
                  <label class="text-xs font-semibold text-gray-600 block">Full Name</label>
                  <input 
                    required
                    type="text"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder="e.g. Ananya Sharma"
                    class="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:border-primary text-sm font-sans text-gray-800"
                  />
                </div>
                <div class="space-y-1">
                  <label class="text-xs font-semibold text-gray-600 block">Email Address</label>
                  <input 
                    required
                    type="email"
                    value={customEmail}
                    onChange={(e) => setCustomEmail(e.target.value)}
                    placeholder="e.g. user@gmail.com"
                    class="w-full px-4 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:border-primary text-sm font-sans text-gray-800"
                  />
                </div>
                <div class="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowCustomInput(false)}
                    class="flex-1 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold text-sm rounded-xl transition-colors cursor-pointer text-center"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    class="flex-grow py-2.5 bg-primary hover:bg-primary/95 text-white font-semibold text-sm rounded-xl transition-colors cursor-pointer text-center"
                  >
                    Sign In
                  </button>
                </div>
              </form>
            )}

            {/* Simulated Google Footer */}
            <div class="border-t border-gray-100 pt-4 flex justify-between items-center text-[11px] text-gray-400">
              <button 
                type="button"
                onClick={() => setShowMockPopup(false)}
                class="hover:text-gray-600 transition-colors cursor-pointer text-left font-semibold"
              >
                Cancel
              </button>
              <div class="flex gap-2">
                <a href="#" class="hover:underline">Privacy Policy</a>
                <span>•</span>
                <a href="#" class="hover:underline">Terms of Service</a>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
