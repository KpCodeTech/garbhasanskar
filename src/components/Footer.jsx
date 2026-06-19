import { Link } from "react-router";

export default function Footer() {
  return (
    <footer class="bg-surface-container py-12 border-t border-outline-variant/30 mt-auto">
      <div class="flex flex-col items-center w-full px-margin-desktop max-w-container-max mx-auto text-center gap-8">
        <div class="flex flex-col items-center gap-2">
          <span class="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>spa</span>
          <h4 class="font-headline-md text-headline-md font-semibold text-primary">GarbhAI</h4>
          <p class="font-body-md text-body-md text-on-surface-variant max-w-md">
            Bridging ancient Vedic wisdom with modern artificial intelligence to nurture the next generation.
          </p>
        </div>
        
        <nav class="flex flex-wrap justify-center gap-x-8 gap-y-4">
          <Link to="/" class="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors">About Us</Link>
          <Link to="/library" class="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors">Resources</Link>
          <Link to="/experts" class="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors">Contact</Link>
          <Link to="/pricing" class="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors">Privacy Policy</Link>
          <Link to="/join" class="font-label-md text-label-md text-on-surface-variant hover:text-secondary transition-colors">Terms of Service</Link>
        </nav>
        
        <div class="w-full h-px bg-outline-variant/20 my-2"></div>
        
        <p class="font-caption text-caption text-on-surface-variant/70">
          © 2026 GarbhAI. Nurturing wisdom for a new generation. All rights reserved.
        </p>
        
        <div class="flex gap-4">
          <span class="material-symbols-outlined text-outline hover:text-primary cursor-pointer transition-colors">face_nod</span>
          <span class="material-symbols-outlined text-outline hover:text-primary cursor-pointer transition-colors">photo_camera</span>
          <span class="material-symbols-outlined text-outline hover:text-primary cursor-pointer transition-colors">alternate_email</span>
        </div>
      </div>
    </footer>
  );
}
