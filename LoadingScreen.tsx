@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=JetBrains+Mono:wght@400;500&display=swap');
@import "tailwindcss";

@theme {
  --font-sans: "Poppins", ui-sans-serif, system-ui, sans-serif;
  --font-display: "Playfair Display", Georgia, serif;
  --font-mono: "JetBrains Mono", monospace;
  
  --color-gold-50: #fbf7e6;
  --color-gold-100: #f5eba8;
  --color-gold-200: #eecf6e;
  --color-gold-300: #e7ae3c;
  --color-gold-400: #c18817;
  --color-gold-500: #9e6f11;
  --color-gold-600: #7b540a;
  --color-gold-700: #593b06;
  --color-gold-800: #3a2503;
  --color-gold-900: #201301;
  --color-gold-950: #100800;
  
  --color-luxury-black: #050505;
  --color-luxury-charcoal: #121212;
  --color-luxury-gray: #1a1a1a;
  --color-luxury-light-gray: #242424;
}

@layer base {
  html {
    scroll-behavior: smooth;
    font-family: var(--font-sans);
    background-color: var(--color-luxury-black);
    color: #f3f4f6;
  }
}

/* Custom Utilities for Premium Visual Polish */
.glassmorphism {
  background: rgba(18, 18, 18, 0.7);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.glassmorphism-light {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.glassmorphism-gold {
  background: rgba(193, 136, 23, 0.05);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(193, 136, 23, 0.15);
}

.text-gold-gradient {
  background: linear-gradient(135deg, #f5eba8 0%, #eecf6e 30%, #c18817 70%, #9e6f11 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.bg-gold-gradient {
  background: linear-gradient(135deg, #eecf6e 0%, #c18817 50%, #7b540a 100%);
}

.border-gold-gradient {
  border-image: linear-gradient(135deg, #eecf6e, #c18817, #7b540a) 1;
}

/* Scrollbar Styling */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: #050505;
}
::-webkit-scrollbar-thumb {
  background: #242424;
  border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
  background: #c18817;
}

/* Hide navigation scrollbars */
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
