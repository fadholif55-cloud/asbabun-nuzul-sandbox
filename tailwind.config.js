/** Konfigurasi sama dengan blok tailwind.config lama di index.html (versi CDN). */
module.exports = {
  content: ['./index.html'],
  // kelas yang dirakit dinamis di JS (pt-${i?'2':'0'}) tidak terdeteksi pemindai
  safelist: ['pt-0', 'pt-2'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
        arabic: ['Amiri', 'serif'],
      },
      colors: {
        parch: { 50:'#FBF7EE', 100:'#F5EDDB', 200:'#EADCBF', 300:'#DAC49A', 400:'#C4A673', 500:'#A98952' },
        sand:  { 600:'#7A6443', 700:'#5E4C33', 800:'#3F3324', 900:'#2A2118' },
        emer:  { 50:'#E7F1EC', 100:'#CFE3D9', 500:'#1F7A5C', 600:'#17664D', 700:'#0F4C3A', 800:'#0B3A2C', 900:'#082A20' },
        gold:  { 300:'#E3C27F', 400:'#D4A853', 500:'#B8893A', 600:'#966D27' },
        terra: { 400:'#CF7550', 500:'#B5532E', 600:'#933F21' },
      },
    },
  },
};
