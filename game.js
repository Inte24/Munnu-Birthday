(() => {
  'use strict';

  const STORAGE_KEY = 'birthday_memory_gift_v2';

  const DEFAULT_CONFIG = {
    boyName: 'Me',
    gfName: 'My Love',
    boyHair: '#3b2f2f',
    boyShirt: '#6ec6ff',
    boySkin: '#ffe0cc',
    gfHair: '#4a2e2b',
    gfDress: '#ff7aa2',
    gfSkin: '#ffe0cc',
    message:
      'I know you must be annoyed as this game was very tough for you but I love you. I love you so much and I am sorry that this game was so tough. Happy birthday baby. You are my doll and I am so grateful for you. Your smile and khi khi. Your lovely heart and kindess. The way you care, experiencing it is a blessing. This day was a blessing. I love you and happy birthday. Kisses',
    voucher: ''
  };

  const LEVELS = [
    { level: 1, minPairs: 0, title: 'Leaving Home with Flowers', boyLine: 'On my way! 💐', gfLine: 'Hurry cutie~ 💕' },
    { level: 2, minPairs: 3, title: 'Crossing the Flower Meadow', boyLine: 'Picking daisies for u 🌼', gfLine: 'Can’t wait! 🌸' },
    { level: 3, minPairs: 6, title: 'Grabbing Boba & Cake', boyLine: 'Got your fave boba! 🧋', gfLine: 'Yay!! 🥳' },
    { level: 4, minPairs: 9, title: 'Halfway to Your Heart', boyLine: 'Walking faster now! 💨', gfLine: 'See you soon~ 💖' },
    { level: 5, minPairs: 12, title: 'Spotted Your Smile!', boyLine: 'Almost there!! ✨', gfLine: 'Right here!! 🥰' },
    { level: 6, minPairs: 15, title: 'Final Steps Together', boyLine: 'Just a few steps! 💓', gfLine: 'Ready for hugs! 🤗' }
  ];

  // 18 Custom Kawaii SVG Card Pairs (6x6 = 36 cards)
  const CARD_THEMES = [
    {
      id: 'i-love-you',
      label: 'I love you',
      svg: `<svg viewBox="0 0 64 64" fill="none">
        <rect x="10" y="18" width="44" height="30" rx="6" fill="#fff0f5" stroke="#eb6b9a" stroke-width="2.5"/>
        <path d="M11 20l21 15 21-15" stroke="#eb6b9a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M32 42s-7.5-4.8-7.5-9.5a4.2 4.2 0 0 1 7.5-2.5 4.2 4.2 0 0 1 7.5 2.5c0 4.7-7.5 9.5-7.5 9.5z" fill="#ff5d8f"/>
      </svg>`
    },
    {
      id: 'munnu',
      label: 'munnu',
      svg: `<svg viewBox="0 0 64 64" fill="none">
        <circle cx="19" cy="20" r="7" fill="#d9a273" stroke="#9e663b" stroke-width="2.4"/>
        <circle cx="45" cy="20" r="7" fill="#d9a273" stroke="#9e663b" stroke-width="2.4"/>
        <circle cx="32" cy="35" r="17" fill="#d9a273" stroke="#9e663b" stroke-width="2.4"/>
        <ellipse cx="32" cy="39" rx="7.5" ry="6" fill="#fbe7d2"/>
        <circle cx="32" cy="37" r="2.3" fill="#5a3622"/>
        <circle cx="25" cy="32" r="2.1" fill="#442819"/>
        <circle cx="39" cy="32" r="2.1" fill="#442819"/>
        <circle cx="21" cy="37" r="2.8" fill="#ff9ebb"/>
        <circle cx="43" cy="37" r="2.8" fill="#ff9ebb"/>
      </svg>`
    },
    {
      id: 'chota-baby',
      label: 'chota baby',
      svg: `<svg viewBox="0 0 64 64" fill="none">
        <ellipse cx="24" cy="19" rx="5" ry="12" fill="#fff5f8" stroke="#df9db6" stroke-width="2.4"/>
        <ellipse cx="40" cy="19" rx="5" ry="12" fill="#fff5f8" stroke="#df9db6" stroke-width="2.4"/>
        <ellipse cx="24" cy="20" rx="2.3" ry="7" fill="#ffc2d6"/>
        <ellipse cx="40" cy="20" rx="2.3" ry="7" fill="#ffc2d6"/>
        <ellipse cx="32" cy="39" rx="16" ry="14" fill="#fff5f8" stroke="#df9db6" stroke-width="2.4"/>
        <circle cx="26" cy="37" r="2.1" fill="#523846"/>
        <circle cx="38" cy="37" r="2.1" fill="#523846"/>
        <circle cx="22" cy="41" r="2.8" fill="#ff9ebb"/>
        <circle cx="42" cy="41" r="2.8" fill="#ff9ebb"/>
        <path d="M30 41c1 1.5 3 1.5 4 0" stroke="#d46e92" stroke-width="2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'babu',
      label: 'Babu',
      svg: `<svg viewBox="0 0 64 64" fill="none">
        <path d="M20 22h24l-3 31a4 4 0 0 1-4 3H27a4 4 0 0 1-4-3l-3-31z" fill="#f7d6b5" stroke="#b97d52" stroke-width="2.5"/>
        <ellipse cx="32" cy="22" rx="13" ry="4" fill="#fff5ea" stroke="#b97d52" stroke-width="2.2"/>
        <rect x="33" y="8" width="5" height="15" rx="2.5" transform="rotate(12 33 8)" fill="#ff7aa2"/>
        <circle cx="26" cy="47" r="2.8" fill="#52362a"/>
        <circle cx="32" cy="49" r="2.8" fill="#52362a"/>
        <circle cx="38" cy="46" r="2.8" fill="#52362a"/>
        <circle cx="27" cy="34" r="1.7" fill="#52362a"/>
        <circle cx="37" cy="34" r="1.7" fill="#52362a"/>
        <path d="M30 37c1.5 1.5 2.5 1.5 4 0" stroke="#52362a" stroke-width="2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'sweetheart',
      label: 'sweetheart',
      svg: `<svg viewBox="0 0 64 64" fill="none">
        <path d="M32 52S12 39.5 12 24.5A11 11 0 0 1 32 19a11 11 0 0 1 20 5.5C52 39.5 32 52 32 52z" fill="#ffb8d1" stroke="#e3568a" stroke-width="2.5"/>
        <circle cx="25" cy="28" r="2" fill="#5c2b3f"/>
        <circle cx="39" cy="28" r="2" fill="#5c2b3f"/>
        <ellipse cx="21" cy="32" rx="2.5" ry="1.5" fill="#ff7aa2"/>
        <ellipse cx="43" cy="32" rx="2.5" ry="1.5" fill="#ff7aa2"/>
        <path d="M29 33c2 2 4 2 6 0" stroke="#5c2b3f" stroke-width="2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'doll',
      label: 'Doll',
      svg: `<svg viewBox="0 0 64 64" fill="none">
        <path d="M16 28c0-11 7-18 16-18s16 7 16 18v11c0 3-4 5-7 3v-6H23v6c-3 2-7 0-7-3V28z" fill="#4a2e2b" stroke="#4a3548" stroke-width="2.1"/>
        <circle cx="32" cy="30" r="14" fill="#ffe0cc" stroke="#4a3548" stroke-width="2.2"/>
        <path d="M18 26c3-8 9-12 14-12s11 4 14 12c-4-3-8-3-14-1-6-2-10-2-14 1z" fill="#4a2e2b" stroke="#4a3548" stroke-width="2"/>
        <path d="M32 11c-4-4-9-1-6 3 2 2 5 1 6-3zM32 11c4-4 9-1 6 3-2 2-5 1-6-3z" fill="#ff7aa2" stroke="#4a3548" stroke-width="1.6"/>
        <circle cx="26.5" cy="31" r="2" fill="#3c2638"/>
        <circle cx="37.5" cy="31" r="2" fill="#3c2638"/>
        <ellipse cx="22.5" cy="34.5" rx="2.5" ry="1.5" fill="#ff9ebb"/>
        <ellipse cx="41.5" cy="34.5" rx="2.5" ry="1.5" fill="#ff9ebb"/>
        <path d="M29.5 36c1.5 1.8 3.5 1.8 5 0" stroke="#4a3548" stroke-width="2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'hottie',
      label: 'Hottie',
      svg: `<svg viewBox="0 0 64 64" fill="none">
        <path d="M33 10c4 7 14 12 14 25a15 15 0 1 1-30 0c0-8 5-14 9-18 1 4 3 6 5 6 1-4 1-9 2-13z" fill="#ff7b54" stroke="#d94826" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M32 27c4 4 8 7 8 13a8 8 0 1 1-16 0c0-4 3-8 8-13z" fill="#ffd166"/>
        <rect x="21" y="34" width="9" height="6" rx="2" fill="#2f2433"/>
        <rect x="34" y="34" width="9" height="6" rx="2" fill="#2f2433"/>
        <path d="M30 36h4" stroke="#2f2433" stroke-width="2.2"/>
        <path d="M29 45c2 2 4 2 6 0" stroke="#5c2818" stroke-width="2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'dil',
      label: 'Dil',
      svg: `<svg viewBox="0 0 64 64" fill="none">
        <path d="M32 52S12 39.5 12 24.5A11 11 0 0 1 32 19a11 11 0 0 1 20 5.5C52 39.5 32 52 32 52z" fill="#ff5d8f" stroke="#c92a5b" stroke-width="2.5"/>
        <path d="M22 21c-3 1-5 3.5-5 6.5" stroke="#ffe1ed" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M46 13l1.2 2.8 3 .3-2.2 2 .6 2.9-2.6-1.5-2.6 1.5.6-2.9-2.2-2 3-.3z" fill="#ffd86f"/>
      </svg>`
    },
    {
      id: 'happy-birthday',
      label: 'Happy birthday',
      svg: `<svg viewBox="0 0 64 64" fill="none">
        <rect x="14" y="31" width="36" height="20" rx="6" fill="#ffd6e5" stroke="#e86d98" stroke-width="2.5"/>
        <path d="M14 36c4 4 8 4 12 0s8-4 12 0 8 4 12 0v-5H14v5z" fill="#fff"/>
        <rect x="30" y="15" width="4" height="14" rx="2" fill="#8ad8ff"/>
        <path d="M32 7c2.5 3.5 3.5 6 0 8-3.5-2-2.5-4.5 0-8z" fill="#ffbe3b"/>
        <circle cx="24" cy="29" r="4" fill="#ff5d8f"/>
        <circle cx="40" cy="29" r="4" fill="#ff5d8f"/>
        <circle cx="23" cy="43" r="1.8" fill="#5e3a4d"/>
        <circle cx="41" cy="43" r="1.8" fill="#5e3a4d"/>
        <path d="M29 45c2 2 4 2 6 0" stroke="#5e3a4d" stroke-width="2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'happy-anniversary',
      label: 'Happy anniversary',
      svg: `<svg viewBox="0 0 64 64" fill="none">
        <rect x="14" y="25" width="36" height="26" rx="5" fill="#ffd2e2" stroke="#e55e8d" stroke-width="2.5"/>
        <rect x="11" y="20" width="42" height="9" rx="4" fill="#ff9ec0" stroke="#e55e8d" stroke-width="2.5"/>
        <rect x="29" y="20" width="6" height="31" fill="#ffe066" stroke="#e55e8d" stroke-width="1.8"/>
        <path d="M32 20c-6-8-13-4-8 0M32 20c6-8 13-4 8 0" stroke="#e55e8d" stroke-width="2.5" fill="#ffe066" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'chota-jaan',
      label: 'Chota Jaan',
      svg: `<svg viewBox="0 0 64 64" fill="none">
        <path d="M16 25l4-12 9 7h6l9-7 4 12c2 4 2 10 0 15-3 8-10 12-16 12s-13-4-16-12c-2-5-2-11 0-15z" fill="#fff4e4" stroke="#d89d6a" stroke-width="2.5"/>
        <path d="M20 17l5 4-4 3z" fill="#ffb5c8"/>
        <path d="M44 17l-5 4 4 3z" fill="#ffb5c8"/>
        <circle cx="25" cy="34" r="2.2" fill="#4f3932"/>
        <circle cx="39" cy="34" r="2.2" fill="#4f3932"/>
        <ellipse cx="21" cy="38" rx="3" ry="1.8" fill="#ff9ebb"/>
        <ellipse cx="43" cy="38" rx="3" ry="1.8" fill="#ff9ebb"/>
        <path d="M29 38c1.5 1.8 3 1.8 3 0 0 1.8 1.5 1.8 3 0" stroke="#4f3932" stroke-width="2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'pyaara-bacha',
      label: 'Pyaara bacha',
      svg: `<svg viewBox="0 0 64 64" fill="none">
        <circle cx="22" cy="21" r="7" fill="#9ae6a8" stroke="#4ba362" stroke-width="2.4"/>
        <circle cx="42" cy="21" r="7" fill="#9ae6a8" stroke="#4ba362" stroke-width="2.4"/>
        <ellipse cx="32" cy="37" rx="19" ry="15" fill="#9ae6a8" stroke="#4ba362" stroke-width="2.4"/>
        <ellipse cx="32" cy="42" rx="12" ry="8" fill="#e5fbe8"/>
        <circle cx="22" cy="21" r="2.6" fill="#324b37"/>
        <circle cx="42" cy="21" r="2.6" fill="#324b37"/>
        <circle cx="20" cy="34" r="3.2" fill="#ffb3c6"/>
        <circle cx="44" cy="34" r="3.2" fill="#ffb3c6"/>
        <path d="M27 34c3 3 7 3 10 0" stroke="#324b37" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'mera-bacha',
      label: 'Mera bacha',
      svg: `<svg viewBox="0 0 64 64" fill="none">
        <path d="M32 17c4-6 11-7 14-3-3 5-9 6-14 3z" fill="#7be08c" stroke="#4da35c" stroke-width="2.2"/>
        <path d="M32 22c-7-4-17 1-17 13 0 11 10 17 17 18 7-1 17-7 17-18 0-12-10-17-17-13z" fill="#ffb09c" stroke="#e46e59" stroke-width="2.4"/>
        <circle cx="26" cy="35" r="1.9" fill="#5e322a"/>
        <circle cx="38" cy="35" r="1.9" fill="#5e322a"/>
        <path d="M30 38c1.5 1.5 2.5 1.5 4 0" stroke="#5e322a" stroke-width="2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'sunshine',
      label: 'Sunshine',
      svg: `<svg viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="14" fill="#ffe066" stroke="#e5a01d" stroke-width="2.5"/>
        <path d="M32 8v6M32 50v6M8 32h6M50 32h6M15 15l4.2 4.2M44.8 44.8L49 49M49 15l-4.2 4.2M19.2 44.8L15 49" stroke="#f5b427" stroke-width="3" stroke-linecap="round"/>
        <circle cx="27" cy="31" r="1.9" fill="#5e3e12"/>
        <circle cx="37" cy="31" r="1.9" fill="#5e3e12"/>
        <ellipse cx="23.5" cy="34.5" rx="2.3" ry="1.4" fill="#ff9e80"/>
        <ellipse cx="40.5" cy="34.5" rx="2.3" ry="1.4" fill="#ff9e80"/>
        <path d="M29 36c2 2 4 2 6 0" stroke="#5e3e12" stroke-width="2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'sunflower',
      label: 'Sunflower',
      svg: `<svg viewBox="0 0 64 64" fill="none">
        <path d="M32 39v17" stroke="#4da35c" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M32 48c5-4 10-3 11 1-4 3-8 2-11-1z" fill="#7be08c" stroke="#4da35c" stroke-width="1.8"/>
        <circle cx="32" cy="14" r="5.5" fill="#ffd84d" stroke="#e09f1f" stroke-width="1.8"/>
        <circle cx="42" cy="18" r="5.5" fill="#ffd84d" stroke="#e09f1f" stroke-width="1.8"/>
        <circle cx="45" cy="28" r="5.5" fill="#ffd84d" stroke="#e09f1f" stroke-width="1.8"/>
        <circle cx="38" cy="36" r="5.5" fill="#ffd84d" stroke="#e09f1f" stroke-width="1.8"/>
        <circle cx="26" cy="36" r="5.5" fill="#ffd84d" stroke="#e09f1f" stroke-width="1.8"/>
        <circle cx="19" cy="28" r="5.5" fill="#ffd84d" stroke="#e09f1f" stroke-width="1.8"/>
        <circle cx="22" cy="18" r="5.5" fill="#ffd84d" stroke="#e09f1f" stroke-width="1.8"/>
        <circle cx="32" cy="26" r="10.5" fill="#8f5b38" stroke="#5e381e" stroke-width="2.2"/>
        <circle cx="28.5" cy="25" r="1.5" fill="#fff"/>
        <circle cx="35.5" cy="25" r="1.5" fill="#fff"/>
        <path d="M29.5 28.5c1.5 1.5 3.5 1.5 5 0" stroke="#ffe7cc" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'chaand',
      label: 'Chaand',
      svg: `<svg viewBox="0 0 64 64" fill="none">
        <path d="M39 14a18 18 0 1 0 12 30 15 15 0 0 1-12-30z" fill="#ffe074" stroke="#e0a626" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M44 18l1.6 3.8 4 .4-3 2.6.9 3.9-3.5-2-3.5 2 .9-3.9-3-2.6 4-.4z" fill="#ff9ebb"/>
        <circle cx="48" cy="34" r="2.2" fill="#8ad8ff"/>
      </svg>`
    },
    {
      id: 'my-world',
      label: 'My world',
      svg: `<svg viewBox="0 0 64 64" fill="none">
        <circle cx="32" cy="32" r="19" fill="#8ad8ff" stroke="#4598cc" stroke-width="2.5"/>
        <path d="M18 24c4-2 8 1 9 5s-3 8-1 12c-5-2-9-8-8-17z" fill="#8ce0a8"/>
        <path d="M36 18c5 2 10 8 9 15-3 2-7 1-9-3s-4-8 0-12z" fill="#8ce0a8"/>
        <path d="M32 39s-5-3.3-5-6.5a2.8 2.8 0 0 1 5-1.7 2.8 2.8 0 0 1 5 1.7c0 3.2-5 6.5-5 6.5z" fill="#ff5d8f"/>
      </svg>`
    },
    {
      id: 'my-everything',
      label: 'My everything',
      svg: `<svg viewBox="0 0 64 64" fill="none">
        <path d="M13 41a19 19 0 0 1 38 0" stroke="#ff7aa2" stroke-width="5" stroke-linecap="round"/>
        <path d="M18 41a14 14 0 0 1 28 0" stroke="#ffd86f" stroke-width="5" stroke-linecap="round"/>
        <path d="M23 41a9 9 0 0 1 18 0" stroke="#8ce0c3" stroke-width="5" stroke-linecap="round"/>
        <circle cx="15" cy="43" r="6" fill="#ffffff" stroke="#b9d9f0" stroke-width="2"/>
        <circle cx="22" cy="44" r="5" fill="#ffffff" stroke="#b9d9f0" stroke-width="2"/>
        <circle cx="42" cy="44" r="5" fill="#ffffff" stroke="#b9d9f0" stroke-width="2"/>
        <circle cx="49" cy="43" r="6" fill="#ffffff" stroke="#b9d9f0" stroke-width="2"/>
        <path d="M32 16l1.3 3 3.2.3-2.4 2.1.7 3.1-2.8-1.6-2.8 1.6.7-3.1-2.4-2.1 3.2-.3z" fill="#ff7aa2"/>
      </svg>`
    }
  ];

  // State
  let config = loadConfig();
  let cards = [];
  let flippedIndices = [];
  let lockBoard = false;
  let matchedPairs = 0;
  let moves = 0;
  let combo = 0;
  let bestCombo = 0;
  let bonusXp = 0;
  let timerSeconds = 0;
  let timerInterval = null;
  let gameStarted = false;
  let soundEnabled = true;
  let audioCtx = null;
  let peekUsed = false;

  // DOM
  const memoryGrid = document.getElementById('memoryGrid');
  const xpFill = document.getElementById('xpFill');
  const xpText = document.getElementById('xpText');
  const levelBadge = document.getElementById('levelBadge');
  const levelTitle = document.getElementById('levelTitle');
  const comboPill = document.getElementById('comboPill');
  const boyWalker = document.getElementById('boyWalker');
  const boySpeech = document.getElementById('boySpeech');
  const gfSpeech = document.getElementById('gfSpeech');
  const reunionHearts = document.getElementById('reunionHearts');
  const pairsStat = document.getElementById('pairsStat');
  const movesStat = document.getElementById('movesStat');
  const timerStat = document.getElementById('timerStat');
  const bestComboStat = document.getElementById('bestComboStat');
  const toastLayer = document.getElementById('toastLayer');
  const soundBtn = document.getElementById('soundBtn');
  const soundIcon = document.getElementById('soundIcon');
  const peekBtn = document.getElementById('peekBtn');
  const restartBtn = document.getElementById('restartBtn');
  const customizeBtn = document.getElementById('customizeBtn');

  const victoryModal = document.getElementById('victoryModal');
  const closeVictoryBtn = document.getElementById('closeVictoryBtn');
  const playAgainBtn = document.getElementById('playAgainBtn');

  const customizeModal = document.getElementById('customizeModal');
  const closeCustomBtn = document.getElementById('closeCustomBtn');
  const customizeForm = document.getElementById('customizeForm');
  const copyShareLinkBtn = document.getElementById('copyShareLinkBtn');
  const shareStatus = document.getElementById('shareStatus');

  // --- Chibi Character SVG Builders ---
  function buildBoySvg(cfg, excited = false) {
    return `<svg viewBox="0 0 64 68" fill="none" aria-hidden="true">
      <!-- Shadow -->
      <ellipse cx="32" cy="64" rx="16" ry="3.5" fill="rgba(120,60,90,0.14)"/>
      <!-- Shirt / Body -->
      <path d="M20 45c0-6 5-9 12-9s12 3 12 9v13a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V45z" fill="${cfg.boyShirt}" stroke="#4a3548" stroke-width="2.2"/>
      <!-- Tiny Heart on Shirt -->
      <path d="M32 51s-3-2-3-3.8a1.7 1.7 0 0 1 3-1 1.7 1.7 0 0 1 3 1c0 1.8-3 3.8-3 3.8z" fill="#ffffff" opacity="0.85"/>
      <!-- Head -->
      <circle cx="32" cy="26" r="15" fill="${cfg.boySkin}" stroke="#4a3548" stroke-width="2.2"/>
      <!-- Hair -->
      <path d="M17 24c0-10 7-16 16-16 8 0 14 6 14 15-3-4-7-5-11-4-4 1-8 0-11-3-2 3-5 6-8 8z" fill="${cfg.boyHair}" stroke="#4a3548" stroke-width="2.1" stroke-linejoin="round"/>
      <!-- Eyes -->
      ${
        excited
          ? `<path d="M24 27c1.5-2 3.5-2 5 0M35 27c1.5-2 3.5-2 5 0" stroke="#3c2638" stroke-width="2.4" stroke-linecap="round"/>`
          : `<circle cx="26.5" cy="27" r="2.2" fill="#3c2638"/><circle cx="37.5" cy="27" r="2.2" fill="#3c2638"/><circle cx="27.2" cy="26.2" r="0.8" fill="#fff"/><circle cx="38.2" cy="26.2" r="0.8" fill="#fff"/>`
      }
      <!-- Cheeks -->
      <ellipse cx="22.5" cy="31" rx="2.7" ry="1.6" fill="#ff9ebb" opacity="0.85"/>
      <ellipse cx="41.5" cy="31" rx="2.7" ry="1.6" fill="#ff9ebb" opacity="0.85"/>
      <!-- Smile -->
      <path d="M29 32.5c2 2 4 2 6 0" stroke="#4a3548" stroke-width="2" stroke-linecap="round"/>
      <!-- Bouquet in Hand -->
      <path d="M44 45l6 9" stroke="#5eb870" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="49" cy="40" r="4.2" fill="#ff7aa2" stroke="#4a3548" stroke-width="1.6"/>
      <circle cx="54" cy="44" r="3.6" fill="#ffd86f" stroke="#4a3548" stroke-width="1.6"/>
    </svg>`;
  }

  function buildGfSvg(cfg, excited = false) {
    return `<svg viewBox="0 0 64 68" fill="none" aria-hidden="true">
      <!-- Shadow -->
      <ellipse cx="32" cy="64" rx="16" ry="3.5" fill="rgba(120,60,90,0.14)"/>
      <!-- Back Hair -->
      <path d="M15 28c0-11 7-19 17-19s17 8 17 19v13c0 3-4 5-7 3v-7H22v7c-3 2-7 0-7-3V28z" fill="${cfg.gfHair}" stroke="#4a3548" stroke-width="2.1"/>
      <!-- Dress -->
      <path d="M21 44c0-5 5-8 11-8s11 3 11 8l3 14a3 3 0 0 1-3 3H21a3 3 0 0 1-3-3l3-14z" fill="${cfg.gfDress}" stroke="#4a3548" stroke-width="2.2"/>
      <!-- Head -->
      <circle cx="32" cy="27" r="14.5" fill="${cfg.gfSkin}" stroke="#4a3548" stroke-width="2.2"/>
      <!-- Bangs -->
      <path d="M18 24c2-9 9-13 14-13s12 4 14 13c-4-3-8-4-14-1-6-3-10-2-14 1z" fill="${cfg.gfHair}" stroke="#4a3548" stroke-width="2"/>
      <!-- Cute Hair Bow -->
      <path d="M42 14c3-3 7-1 5 3-1 2-4 2-5-3zM42 14c-4-2-6 1-3 4 2 1 4 0 3-4z" fill="#ffd86f" stroke="#4a3548" stroke-width="1.6"/>
      <!-- Eyes -->
      ${
        excited
          ? `<path d="M24.5 28c1.5-2 3.5-2 5 0M34.5 28c1.5-2 3.5-2 5 0" stroke="#3c2638" stroke-width="2.4" stroke-linecap="round"/>`
          : `<circle cx="26.5" cy="28" r="2.2" fill="#3c2638"/><circle cx="37.5" cy="28" r="2.2" fill="#3c2638"/><circle cx="27.2" cy="27.2" r="0.8" fill="#fff"/><circle cx="38.2" cy="27.2" r="0.8" fill="#fff"/>`
      }
      <!-- Cheeks -->
      <ellipse cx="22" cy="32" rx="2.8" ry="1.6" fill="#ff9ebb" opacity="0.9"/>
      <ellipse cx="42" cy="32" rx="2.8" ry="1.6" fill="#ff9ebb" opacity="0.9"/>
      <!-- Smile -->
      <path d="M29 33.5c2 2 4 2 6 0" stroke="#4a3548" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  }

  // --- Sound Effects (Web Audio API) ---
  function getAudioCtx() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, duration = 0.12, type = 'sine', volume = 0.08, delay = 0) {
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {
      // Audio unavailable
    }
  }

  function sfxFlip() {
    playTone(520, 0.08, 'triangle', 0.06);
  }

  function sfxMatch(currentCombo) {
    const base = 523.25 * Math.pow(1.06, Math.min(currentCombo, 5));
    playTone(base, 0.14, 'sine', 0.08, 0);
    playTone(base * 1.25, 0.18, 'triangle', 0.08, 0.07);
  }

  function sfxLevelUp() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      playTone(f, 0.18, 'triangle', 0.08, idx * 0.08);
    });
  }

  function sfxVictory() {
    const notes = [523.25, 523.25, 587.33, 523.25, 698.46, 659.25, 523.25, 523.25, 587.33, 523.25, 783.99, 698.46];
    const times = [0, 0.18, 0.34, 0.54, 0.74, 0.96, 1.26, 1.44, 1.6, 1.8, 2.0, 2.24];
    notes.forEach((n, i) => playTone(n, 0.2, 'triangle', 0.09, times[i]));
  }

  // --- Config & Shareable URL Helpers ---
  function encodeShareConfig(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    let bin = '';
    bytes.forEach((b) => {
      bin += String.fromCharCode(b);
    });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeShareConfig(hashStr) {
    try {
      const b64 = hashStr.replace(/-/g, '+').replace(/_/g, '/');
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      return JSON.parse(new TextDecoder().decode(bytes));
    } catch (_) {
      return null;
    }
  }

  function loadConfig() {
    if (window.location.hash.startsWith('#gift=')) {
      const shared = decodeShareConfig(window.location.hash.slice(6));
      if (shared && typeof shared === 'object') {
        return { ...DEFAULT_CONFIG, ...shared };
      }
    }
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return { ...DEFAULT_CONFIG, ...JSON.parse(saved) };
    } catch (_) {}
    return { ...DEFAULT_CONFIG };
  }

  function saveConfig(newCfg) {
    config = { ...DEFAULT_CONFIG, ...newCfg };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch (_) {}
    applyConfigToUI();
  }

  function applyConfigToUI() {
    document.getElementById('headerGfName').textContent = config.gfName;
    document.getElementById('boyTag').textContent = config.boyName;
    document.getElementById('gfTag').textContent = config.gfName;
    document.getElementById('victoryGfName').textContent = config.gfName;
    document.getElementById('victoryBoyName').textContent = config.boyName;
    document.getElementById('victoryMessage').textContent = config.message;

    const voucherWrap = document.getElementById('victoryVoucherWrap');
    const voucherText = document.getElementById('victoryVoucherText');
    if (config.voucher && config.voucher.trim()) {
      voucherText.textContent = config.voucher.trim();
      voucherWrap.classList.remove('hidden');
    } else {
      voucherWrap.classList.add('hidden');
    }

    const won = matchedPairs === 18;
    document.getElementById('boyAvatarContainer').innerHTML = buildBoySvg(config, won);
    document.getElementById('gfAvatarContainer').innerHTML = buildGfSvg(config, won);
    document.getElementById('victoryBoySvg').innerHTML = buildBoySvg(config, true);
    document.getElementById('victoryGfSvg').innerHTML = buildGfSvg(config, true);
  }

  // --- Game Logic ---
  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function startTimer() {
    if (timerInterval) return;
    timerInterval = setInterval(() => {
      timerSeconds += 1;
      timerStat.textContent = formatTime(timerSeconds);
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function showToast(text) {
    const el = document.createElement('div');
    el.className = 'xp-toast';
    el.textContent = text;
    toastLayer.appendChild(el);
    setTimeout(() => el.remove(), 1850);
  }

  function getCurrentLevelInfo(pairs) {
    let current = LEVELS[0];
    for (const lvl of LEVELS) {
      if (pairs >= lvl.minPairs) current = lvl;
    }
    return current;
  }

  function updateJourneyProgress(prevPairs = matchedPairs) {
    const totalPairs = CARD_THEMES.length; // 18
    const progress = matchedPairs / totalPairs;
    const pct = Math.round(progress * 100);
    const xp = matchedPairs * 100;

    xpFill.style.width = `${pct}%`;
    xpText.textContent = `${xp} / 1800 XP${bonusXp > 0 ? ` (+${bonusXp} bonus)` : ''}`;
    pairsStat.textContent = `${matchedPairs} / ${totalPairs}`;

    // Move cute boy smoothly toward girlfriend on the right
    boyWalker.style.left = `calc(16px + (100% - 134px) * ${progress})`;

    const prevLvl = getCurrentLevelInfo(prevPairs);
    const currLvl = getCurrentLevelInfo(matchedPairs);

    if (matchedPairs === totalPairs) {
      levelBadge.textContent = 'LVL MAX';
      levelTitle.textContent = 'Reunited! Happy Birthday!';
      boySpeech.textContent = `Happy Birthday!! 🎂`;
      gfSpeech.textContent = `Best gift ever! 💖`;
      reunionHearts.classList.remove('hidden');
      document.getElementById('boyAvatarContainer').innerHTML = buildBoySvg(config, true);
      document.getElementById('gfAvatarContainer').innerHTML = buildGfSvg(config, true);
    } else {
      levelBadge.textContent = `LVL ${currLvl.level}`;
      levelTitle.textContent = currLvl.title;
      boySpeech.textContent = currLvl.boyLine;
      gfSpeech.textContent = currLvl.gfLine;
      reunionHearts.classList.add('hidden');
    }

    // Highlight reached milestones
    document.querySelectorAll('.milestone').forEach((m) => {
      const lvlNum = Number(m.dataset.lvl);
      m.classList.toggle('reached', currLvl.level >= lvlNum || matchedPairs === totalPairs);
    });

    if (matchedPairs > prevPairs && currLvl.level > prevLvl.level) {
      sfxLevelUp();
      showToast(`✨ Level ${currLvl.level}: ${currLvl.title}!`);
    }
  }

  function buildBoard() {
    stopTimer();
    timerSeconds = 0;
    moves = 0;
    matchedPairs = 0;
    combo = 0;
    bestCombo = 0;
    bonusXp = 0;
    flippedIndices = [];
    lockBoard = false;
    gameStarted = false;
    peekUsed = false;
    peekBtn.disabled = false;
    peekBtn.style.opacity = '1';

    timerStat.textContent = '0:00';
    movesStat.textContent = '0';
    bestComboStat.textContent = '0x';
    comboPill.classList.add('hidden');
    victoryModal.classList.add('hidden');

    const deck = shuffle([...CARD_THEMES, ...CARD_THEMES]);
    cards = deck.map((theme, idx) => ({
      index: idx,
      id: theme.id,
      label: theme.label,
      svg: theme.svg,
      matched: false
    }));

    memoryGrid.innerHTML = '';
    const emblems = ['💗', '🌸', '✨', '🍓'];

    cards.forEach((card, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'memory-card';
      btn.dataset.index = String(idx);
      btn.setAttribute('aria-label', `Memory card ${idx + 1}`);

      const emblem = emblems[(Math.floor(idx / 6) + (idx % 6)) % emblems.length];

      btn.innerHTML = `
        <div class="card-inner">
          <div class="card-face card-back">
            <span class="card-back-emblem">${emblem}</span>
          </div>
          <div class="card-face card-front">
            <div class="card-icon-wrap">${card.svg}</div>
            <span class="card-label">${card.label}</span>
          </div>
        </div>
      `;

      btn.addEventListener('click', () => handleCardClick(idx, btn));
      memoryGrid.appendChild(btn);
    });

    applyConfigToUI();
    updateJourneyProgress(0);
  }

  function handleCardClick(index, cardEl) {
    if (lockBoard) return;
    const card = cards[index];
    if (card.matched || flippedIndices.includes(index)) return;

    if (!gameStarted) {
      gameStarted = true;
      startTimer();
    }

    sfxFlip();
    cardEl.classList.add('flipped');
    cardEl.setAttribute('aria-label', `${card.label} card`);
    flippedIndices.push(index);

    if (flippedIndices.length < 2) return;

    moves += 1;
    movesStat.textContent = String(moves);
    lockBoard = true;

    const [firstIdx, secondIdx] = flippedIndices;
    const firstCard = cards[firstIdx];
    const secondCard = cards[secondIdx];
    const firstEl = memoryGrid.children[firstIdx];
    const secondEl = memoryGrid.children[secondIdx];

    if (firstCard.id === secondCard.id) {
      firstCard.matched = true;
      secondCard.matched = true;
      firstEl.classList.add('matched');
      secondEl.classList.add('matched');

      combo += 1;
      if (combo > bestCombo) {
        bestCombo = combo;
        bestComboStat.textContent = `${bestCombo}x`;
      }

      const prevPairs = matchedPairs;
      matchedPairs += 1;

      const extra = combo > 1 ? (combo - 1) * 25 : 0;
      bonusXp += extra;

      if (combo >= 2) {
        comboPill.textContent = `🔥 ${combo}x Combo!`;
        comboPill.classList.remove('hidden');
      }

      sfxMatch(combo);
      boyWalker.classList.remove('walking');
      void boyWalker.offsetWidth;
      boyWalker.classList.add('walking');

      showToast(
        extra > 0
          ? `+100 XP • "${firstCard.label}" (${combo}x Combo +${extra}) 💕`
          : `+100 XP • "${firstCard.label}" matched! 🌸`
      );
      updateJourneyProgress(prevPairs);

      flippedIndices = [];
      lockBoard = false;

      if (matchedPairs === CARD_THEMES.length) {
        handleVictory();
      }
    } else {
      combo = 0;
      comboPill.classList.add('hidden');
      firstEl.classList.add('mismatch');
      secondEl.classList.add('mismatch');

      setTimeout(() => {
        firstEl.classList.remove('flipped', 'mismatch');
        secondEl.classList.remove('flipped', 'mismatch');
        firstEl.setAttribute('aria-label', `Memory card ${firstIdx + 1}`);
        secondEl.setAttribute('aria-label', `Memory card ${secondIdx + 1}`);
        flippedIndices = [];
        lockBoard = false;
      }, 720);
    }
  }

  function handleVictory() {
    stopTimer();
    sfxVictory();
    launchConfetti();

    document.getElementById('finalMoves').textContent = String(moves);
    document.getElementById('finalTime').textContent = formatTime(timerSeconds);
    document.getElementById('finalXp').textContent = String(1800 + bonusXp);

    setTimeout(() => {
      victoryModal.classList.remove('hidden');
    }, 900);
  }

  // --- Peek Helper ---
  peekBtn.addEventListener('click', () => {
    if (lockBoard || peekUsed || matchedPairs === CARD_THEMES.length) return;
    peekUsed = true;
    peekBtn.disabled = true;
    peekBtn.style.opacity = '0.5';
    lockBoard = true;

    const toReveal = [];
    cards.forEach((c, idx) => {
      if (!c.matched && !flippedIndices.includes(idx)) {
        memoryGrid.children[idx].classList.add('flipped');
        toReveal.push(idx);
      }
    });

    showToast('👀 Quick peek!');
    setTimeout(() => {
      toReveal.forEach((idx) => {
        memoryGrid.children[idx].classList.remove('flipped');
      });
      lockBoard = false;
    }, 1700);
  });

  // --- Confetti ---
  function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#ff6b9d', '#ffd86f', '#8ce0c3', '#b197fc', '#ff9ebb', '#74c0fc'];
    const pieces = Array.from({ length: 120 }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * canvas.height * 0.4,
      w: 7 + Math.random() * 6,
      h: 5 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 3.6,
      vy: 2.5 + Math.random() * 3.8,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.16,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    let frame = 0;
    function tick() {
      frame += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vRot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });

      if (frame < 190) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }
    requestAnimationFrame(tick);
  }

  // --- Controls & Modals ---
  soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundIcon.textContent = soundEnabled ? '🔊' : '🔇';
    soundBtn.classList.toggle('muted', !soundEnabled);
  });

  restartBtn.addEventListener('click', buildBoard);
  playAgainBtn.addEventListener('click', buildBoard);
  closeVictoryBtn.addEventListener('click', () => victoryModal.classList.add('hidden'));

  function openCustomizer() {
    document.getElementById('inputBoyName').value = config.boyName;
    document.getElementById('inputGfName').value = config.gfName;
    document.getElementById('inputBoyHair').value = config.boyHair;
    document.getElementById('inputBoyShirt').value = config.boyShirt;
    document.getElementById('inputBoySkin').value = config.boySkin;
    document.getElementById('inputGfHair').value = config.gfHair;
    document.getElementById('inputGfDress').value = config.gfDress;
    document.getElementById('inputGfSkin').value = config.gfSkin;
    document.getElementById('inputMessage').value = config.message;
    document.getElementById('inputVoucher').value = config.voucher || '';
    shareStatus.textContent = '';
    customizeModal.classList.remove('hidden');
  }

  function readFormConfig() {
    return {
      boyName: document.getElementById('inputBoyName').value.trim() || 'Me',
      gfName: document.getElementById('inputGfName').value.trim() || 'My Love',
      boyHair: document.getElementById('inputBoyHair').value,
      boyShirt: document.getElementById('inputBoyShirt').value,
      boySkin: document.getElementById('inputBoySkin').value,
      gfHair: document.getElementById('inputGfHair').value,
      gfDress: document.getElementById('inputGfDress').value,
      gfSkin: document.getElementById('inputGfSkin').value,
      message: document.getElementById('inputMessage').value.trim() || DEFAULT_CONFIG.message,
      voucher: document.getElementById('inputVoucher').value.trim()
    };
  }

  customizeBtn.addEventListener('click', openCustomizer);
  closeCustomBtn.addEventListener('click', () => customizeModal.classList.add('hidden'));

  customizeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    saveConfig(readFormConfig());
    customizeModal.classList.add('hidden');
    showToast('🎀 Gift customizations saved!');
  });

  copyShareLinkBtn.addEventListener('click', async () => {
    const current = readFormConfig();
    saveConfig(current);
    const encoded = encodeShareConfig(current);
    const shareUrl = `${window.location.href.split('#')[0]}#gift=${encoded}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      shareStatus.textContent = '✅ Shareable gift link copied to clipboard!';
    } catch (_) {
      window.location.hash = `gift=${encoded}`;
      shareStatus.textContent = '✨ Link added to your address bar — copy the URL to share!';
    }
  });

  // Close modals on backdrop click
  [victoryModal, customizeModal].forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.classList.add('hidden');
    });
  });

  // Init
  buildBoard();
})();
