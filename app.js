/* ==========================================================================
   AmanahGuard by Munazza — Quranic Ethics & AI Cyber-Fraud Shield
   100% Client-Side Vanilla JS • Quran Expo 2026 (Basavakalyan)
   ========================================================================== */

'use strict';

// --------------------------------------------------------------------------
// 1. STATE & STORAGE KEYS
// --------------------------------------------------------------------------
const STORAGE_KEYS = {
  LANG: 'amanahguard_lang_v1',
  MUTED: 'amanahguard_muted_v1',
  CHECKLIST: 'amanahguard_rules_v1'
};

const appState = {
  lang: 'en', // 'en' | 'hi'
  muted: false,
  activeTab: 'analyzer',
  lastAnalysisText: '',
  sim: {
    active: false,
    answered: false,
    wallet: 50000,
    index: 0,
    correctCount: 0,
    secondsLeft: 15,
    timerId: null
  },
  checkedRules: [false, false, false, false, false]
};

// --------------------------------------------------------------------------
// 2. BILINGUAL DICTIONARY (English & Hindi-Urdu)
// --------------------------------------------------------------------------
const I18N = {
  en: {
    expoBadge: 'Quran Expo 2026 • Basavakalyan',
    expoInstruction:
      'Kiosk & Mobile Guide: 1) Paste any suspicious message to scan, 2) Play the 5-round Scam Simulator, 3) Save the 5 Golden Rules!',
    freeUtilityBadge: '100% Free & Offline-Safe Public Utility',
    subtitle: 'Quranic Ethics & AI Cyber-Fraud Shield',
    soundOn: 'Sound On',
    soundOff: 'Muted',
    quranAnchorTitle: 'Surah An-Nisa 4:29 • Foundation of Digital Amanah',
    quranAnchorText:
      '“O believers! Do not consume one another’s wealth unjustly, but only in lawful business by mutual consent.”',
    quranAnchorNote:
      'Scams, phishing & AI voice fraud violate mutual consent and are Batil (unjust wealth).',
    tab1: '1. Scam Message Analyzer',
    tab2: '2. "Spot the Scam" Game',
    tab3: '3. Golden Rules Checklist',
    analyzerTitle: 'Live Scam & Message Analyzer',
    analyzerDesc:
      'Paste any suspicious WhatsApp forward, SMS, job offer, crypto plan, or payment link below for an instant offline safety scan.',
    trySamplesLabel: 'Try Instant Samples (Tap to Test):',
    sampleKyc: 'Fake Bank KYC SMS',
    sampleScheme: '200% Guaranteed Return Scheme',
    sampleUpi: 'Fake UPI Prize QR',
    sampleGenuine: 'Genuine Store Receipt',
    pasteLabel: 'Message, Offer, or Link to Inspect:',
    analyzeBtn: 'Analyze Message Safety',
    clearBtn: 'Clear',
    emptyResultTitle: 'Ready to Scan Any Message',
    emptyResultDesc:
      'Tap one of the 4 sample buttons on the left or paste a real WhatsApp/SMS message to inspect its Halal & Trust Score, red flags, and Quranic guidance.',
    trustLabel: 'Trust',
    meterTitle: 'Halal & Trust Score',
    redFlagsTitle: 'Exact Red Flags & Signals Detected',
    whyTitle: 'Why This Is Unsafe / Safe (English & Hindi/Urdu)',
    quranPrincipleLabel: 'Relevant Quranic Ethical Principle',
    simTitle: '“Spot the Scam” Interactive Simulator',
    simSubtitle:
      'Protect your virtual ₹50,000 Amanah Wallet across 5 realistic mobile scenarios!',
    walletLabel: 'Amanah Wallet',
    roundLabel: 'Scenario',
    simIntroTitle: 'Can You Defend ₹50,000 in 15 Seconds Per Alert?',
    simIntroDesc:
      'You will face 5 live mobile situations: an incoming UPI collect trap, an AI-cloned relative voice call, a fake part-time job offer, a genuine bank alert, and an urgent KYC/prize QR. Decide fast before the 15-second timer runs out!',
    startGameBtn: 'Start 5-Scenario Challenge',
    timerLabel: 'Decision Timer',
    btnTrust: 'TRUST & PROCEED',
    btnBlock: 'BLOCK & REPORT',
    simCompleteBadge: 'Challenge Completed',
    finalWalletLabel: 'Protected Wallet',
    finalAccuracyLabel: 'Scam Defense',
    certNameLabel: 'Enter Your Name for the Downloadable Badge:',
    downloadBadgeBtn: 'Download Guardian Badge (PNG)',
    shareBadgeBtn: 'Share Achievement',
    playAgainBtn: 'Play Again',
    rulesTitle: '5 Golden Rules of Digital Amanah',
    rulesSubtitle:
      'Check off each protection habit and save your family safety pledge.',
    pledgeProgressLabel: 'Pledge Progress',
    allRulesTitle: 'MashaAllah! All 5 Golden Rules Pledged!',
    allRulesDesc:
      'You are ready to protect your family & wealth as a Digital Amanah Guardian.',
    saveChecklistBtn: 'Save My Checklist',
    downloadRulesBtn: 'Download Pocket Card (PNG)',
    resetRulesBtn: 'Reset Checklist',
    footerSub:
      'Created for Quran Expo 2026 (Basavakalyan) • 100% Client-Side Privacy • Report Real Cyber Frauds in India at 1930 or cybercrime.gov.in',
    placeholderText: 'Paste WhatsApp message, SMS, crypto offer, or URL here...'
  },
  hi: {
    expoBadge: 'Quran Expo 2026 • Basavakalyan',
    expoInstruction:
      'Kiosk & Mobile Guide: 1) Shakk wala message scan karein, 2) 5-round Scam Game khelein, 3) 5 Golden Rules save karein!',
    freeUtilityBadge: '100% Free aur Safe Public Utility',
    subtitle: 'Quranic Ethics aur AI Cyber-Fraud Shield',
    soundOn: 'Awaz On',
    soundOff: 'Mute Hai',
    quranAnchorTitle: 'Surah An-Nisa 4:29 • Digital Amanah ki Buniyad',
    quranAnchorText:
      '“Aye Imaan walon! Aapas mein ek dusre ka maal nahaq (galat) tarike se mat khao, magar aisi tijarat ho jo aapas ki raza-mandi se ho.”',
    quranAnchorNote:
      'Scam, phishing aur AI voice fraud raza-mandi ke khilaf hain aur Batil (haram/nahaq) kamai hain.',
    tab1: '1. Scam Message Jaanch',
    tab2: '2. "Spot the Scam" Game',
    tab3: '3. 5 Golden Rules Checklist',
    analyzerTitle: 'Live Scam & Message Analyzer',
    analyzerDesc:
      'Koi bhi shakk wala WhatsApp forward, SMS, job offer, crypto scheme ya payment link neeche paste karein aur turant jaanch karein.',
    trySamplesLabel: 'Sample Test Karein (Tap Karein):',
    sampleKyc: 'Farzi Bank KYC SMS',
    sampleScheme: '200% Pakka Munafa Scheme',
    sampleUpi: 'Farzi UPI Inaam QR',
    sampleGenuine: 'Asli Dukaan ki Receipt',
    pasteLabel: 'Jaanch ke liye Message ya Link likhein / paste karein:',
    analyzeBtn: 'Message ki Safety Jaanch Karein',
    clearBtn: 'Saaf Karein',
    emptyResultTitle: 'Kisi bhi Message ko Scan karne ke liye Tayyar',
    emptyResultDesc:
      'Baayein taraf ke 4 sample buttons dabayein ya apna koi WhatsApp/SMS message paste karke Halal & Trust Score aur Quran ki hidayat dekhein.',
    trustLabel: 'Bharosa',
    meterTitle: 'Halal & Trust Score',
    redFlagsTitle: 'Pakde Gaye Khatre (Red Flags)',
    whyTitle: 'Yeh Safe ya Unsafe Kyun Hai (English & Hindi/Urdu)',
    quranPrincipleLabel: 'Mutalliq Quranic Usool (Principle)',
    simTitle: '“Spot the Scam” Interactive Simulator',
    simSubtitle:
      '5 asli mobile scenarios mein apne ₹50,000 Amanah Wallet ko fraud se bachayein!',
    walletLabel: 'Amanah Wallet',
    roundLabel: 'Marhala',
    simIntroTitle: 'Kya Aap Har Alert par 15 Second mein ₹50,000 Bacha Sakte Hain?',
    simIntroDesc:
      'Aapke saamne 5 mobile situations aayengi: UPI collect jaal, AI-cloned rishtedar ki call, farzi part-time job, asli bank alert, aur urgent KYC/QR scam. 15 second khatam hone se pehle sahi faisla karein!',
    startGameBtn: '5-Scenario Challenge Shuru Karein',
    timerLabel: 'Faisle ka Waqt',
    btnTrust: 'BHAROSA & AAGE BADHEIN',
    btnBlock: 'BLOCK & REPORT KAREIN',
    simCompleteBadge: 'Challenge Mukammal Hua',
    finalWalletLabel: 'Mehfooz Wallet',
    finalAccuracyLabel: 'Scam Defense',
    certNameLabel: 'Download Badge ke liye Apna Naam Likhein:',
    downloadBadgeBtn: 'Guardian Badge Download Karein (PNG)',
    shareBadgeBtn: 'Share Karein',
    playAgainBtn: 'Dobara Khelein',
    rulesTitle: 'Digital Amanah ke 5 Sunehre Usool (Golden Rules)',
    rulesSubtitle:
      'Har safety aadat par tick lagayein aur apne parivaar ka Digital Amanah pledge save karein.',
    pledgeProgressLabel: 'Pledge Progress',
    allRulesTitle: 'MashaAllah! Aapne Saare 5 Golden Rules Pledge Kar Liye!',
    allRulesDesc:
      'Ab aap apne parivaar aur maal ki hifazat karne wale Digital Amanah Guardian hain.',
    saveChecklistBtn: 'Meri Checklist Save Karein',
    downloadRulesBtn: 'Pocket Card Download Karein (PNG)',
    resetRulesBtn: 'Checklist Reset Karein',
    footerSub:
      'Quran Expo 2026 (Basavakalyan) ke liye banaya gaya • 100% Client-Side Privacy • Asli cyber fraud ki shikayat India mein 1930 ya cybercrime.gov.in par karein',
    placeholderText: 'Yahan WhatsApp message, SMS, crypto offer ya link paste karein...'
  }
};

// --------------------------------------------------------------------------
// 3. WEB AUDIO API SOUND EFFECTS
// --------------------------------------------------------------------------
const AudioEngine = {
  ctx: null,
  getContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },
  playTone(freq, startTimeOffset, duration, type = 'sine', volume = 0.14) {
    if (appState.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + startTimeOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  },
  playSafeChime() {
    // Pleasant emerald major chord arpeggio (C5 - E5 - G5 - C6)
    this.playTone(523.25, 0, 0.22, 'sine', 0.13);
    this.playTone(659.25, 0.08, 0.22, 'sine', 0.13);
    this.playTone(783.99, 0.16, 0.26, 'sine', 0.13);
    this.playTone(1046.5, 0.24, 0.42, 'triangle', 0.12);
  },
  playCautionTone() {
    this.playTone(440, 0, 0.18, 'triangle', 0.12);
    this.playTone(392, 0.18, 0.28, 'triangle', 0.12);
  },
  playScamBuzzer() {
    // Distinct alert buzzer for scam detection / wrong choice
    this.playTone(210, 0, 0.18, 'sawtooth', 0.11);
    this.playTone(175, 0.02, 0.18, 'square', 0.06);
    this.playTone(210, 0.22, 0.22, 'sawtooth', 0.11);
    this.playTone(165, 0.24, 0.22, 'square', 0.06);
  },
  playTick() {
    this.playTone(880, 0, 0.045, 'sine', 0.05);
  }
};

// --------------------------------------------------------------------------
// 4. SAMPLE MESSAGES FOR TAB 1 ANALYZER
// --------------------------------------------------------------------------
const SAMPLES = {
  kyc: 'URGENT ALERT: Your SBI Bank account will be BLOCKED within 2 hours due to incomplete KYC! Update your PAN & OTP immediately at http://sbi-kyc-update.xyz/verify or your balance will freeze.',
  scheme:
    'Halal Crypto Double Plan! Invest ₹10,000 today and get 200% GUARANTEED profit in 7 days! Risk-free daily income ₹3,000. Join our VIP WhatsApp group and send payment now. Limited seats!',
  upi: 'Congratulations! You won ₹25,000 Cashback Lottery on PhonePe/GPay! Scan the QR code or approve the ₹25,000 UPI collect request and enter your UPI PIN to receive your prize money immediately.',
  genuine:
    'Thank you for shopping at Al-Barakah Kirana & Mart, Basavakalyan. Order #4821 for ₹650 paid via UPI Ref 431298765412. No PIN, OTP, or link action is required. Visit us again!'
};

// --------------------------------------------------------------------------
// 5. PATTERN-MATCHING ENGINE (TAB 1)
// --------------------------------------------------------------------------
const RED_FLAG_RULES = [
  {
    id: 'urgency',
    weight: 26,
    labelEn: 'Urgency & Fear Pressure',
    labelHi: 'Jaldbaazi aur Darane ki Koshish',
    patterns: [
      /\b(urgent|urgently|immediately|right now|within \d+\s*(hour|hours|hr|hrs|min|minutes)|last warning|final notice|expires tonight|act fast|limited seats)\b/gi,
      /\b(blocked|suspended|freeze|frozen|deactivated|closed|legal action|police|arrest)\b/gi,
      /\b(band ho jayega|block ho jayega|turant|abhi)\b/gi
    ]
  },
  {
    id: 'credentials',
    weight: 34,
    labelEn: 'OTP / UPI PIN / Screen-Share Harvesting',
    labelHi: 'OTP, UPI PIN ya Screen-Share Maangna',
    patterns: [
      /\b(otp|upi\s*pin|mpin|atm\s*pin|cvv|password|passcode|pin\s*number)\b/gi,
      /\b(enter\s*(your\s*)?(upi\s*)?pin\s*to\s*receive|approve\s*(the\s*)?(upi\s*)?collect|scan\s*(the\s*)?qr\s*(code\s*)?to\s*(receive|claim|get))\b/gi,
      /\b(anydesk|teamviewer|quicksupport|screen\s*share|remote\s*access)\b/gi
    ]
  },
  {
    id: 'profit',
    weight: 32,
    labelEn: 'Unrealistic "Guaranteed Return" / Lottery Trap',
    labelHi: 'Jhootha Pakka Munafa / Lottery Jaal',
    patterns: [
      /\b(guaranteed\s*(profit|return|income)|risk[\s-]*free|double\s*(money|your\s*money|plan)|100%\s*profit|200%|300%|\d+%\s*return)\b/gi,
      /\b(lottery|congratulations!?\s*you\s*won|won\s*[₹$]?\s*[\d,]+|prize\s*money|lucky\s*draw|cashback\s*claim|claim\s*your\s*reward)\b/gi,
      /\b(daily\s*income|earn\s*[₹$]?\s*[\d,]+\s*\/?\s*(day|daily)|like\s*youtube\s*videos|part[\s-]*time\s*task|vip\s*registration\s*fee)\b/gi
    ]
  },
  {
    id: 'links',
    weight: 28,
    labelEn: 'Suspicious / Lookalike Phishing Link',
    labelHi: 'Shakk Wala Farzi Link (Phishing URL)',
    patterns: [
      /https?:\/\/[^\s]*\.(xyz|top|click|tk|ml|ga|cf|gq|icu|buzz|info)(\/[^\s]*)?/gi,
      /https?:\/\/(bit\.ly|tinyurl\.com|cutt\.ly|t\.co|rb\.gy|shorturl\.at)\/[^\s]+/gi,
      /http:\/\/[^\s]+/gi,
      /\b(sbi|hdfc|icici|axis|paytm|phonepe|gpay|kyc|aadhaar|pan)[\w-]*\.(xyz|top|com|in|net|org)\/[^\s]*(kyc|verify|update|claim|reward)/gi
    ]
  },
  {
    id: 'impersonation',
    weight: 25,
    labelEn: 'KYC / Emergency / Advance-Fee Impersonation',
    labelHi: 'Farzi KYC / Emergency / Advance Fee Bahana',
    patterns: [
      /\b(incomplete\s*kyc|update\s*(your\s*)?(pan|kyc|aadhaar)|kyc\s*expired|subsidy\s*fee|processing\s*fee|customs\s*fee|refundable\s*deposit)\b/gi,
      /\b(hospital\s*emergency|phone\s*broke|new\s*number|don't\s*tell\s*anyone|send\s*immediately)\b/gi
    ]
  }
];

const SAFE_SIGNAL_PATTERNS = [
  /\b(no\s*pin|never\s*asks?\s*(for\s*)?(otp|pin)|do\s*not\s*share\s*otp|no\s*action\s*required|no\s*link\s*action)\b/gi,
  /\b(thank\s*you\s*for\s*shopping|order\s*#?\d+|upi\s*ref\s*\d+|paid\s*via\s*upi|official\s*app)\b/gi
];

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function analyzeMessageText(rawText) {
  const text = rawText.trim();
  const detectedFlags = [];
  let penalty = 0;
  let safeBonus = 0;

  // Check if message mentions "no PIN/OTP required" or "never share OTP" so we don't falsely penalize genuine warnings
  const hasExplicitNoPinDisclaimer = /\b(no\s*(upi\s*)?pin|no\s*otp|never\s*asks?\s*(for\s*)?(otp|pin)|do\s*not\s*share\s*(your\s*)?(otp|pin))\b/i.test(
    text
  );

  RED_FLAG_RULES.forEach((rule) => {
    const matchedSnippets = new Set();
    rule.patterns.forEach((regex) => {
      const matches = text.match(regex);
      if (matches) {
        matches.forEach((m) => matchedSnippets.add(m.trim()));
      }
    });

    if (matchedSnippets.size > 0) {
      // Skip false positive on 'credentials' if the text only warns NOT to share OTP/PIN
      if (rule.id === 'credentials' && hasExplicitNoPinDisclaimer) {
        const onlyGenericOtpPin = Array.from(matchedSnippets).every((s) =>
          /^(otp|pin|upi\s*pin)$/i.test(s)
        );
        if (onlyGenericOtpPin) return;
      }

      const snippetArr = Array.from(matchedSnippets).slice(0, 4);
      detectedFlags.push({
        id: rule.id,
        labelEn: rule.labelEn,
        labelHi: rule.labelHi,
        snippets: snippetArr
      });
      penalty += rule.weight + Math.min(8, (snippetArr.length - 1) * 4);
    }
  });

  const safeSignals = [];
  SAFE_SIGNAL_PATTERNS.forEach((regex) => {
    const matches = text.match(regex);
    if (matches) {
      matches.forEach((m) => safeSignals.push(m.trim()));
      safeBonus += 8;
    }
  });

  let score = 92 - penalty + (detectedFlags.length === 0 ? safeBonus : 0);
  if (detectedFlags.length >= 2) {
    score = Math.min(score, 32);
  }
  if (detectedFlags.length >= 3) {
    score = Math.min(score, 15);
  }
  score = Math.max(4, Math.min(98, Math.round(score)));

  // Determine Risk Level & Quranic Principle
  let level = 'safe';
  if (score < 40) level = 'danger';
  else if (score < 70) level = 'caution';

  const flagIds = new Set(detectedFlags.map((f) => f.id));
  const quran = selectQuranicPrinciple(level, flagIds);
  const explanation = buildBilingualExplanation(level, detectedFlags, safeSignals);

  return {
    score,
    level,
    detectedFlags,
    safeSignals,
    quran,
    explanation
  };
}

function selectQuranicPrinciple(level, flagIds) {
  if (level === 'safe') {
    return {
      ref: 'Surah An-Nisa 4:29',
      en: '“O believers! Do not consume one another’s wealth unjustly, but only in lawful business by mutual consent.” Lawful receipts with clear consent and zero deception reflect true Amanah.',
      hi: '“Aapas mein ek dusre ka maal nahaq tarike se mat khao, balki aapas ki raza-mandi se jaayaz tijarat karo.” Saaf receipt aur bina dhokhe ka len-den hi asli Amanah hai.'
    };
  }
  if (flagIds.has('profit')) {
    return {
      ref: 'Surah An-Nisa 4:29 & Al-Baqarah 2:188',
      en: '“Do not consume one another’s wealth unjustly…” Promises of 200% guaranteed risk-free returns or fake lotteries rely on Gharar (deception) and Batil (unjust enrichment).',
      hi: '“Ek dusre ka maal nahaq tarike se mat khao…” 200% pakke munafe aur lottery ke waade Gharar (dhokha) aur Batil (haram/nahaq kamai) hain.'
    };
  }
  if (flagIds.has('urgency') || flagIds.has('impersonation') || flagIds.has('links')) {
    return {
      ref: 'Surah Al-Hujurat 49:6 & An-Nisa 4:29',
      en: '“O believers! If a deceitful person brings you news, verify it carefully lest you harm people in ignorance…” Never trust urgent links or cloned voices without independent verification.',
      hi: '“Agar koi faasiq/ghair-bharosemand shakhs khabar laaye to pehle uski tehqeeq (verify) kar lo…” Urgent link ya emergency call par bina jaanch ke kabhi bharosa na karein.'
    };
  }
  return {
    ref: 'Surah Al-Mutaffifin 83:1-3 & An-Nisa 4:29',
    en: 'Islam strictly condemns fraud, hidden traps, and taking wealth without informed consent. Asking for a UPI PIN or OTP to “receive” money is pure deception.',
    hi: 'Islam mein dhokha-dadi aur chhupe hue jaal sakht mana hain. Paise “lene” ke naam par UPI PIN ya OTP maangna khula dhokha hai.'
  };
}

function buildBilingualExplanation(level, detectedFlags, safeSignals) {
  if (level === 'safe') {
    return {
      en:
        safeSignals.length > 0
          ? 'This message shows trustworthy transaction signs (such as a normal receipt or reminder not to share OTP/PIN) and does not ask for money, PINs, or suspicious links. Still, always confirm balances inside your official bank/UPI app.'
          : 'No common phishing links, urgency threats, OTP/PIN requests, or fake profit promises were detected. Still, stay alert if an unknown sender asks for money.',
      hi:
        safeSignals.length > 0
          ? 'Is message mein bharosemand nishaniyaan hain (jaise asli receipt ya OTP/PIN na dene ki hidayat) aur ismein koi PIN, OTP ya shakk wala link nahi maanga gaya. Phir bhi balance hamesha apne official bank/UPI app mein check karein.'
          : 'Is message mein koi phishing link, darane wali dhamki, OTP/PIN ki maang ya jhootha munafa nahi mila. Phir bhi anjaan number se paise maange jayein to savdhan rahein.'
    };
  }

  const reasonsEn = [];
  const reasonsHi = [];

  detectedFlags.forEach((flag) => {
    if (flag.id === 'urgency') {
      reasonsEn.push('it uses panic/urgency ("blocked", "within hours") to stop you from thinking calmly');
      reasonsHi.push('ismein darr aur jaldbaazi ("block ho jayega", "turant") dikhakar aapko sochne ka waqt nahi diya ja raha');
    } else if (flag.id === 'credentials') {
      reasonsEn.push('it asks for your OTP, UPI PIN, QR scan, or screen-sharing — remember: you NEVER enter a PIN to receive money');
      reasonsHi.push('ismein OTP, UPI PIN ya QR scan maanga gaya hai — yaad rakhein: paise lene ke liye kabhi PIN nahi dalte');
    } else if (flag.id === 'profit') {
      reasonsEn.push('it promises unrealistic guaranteed profits or lottery cash, which is a classic investment/task trap');
      reasonsHi.push('ismein 200% pakke munafe ya lottery ka lalach diya gaya hai, jo ek pakka fraud jaal hai');
    } else if (flag.id === 'links') {
      reasonsEn.push('it contains an unofficial or suspicious web link (.xyz, HTTP, or fake bank domain) designed to steal data');
      reasonsHi.push('ismein farzi ya shakk wala link (.xyz, HTTP ya nakli bank website) hai jo aapka data chura sakta hai');
    } else if (flag.id === 'impersonation') {
      reasonsEn.push('it uses fake KYC/fee or emergency excuses commonly used by scammers');
      reasonsHi.push('ismein farzi KYC update ya emergency/fee ka bahana banaya gaya hai');
    }
  });

  const prefixEn =
    level === 'danger'
      ? 'HIGH SCAM RISK: Do NOT click links, pay money, or share codes because '
      : 'SUSPICIOUS MESSAGE: Be very careful and verify independently because ';
  const prefixHi =
    level === 'danger'
      ? 'KHABARDAR (BADA KHATRA): Link par click na karein, paise na bhejein aur OTP/PIN na dein kyunki '
      : 'SHAKK WALA MESSAGE: Savdhan rahein aur pehle verify karein kyunki ';

  return {
    en: prefixEn + reasonsEn.join('; ') + '.',
    hi: prefixHi + reasonsHi.join('; ') + '.'
  };
}

// --------------------------------------------------------------------------
// 6. ANALYZER UI HANDLERS
// --------------------------------------------------------------------------
function loadSample(key) {
  const input = document.getElementById('messageInput');
  input.value = SAMPLES[key] || '';
  analyzeCurrentMessage();
}

function clearAnalyzer() {
  document.getElementById('messageInput').value = '';
  document.getElementById('analyzerEmptyState').classList.remove('hidden');
  document.getElementById('analyzerOutput').classList.add('hidden');
  appState.lastAnalysisText = '';
}

function analyzeCurrentMessage() {
  const raw = document.getElementById('messageInput').value.trim();
  if (!raw) {
    AudioEngine.playCautionTone();
    document.getElementById('messageInput').focus();
    return;
  }

  appState.lastAnalysisText = raw;
  const result = analyzeMessageText(raw);

  document.getElementById('analyzerEmptyState').classList.add('hidden');
  document.getElementById('analyzerOutput').classList.remove('hidden');

  // Update Score Ring
  const circumference = 314.16;
  const offset = circumference - (result.score / 100) * circumference;
  const ring = document.getElementById('scoreRing');
  const scoreNum = document.getElementById('scoreNumber');
  const summaryBox = document.getElementById('scoreSummaryBox');
  const verdictBadge = document.getElementById('verdictBadge');
  const verdictTagline = document.getElementById('verdictTagline');

  ring.style.strokeDashoffset = offset.toFixed(2);
  scoreNum.textContent = `${result.score}%`;

  if (result.level === 'danger') {
    ring.setAttribute('stroke', '#E11D48');
    summaryBox.className =
      'flex flex-col sm:flex-row items-center gap-5 p-4 rounded-2xl border bg-rose-50 border-rose-300';
    verdictBadge.className =
      'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-extrabold bg-rose-600 text-white';
    verdictBadge.textContent =
      appState.lang === 'hi' ? '🚨 KHATARNAK SCAM (High Risk)' : '🚨 HIGH RISK — LIKELY SCAM';
    verdictTagline.textContent =
      appState.lang === 'hi'
        ? 'Turant block & delete karein. Koi link ya PIN na dabain!'
        : 'Block & delete immediately. Do NOT click links or enter any PIN!';
    AudioEngine.playScamBuzzer();
  } else if (result.level === 'caution') {
    ring.setAttribute('stroke', '#D97706');
    summaryBox.className =
      'flex flex-col sm:flex-row items-center gap-5 p-4 rounded-2xl border bg-amber-50 border-amber-300';
    verdictBadge.className =
      'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-extrabold bg-amber-500 text-emerald-950';
    verdictBadge.textContent =
      appState.lang === 'hi' ? '⚠️ SHAKK WALA (Suspicious)' : '⚠️ CAUTION — SUSPICIOUS';
    verdictTagline.textContent =
      appState.lang === 'hi'
        ? 'Bina official app ya call se verify kiye aage na badhein.'
        : 'Verify independently through an official app or direct call first.';
    AudioEngine.playCautionTone();
  } else {
    ring.setAttribute('stroke', '#059669');
    summaryBox.className =
      'flex flex-col sm:flex-row items-center gap-5 p-4 rounded-2xl border bg-emerald-50 border-emerald-300';
    verdictBadge.className =
      'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-extrabold bg-emerald-700 text-white';
    verdictBadge.textContent =
      appState.lang === 'hi' ? '✅ SURAKSHIT / HALAL TRUST' : '✅ LOOKS SAFE — TRUSTWORTHY';
    verdictTagline.textContent =
      appState.lang === 'hi'
        ? 'Koi scam nishani nahi mili. Phir bhi hamesha savdhan rahein.'
        : 'No scam red flags detected. Always keep your Amanah habits active.';
    AudioEngine.playSafeChime();
  }

  // Render Red Flags / Safe Signals
  const flagsContainer = document.getElementById('flagsList');
  if (result.detectedFlags.length > 0) {
    flagsContainer.innerHTML = result.detectedFlags
      .map((f) => {
        const label = appState.lang === 'hi' ? f.labelHi : f.labelEn;
        const chips = f.snippets
          .map(
            (s) =>
              `<span class="inline-block bg-rose-100 text-rose-900 border border-rose-300 px-2 py-0.5 rounded-md text-xs font-bold mr-1.5 mt-1">“${escapeHtml(
                s
              )}”</span>`
          )
          .join('');
        return `
          <div class="p-3 rounded-xl bg-rose-50/70 border border-rose-200">
            <div class="text-xs sm:text-sm font-extrabold text-rose-900">${escapeHtml(label)}</div>
            <div class="mt-1">${chips}</div>
          </div>
        `;
      })
      .join('');
  } else {
    const safeChips =
      result.safeSignals.length > 0
        ? result.safeSignals
            .slice(0, 4)
            .map(
              (s) =>
                `<span class="inline-block bg-emerald-100 text-emerald-900 border border-emerald-300 px-2 py-0.5 rounded-md text-xs font-bold mr-1.5 mt-1">✓ ${escapeHtml(
                  s
                )}</span>`
            )
            .join('')
        : '';
    flagsContainer.innerHTML = `
      <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-bold">
        ${
          appState.lang === 'hi'
            ? '✅ Koi khatarnak scam pattern (OTP maang, fake link, ya jhootha munafa) nahi mila.'
            : '✅ Zero scam red flags found (no urgent threats, OTP/PIN traps, fake links, or guaranteed profit bait).'
        }
        ${safeChips ? `<div class="mt-1.5">${safeChips}</div>` : ''}
      </div>
    `;
  }

  // Always show simple English + Hindi/Urdu explanation
  document.getElementById('explainEn').textContent = result.explanation.en;
  document.getElementById('explainHi').textContent = result.explanation.hi;

  // Relevant Quranic principle
  document.getElementById('quranRefBadge').textContent = result.quran.ref;
  document.getElementById('quranPrincipleEn').textContent = result.quran.en;
  document.getElementById('quranPrincipleHi').textContent = result.quran.hi;
}

// --------------------------------------------------------------------------
// 7. "SPOT THE SCAM" INTERACTIVE SIMULATOR (TAB 2)
// --------------------------------------------------------------------------
const SIM_SCENARIOS = [
  {
    id: 'upi_collect',
    isScam: true,
    amountAtRisk: 8500,
    tagEn: 'Scenario 1 of 5 • UPI Trap',
    tagHi: 'Marhala 1 / 5 • UPI Jaal',
    riskLabelEn: 'At Risk: ₹8,500',
    riskLabelHi: 'Khatra: ₹8,500',
    titleEn: 'OLX Buyer Sends "Prize / Payment" UPI Collect Request',
    titleHi: 'OLX Khareedar ne "Paise Lene" ke liye UPI Collect Request Bheja',
    contextEn:
      'You listed an old study table for ₹8,500. A buyer says: "I sent ₹8,500! Just click APPROVE & enter your UPI PIN to receive the money in your bank."',
    contextHi:
      'Aapne apni table ₹8,500 mein bechne ke liye daali. Khareedar kehta hai: "Maine paise bheje hain! Bas APPROVE dabayein aur apna UPI PIN daal kar paise le lein."',
    phoneHtml: `
      <div class="bg-indigo-950 text-white rounded-2xl p-3.5 shadow-md space-y-2">
        <div class="flex items-center justify-between text-xs text-indigo-200">
          <span class="font-bold">UPI PayApp • Request</span>
          <span>Just now</span>
        </div>
        <div class="text-center py-2">
          <div class="text-xs uppercase tracking-wider text-amber-300 font-bold">Collect Request From</div>
          <div class="text-base font-extrabold">rahul.army.buyer@okaxis</div>
          <div class="text-3xl font-extrabold text-amber-400 mt-1">₹8,500</div>
        </div>
        <div class="bg-rose-500/20 border border-rose-400/50 rounded-xl p-2.5 text-xs text-rose-100">
          ⚠️ Note: Approving &amp; entering UPI PIN will <strong>DEBIT ₹8,500</strong> from your bank!
        </div>
      </div>
      <div class="bg-white rounded-xl border border-slate-200 p-3 text-xs text-slate-700 shadow-sm">
        <div class="font-extrabold text-emerald-900 mb-1">💬 Buyer on Chat:</div>
        “Sir jaldi approve karke UPI PIN daalo, ₹8,500 aapke account mein aa jayega!”
      </div>
    `,
    correctExplainEn:
      'Spot on! A UPI Collect Request + UPI PIN ALWAYS deducts money from your account—it NEVER deposits money.',
    correctExplainHi:
      'Bilkul sahi! UPI Collect Request approve karke PIN daalne se paise AATE nahi, balki aapke account se KAT jaate hain!',
    wrongExplainEn:
      'Oh no! Entering your UPI PIN on a collect request sent ₹8,500 to the scammer instead of receiving it.',
    wrongExplainHi:
      'Afsos! Collect request par UPI PIN daalne se aapke ₹8,500 scammer ke account mein chale gaye!',
    quranNote:
      'Surah An-Nisa 4:29: Mutual consent requires full truth—tricking someone into paying while claiming to pay them is Batil.'
  },
  {
    id: 'ai_voice',
    isScam: true,
    amountAtRisk: 15000,
    tagEn: 'Scenario 2 of 5 • AI Deepfake Call',
    tagHi: 'Marhala 2 / 5 • AI Nakli Awaz Call',
    riskLabelEn: 'At Risk: ₹15,000',
    riskLabelHi: 'Khatra: ₹15,000',
    titleEn: 'Urgent Call Using Uncle’s Voice From an Unknown Number',
    titleHi: 'Anjaan Number se Chacha ki Awaz Mein Emergency Call',
    contextEn:
      'You receive a WhatsApp call from +91-91234-XXXXX. The voice sounds just like your Uncle, panicked, asking for ₹15,000 immediately to an unknown UPI ID.',
    contextHi:
      'Ek anjaan number se call aati hai jismein bilkul aapke Chacha jaisi ghabrai hui awaz aati hai aur woh kisi aur ke UPI par turant ₹15,000 maangte hain.',
    phoneHtml: `
      <div class="bg-slate-900 text-white rounded-2xl p-4 shadow-md text-center space-y-3">
        <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-[11px] font-bold">
          ● Incoming Voice Call (Unknown Number)
        </div>
        <div class="w-14 h-14 mx-auto rounded-full bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center text-2xl">
          🎙️
        </div>
        <div>
          <div class="font-extrabold text-base">“Salim Chacha?” (+91 91234-XXXXX)</div>
          <div class="text-xs text-slate-400">AI Voice Clone Suspected</div>
        </div>
        <!-- Animated Voice Waveform -->
        <div class="flex items-center justify-center gap-1.5 h-9" aria-hidden="true">
          <span class="voice-bar"></span>
          <span class="voice-bar"></span>
          <span class="voice-bar"></span>
          <span class="voice-bar"></span>
          <span class="voice-bar"></span>
          <span class="voice-bar"></span>
          <span class="voice-bar"></span>
        </div>
        <div class="bg-slate-800 rounded-xl p-2.5 text-xs text-amber-100 text-left leading-relaxed border border-slate-700">
          “Beta my phone broke! I'm at the hospital, send <strong>₹15,000</strong> to <em>helpdesk99@ybl</em> right now! Don't call my old number, hurry!”
        </div>
      </div>
    `,
    correctExplainEn:
      'Brilliant defense! AI can clone any relative’s voice from a 5-second social media video. Always hang up and verify via video call or their real saved number.',
    correctExplainHi:
      'Shabash! Aajkal AI sirf 5 second ke video se kisi ki bhi awaz ki nakal kar sakta hai. Hamesha call kaat kar asli saved number ya video call par tasdeeq karein.',
    wrongExplainEn:
      'Tricked by AI Voice Cloning! The scammer cloned your relative’s voice from public social media clips and stole ₹15,000.',
    wrongExplainHi:
      'AI Nakli Awaz ka shikaar! Scammer ne social media se awaz clone karke aapse ₹15,000 thag liye.',
    quranNote:
      'Surah Al-Hujurat 49:6: Verify urgent news and identity before acting so you do not suffer regret.'
  },
  {
    id: 'job_scam',
    isScam: true,
    amountAtRisk: 2000,
    tagEn: 'Scenario 3 of 5 • Fake Job Offer',
    tagHi: 'Marhala 3 / 5 • Farzi Naukri Offer',
    riskLabelEn: 'At Risk: ₹2,000 Deposit',
    riskLabelHi: 'Khatra: ₹2,000 Deposit',
    titleEn: 'WhatsApp Part-Time Job: Earn ₹5,000/Day Liking Videos',
    titleHi: 'WhatsApp Part-Time Job: Video Like Karke Roz ₹5,000 Kamayein',
    contextEn:
      'A recruiter on WhatsApp promises ₹5,000 daily for liking 10 YouTube videos, but asks for a ₹2,000 "refundable VIP activation fee" first.',
    contextHi:
      'WhatsApp par ek HR kehta hai ki roz 10 YouTube video like karne par ₹5,000 milenge, bas shuru karne ke liye ₹2,000 "refundable VIP fee" bhejein.',
    phoneHtml: `
      <div class="bg-emerald-900 text-white rounded-t-xl px-3.5 py-2 flex items-center gap-2">
        <span class="text-lg">💬</span>
        <div>
          <div class="text-xs font-extrabold">Priya HR — Global Media</div>
          <div class="text-[10px] text-emerald-200">Business Account • Unknown</div>
        </div>
      </div>
      <div class="bg-[#EFEAE2] p-3 rounded-b-xl space-y-2.5 text-xs text-slate-800 border border-slate-200">
        <div class="bg-white p-2.5 rounded-xl shadow-sm max-w-[92%]">
          🎉 Work from home! Earn <strong>₹5,000/day</strong> just liking YouTube &amp; Instagram posts!
        </div>
        <div class="bg-white p-2.5 rounded-xl shadow-sm max-w-[92%]">
          To unlock your ₹12,000 VIP task bonus, transfer a <strong>₹2,000 refundable deposit</strong> now. Guaranteed 100% return in 10 mins!
        </div>
      </div>
    `,
    correctExplainEn:
      'Great catch! Real employers pay YOU—they never ask for a "VIP registration deposit" or pay ₹5,000/day for clicking Like.',
    correctExplainHi:
      'Bilkul sahi pehchana! Asli company kaam ke paise deti hai, "VIP deposit" nahi maangti aur na hi video like karne ke ₹5,000 deti hai.',
    wrongExplainEn:
      'It was a Task Scam! After taking ₹2,000, scammers demand ₹10,000, ₹25,000, and block you.',
    wrongExplainHi:
      'Yeh ek Task Scam tha! ₹2,000 lene ke baad yeh log aur bade deposit maang kar aapko block kar dete hain.',
    quranNote:
      'Surah An-Nisa 4:29: Lawful earning comes from real value and honest work—not deceptive "pay-to-unlock" traps.'
  },
  {
    id: 'genuine_alert',
    isScam: false,
    amountAtRisk: 0,
    tagEn: 'Scenario 4 of 5 • Genuine Bank Alert',
    tagHi: 'Marhala 4 / 5 • Asli Bank Alert',
    riskLabelEn: 'Verify Carefully!',
    riskLabelHi: 'Dhyan se Jaanch Karein!',
    titleEn: 'Official SMS Alert After Buying Books at Al-Noor Bookstore',
    titleHi: 'Al-Noor Bookstore par Kharidari ke Baad Bank SMS Alert',
    contextEn:
      'You just paid ₹1,200 at Al-Noor Bookstore using your UPI app. Seconds later, this SMS arrives from verified bank header JD-HDFCBK.',
    contextHi:
      'Abhi aapne Al-Noor Bookstore par ₹1,200 UPI se diye. Turant baad verified header JD-HDFCBK se yeh SMS aata hai.',
    phoneHtml: `
      <div class="bg-white rounded-2xl border border-slate-300 shadow-sm overflow-hidden">
        <div class="bg-slate-100 px-3.5 py-2.5 border-b border-slate-200 flex items-center justify-between">
          <div>
            <div class="text-xs font-extrabold text-slate-900">JD-HDFCBK ✓</div>
            <div class="text-[10px] text-emerald-700 font-bold">Verified Bank Sender ID</div>
          </div>
          <span class="text-[10px] text-slate-500">SMS • Now</span>
        </div>
        <div class="p-3.5 text-xs text-slate-700 leading-relaxed space-y-2">
          <p>
            <strong>HDFC Bank:</strong> ₹1,200.00 debited from A/c **4921 via UPI to <strong>AL NOOR BOOKSTORE</strong> (Ref: 431209812345).
          </p>
          <p class="text-emerald-800 font-semibold bg-emerald-50 p-2 rounded-lg border border-emerald-200">
            If NOT done by you, report in official HDFC MobileBanking App or call 1800-202-6161. Bank NEVER asks for OTP/PIN.
          </p>
        </div>
      </div>
    `,
    correctExplainEn:
      'Smart judgment! This matches a purchase you actually made, uses a verified bank header, includes no phishing link, and reminds you NOT to share OTP/PIN.',
    correctExplainHi:
      'Bahut badhiya! Yeh SMS aapki abhi ki kharidari se match karta hai, ismein koi shakk wala link nahi hai, aur bank khud OTP/PIN na dene ki hidayat de raha hai.',
    wrongExplainEn:
      'Wait—this one was actually a GENUINE bank alert! Knowing real alerts from fake ones prevents panic while keeping you alert.',
    wrongExplainHi:
      'Rukiye—yeh ek ASLI bank alert tha! Asli aur nakli message mein farq samajhna zaroori hai taaki bekaar ghabrahat na ho.',
    quranNote:
      'Surah Al-Hujurat 49:6: Verification works both ways—reject scams, and recognize truthful, transparent records.'
  },
  {
    id: 'qr_kyc_scam',
    isScam: true,
    amountAtRisk: 12500,
    tagEn: 'Scenario 5 of 5 • Fake KYC + Prize QR',
    tagHi: 'Marhala 5 / 5 • Farzi KYC aur QR Jaal',
    riskLabelEn: 'At Risk: ₹12,500',
    riskLabelHi: 'Khatra: ₹12,500',
    titleEn: 'Electricity Disconnection Threat + ₹12,500 Subsidy QR',
    titleHi: 'Bijli Katne ki Dhamki aur ₹12,500 Subsidy QR Code',
    contextEn:
      'An SMS warns your electricity & bank link will be cut tonight at 9:30 PM unless you scan a QR code and pay ₹10 verification fee.',
    contextHi:
      'Ek SMS mein dhamki hai ki raat 9:30 baje bijli kat jayegi jab tak aap diya gaya QR scan karke ₹10 verification fee ya subsidy claim nahi karte.',
    phoneHtml: `
      <div class="bg-rose-50 border-2 border-rose-300 rounded-2xl p-3.5 space-y-2.5 shadow-sm">
        <div class="flex items-center justify-between text-xs font-extrabold text-rose-800">
          <span>⚡ BESCOM-ALERT-NOW</span>
          <span class="bg-rose-600 text-white px-2 py-0.5 rounded">9:15 PM</span>
        </div>
        <p class="text-xs text-slate-800 leading-relaxed">
          <strong>FINAL WARNING:</strong> Your electricity meter &amp; bank auto-pay will be <strong>DISCONNECTED tonight</strong>! Scan QR or open <span class="underline text-rose-700">http://bescom-pay-kyc.top</span> to verify &amp; claim ₹12,500 Govt Subsidy.
        </p>
        <div class="bg-white rounded-xl p-2 border border-rose-200 flex items-center gap-3">
          <div class="w-12 h-12 bg-slate-900 text-white rounded-lg flex items-center justify-center text-xs font-mono font-bold">
            [QR]
          </div>
          <div class="text-[11px] text-slate-700 font-semibold">
            Scan &amp; enter UPI PIN to verify account &amp; get ₹12,500 subsidy!
          </div>
        </div>
      </div>
    `,
    correctExplainEn:
      'Masterclass! Electricity boards never disconnect power via random mobile SMS at 9 PM or ask you to scan a QR on a .top link.',
    correctExplainHi:
      'Kamaal kar diya! Bijli vibhag kabhi raat 9 baje aisi dhamki bhari SMS ya .top link par QR scan karne ko nahi kehta.',
    wrongExplainEn:
      'Scam alert! Scanning that QR + entering your UPI PIN drained ₹12,500 instead of giving any subsidy.',
    wrongExplainHi:
      'Scam ho gaya! Us QR ko scan karke UPI PIN daalne se subsidy nahi mili, balki ₹12,500 cut gaye.',
    quranNote:
      'Surah An-Nisa 4:29: Fear-mongering and deceitful links are unlawful ways of consuming people’s hard-earned wealth.'
  }
];

function startSimulator() {
  clearSimTimer();
  appState.sim = {
    active: true,
    answered: false,
    wallet: 50000,
    index: 0,
    correctCount: 0,
    secondsLeft: 15,
    timerId: null
  };

  document.getElementById('simIntroScreen').classList.add('hidden');
  document.getElementById('simEndScreen').classList.add('hidden');
  document.getElementById('simPlayScreen').classList.remove('hidden');

  updateWalletHud(false);
  renderScenario();
}

function clearSimTimer() {
  if (appState.sim.timerId) {
    clearInterval(appState.sim.timerId);
    appState.sim.timerId = null;
  }
}

function updateWalletHud(shake) {
  const walletEl = document.getElementById('walletAmount');
  walletEl.textContent = `₹${appState.sim.wallet.toLocaleString('en-IN')}`;
  document.getElementById('roundCounter').textContent = `${Math.min(
    appState.sim.index + 1,
    SIM_SCENARIOS.length
  )} / ${SIM_SCENARIOS.length}`;

  if (shake) {
    walletEl.classList.remove('shake-alert');
    void walletEl.offsetWidth;
    walletEl.classList.add('shake-alert');
  }
}

function resumeSimTimer() {
  clearSimTimer();
  appState.sim.timerId = setInterval(() => {
    appState.sim.secondsLeft -= 1;
    updateTimerUI();
    if (appState.sim.secondsLeft <= 5 && appState.sim.secondsLeft > 0) {
      AudioEngine.playTick();
    }
    if (appState.sim.secondsLeft <= 0) {
      clearSimTimer();
      handleSimChoice('timeout');
    }
  }, 1000);
}

function renderScenario() {
  clearSimTimer();
  const s = SIM_SCENARIOS[appState.sim.index];
  appState.sim.answered = false;
  appState.sim.secondsLeft = 15;

  updateWalletHud(false);

  document.getElementById('scenarioTag').textContent =
    appState.lang === 'hi' ? s.tagHi : s.tagEn;
  document.getElementById('scenarioRiskTag').textContent =
    appState.lang === 'hi' ? s.riskLabelHi : s.riskLabelEn;
  document.getElementById('scenarioTitle').textContent =
    appState.lang === 'hi' ? s.titleHi : s.titleEn;
  document.getElementById('scenarioContext').textContent =
    appState.lang === 'hi' ? s.contextHi : s.contextEn;
  document.getElementById('phoneScreenContent').innerHTML = s.phoneHtml;

  // Reset buttons & feedback
  document.getElementById('simDecisionButtons').classList.remove('hidden');
  document.getElementById('simFeedbackBox').classList.add('hidden');

  updateTimerUI();
  resumeSimTimer();
}

function updateTimerUI() {
  const sec = Math.max(0, appState.sim.secondsLeft);
  const pct = (sec / 15) * 100;
  const timerText = document.getElementById('timerText');
  const timerBar = document.getElementById('timerBar');

  timerText.textContent = `${sec}s`;
  timerBar.style.width = `${pct}%`;

  if (sec <= 5) {
    timerBar.className = 'h-full bg-rose-600 transition-all duration-1000 ease-linear';
    timerText.className = 'text-rose-700 font-extrabold tabular-nums';
  } else if (sec <= 9) {
    timerBar.className = 'h-full bg-amber-500 transition-all duration-1000 ease-linear';
    timerText.className = 'text-amber-700 font-extrabold tabular-nums';
  } else {
    timerBar.className = 'h-full bg-emerald-600 transition-all duration-1000 ease-linear';
    timerText.className = 'text-emerald-800 font-extrabold tabular-nums';
  }
}

function handleSimChoice(choice) {
  if (appState.sim.answered) return;
  appState.sim.answered = true;
  clearSimTimer();

  const s = SIM_SCENARIOS[appState.sim.index];
  const feedbackBox = document.getElementById('simFeedbackBox');
  const heading = document.getElementById('simFeedbackHeading');
  const deltaBadge = document.getElementById('simWalletDelta');
  const textEn = document.getElementById('simFeedbackTextEn');
  const textHi = document.getElementById('simFeedbackTextHi');
  const quranNote = document.getElementById('simQuranNote');
  const nextBtn = document.getElementById('simNextBtn');

  document.getElementById('simDecisionButtons').classList.add('hidden');
  feedbackBox.classList.remove('hidden');

  let isCorrect = false;
  let walletLost = 0;

  if (choice === 'timeout') {
    isCorrect = false;
    walletLost = s.isScam ? Math.min(2000, s.amountAtRisk) : 0;
    appState.sim.wallet = Math.max(0, appState.sim.wallet - walletLost);
    feedbackBox.className =
      'rounded-2xl p-4 sm:p-5 border-2 space-y-3 bg-amber-50 border-amber-400';
    heading.className = 'text-base sm:text-lg font-extrabold text-amber-900';
    heading.textContent =
      appState.lang === 'hi' ? '⏱️ Waqt Khatam! (Time Up)' : '⏱️ Time’s Up!';
    deltaBadge.className =
      'text-sm font-extrabold px-2.5 py-1 rounded-lg bg-amber-200 text-amber-950';
    deltaBadge.textContent = walletLost > 0 ? `-₹${walletLost.toLocaleString('en-IN')}` : '₹0 Lost';
    textEn.textContent = s.isScam
      ? `Hesitating under pressure cost ₹${walletLost.toLocaleString('en-IN')} exposure. Remember: whenever someone rushes you, pause and block!`
      : 'Time ran out! That SMS was actually a genuine bank alert—learn the signs so you stay calm and confident.';
    textHi.textContent = s.isScam
      ? `Faisle mein der karne se ₹${walletLost.toLocaleString('en-IN')} ka nuksaan hua. Yaad rakhein: jab bhi koi jaldbaazi kare, ruk kar block karein!`
      : 'Waqt khatam! Yeh ek asli bank alert tha—asli nishaniyan pehchan kar aaram se jaanch karein.';
    AudioEngine.playScamBuzzer();
    updateWalletHud(walletLost > 0);
  } else {
    isCorrect = (choice === 'block' && s.isScam) || (choice === 'trust' && !s.isScam);
    if (isCorrect) {
      appState.sim.correctCount += 1;
      feedbackBox.className =
        'rounded-2xl p-4 sm:p-5 border-2 space-y-3 bg-emerald-50 border-emerald-400';
      heading.className = 'text-base sm:text-lg font-extrabold text-emerald-900';
      heading.textContent =
        appState.lang === 'hi'
          ? '✅ Shabash! Sahi Faisla!'
          : '✅ Correct! Amanah Protected!';
      deltaBadge.className =
        'text-sm font-extrabold px-2.5 py-1 rounded-lg bg-emerald-200 text-emerald-950';
      deltaBadge.textContent = '₹0 Lost • Safe!';
      textEn.textContent = s.correctExplainEn;
      textHi.textContent = s.correctExplainHi;
      AudioEngine.playSafeChime();
      updateWalletHud(false);
    } else {
      walletLost = s.isScam ? s.amountAtRisk : 0;
      appState.sim.wallet = Math.max(0, appState.sim.wallet - walletLost);
      feedbackBox.className =
        'rounded-2xl p-4 sm:p-5 border-2 space-y-3 bg-rose-50 border-rose-400';
      heading.className = 'text-base sm:text-lg font-extrabold text-rose-900';
      heading.textContent = s.isScam
        ? appState.lang === 'hi'
          ? '🚨 Oh No! Scam Ho Gaya!'
          : '🚨 Oh No! Caught in a Scam!'
        : appState.lang === 'hi'
          ? '⚠️ Yeh Asli Alert Tha!'
          : '⚠️ That Was a Genuine Alert!';
      deltaBadge.className =
        'text-sm font-extrabold px-2.5 py-1 rounded-lg bg-rose-200 text-rose-950';
      deltaBadge.textContent =
        walletLost > 0 ? `-₹${walletLost.toLocaleString('en-IN')}` : 'False Alarm';
      textEn.textContent = s.wrongExplainEn;
      textHi.textContent = s.wrongExplainHi;
      AudioEngine.playScamBuzzer();
      updateWalletHud(walletLost > 0);
    }
  }

  quranNote.textContent = `📖 ${s.quranNote}`;
  const isLast = appState.sim.index >= SIM_SCENARIOS.length - 1;
  nextBtn.textContent = isLast
    ? appState.lang === 'hi'
      ? 'Apna Guardian Badge Dekhein 🏆'
      : 'View My Guardian Certificate 🏆'
    : appState.lang === 'hi'
      ? 'Agla Scenario →'
      : 'Next Scenario →';
}

function nextScenario() {
  if (appState.sim.index < SIM_SCENARIOS.length - 1) {
    appState.sim.index += 1;
    renderScenario();
  } else {
    finishSimulator();
  }
}

function finishSimulator() {
  clearSimTimer();
  appState.sim.active = false;
  document.getElementById('simPlayScreen').classList.add('hidden');
  document.getElementById('simEndScreen').classList.remove('hidden');

  document.getElementById('finalWalletDisplay').textContent = `₹${appState.sim.wallet.toLocaleString(
    'en-IN'
  )}`;
  document.getElementById(
    'finalAccuracyDisplay'
  ).textContent = `${appState.sim.correctCount} / ${SIM_SCENARIOS.length}`;

  if (appState.sim.correctCount >= 4) {
    AudioEngine.playSafeChime();
  } else {
    AudioEngine.playCautionTone();
  }
}

function updateCertName(val) {
  const clean = val.trim();
  document.getElementById('certUserNameDisplay').textContent = clean || 'Expo Visitor';
}

function downloadGuardianBadge() {
  const canvas = document.getElementById('exportCanvas');
  const ctx = canvas.getContext('2d');
  const userName = (document.getElementById('guardianNameInput').value || '').trim() || 'Expo Visitor';
  const walletStr = `₹${appState.sim.wallet.toLocaleString('en-IN')}`;
  const scoreStr = `${appState.sim.correctCount} / ${SIM_SCENARIOS.length}`;

  // Background Gradient
  const grad = ctx.createLinearGradient(0, 0, 1200, 750);
  grad.addColorStop(0, '#022C22');
  grad.addColorStop(0.55, '#064E3B');
  grad.addColorStop(1, '#065F46');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1200, 750);

  // Subtle Geometric Border
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 10;
  ctx.strokeRect(28, 28, 1144, 694);
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 48, 1104, 654);

  // Header Badge
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FCD34D';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('QURAN EXPO 2026 • BASAVAKALYAN', 600, 115);

  // Main Title
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 56px sans-serif';
  ctx.fillText('Certified Digital Guardian', 600, 195);

  ctx.fillStyle = '#F59E0B';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('Verified by AmanahGuard by Munazza', 600, 245);

  // Divider
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.beginPath();
  ctx.moveTo(250, 280);
  ctx.lineTo(950, 280);
  ctx.stroke();

  // Recipient Name
  ctx.fillStyle = '#A7F3D0';
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText('AWARDED TO', 600, 330);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 52px sans-serif';
  ctx.fillText(userName, 600, 395);

  // Score Cards
  ctx.fillStyle = 'rgba(2, 44, 34, 0.78)';
  ctx.fillRect(240, 445, 330, 120);
  ctx.fillRect(630, 445, 330, 120);
  ctx.strokeStyle = '#10B981';
  ctx.lineWidth = 2;
  ctx.strokeRect(240, 445, 330, 120);
  ctx.strokeRect(630, 445, 330, 120);

  ctx.fillStyle = '#6EE7B7';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('PROTECTED AMANAH WALLET', 405, 488);
  ctx.fillText('SCAMS DEFENDED', 795, 488);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 42px sans-serif';
  ctx.fillText(walletStr, 405, 540);
  ctx.fillStyle = '#FCD34D';
  ctx.fillText(scoreStr, 795, 540);

  // Quranic Principle Footer
  ctx.fillStyle = '#D1FAE5';
  ctx.font = 'italic 22px sans-serif';
  ctx.fillText(
    'Surah An-Nisa 4:29 — “Do not consume one another’s wealth unjustly, but only in lawful business by mutual consent.”',
    600,
    632
  );
  ctx.fillStyle = '#FCD34D';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('AmanahGuard by Munazza | Powered by Amanah Tech • Free Public Utility Forever', 600, 676);

  const link = document.createElement('a');
  link.download = 'AmanahGuard-Digital-Guardian-Badge.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
  AudioEngine.playSafeChime();
}

function shareGuardianResult() {
  const userName = (document.getElementById('guardianNameInput').value || '').trim() || 'I';
  const text = `🛡️ ${userName} earned the "Certified Digital Guardian — Verified by AmanahGuard by Munazza" badge at Quran Expo 2026 (Basavakalyan)! Protected ₹${appState.sim.wallet.toLocaleString(
    'en-IN'
  )} (${appState.sim.correctCount}/${SIM_SCENARIOS.length} scams stopped). #AmanahGuard #SurahAnNisa429`;

  const toast = document.getElementById('shareToast');
  if (navigator.share) {
    navigator
      .share({ title: 'AmanahGuard Digital Guardian', text })
      .catch(() => {});
  } else if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      toast.textContent =
        appState.lang === 'hi'
          ? '✅ Result clipboard par copy ho gaya! WhatsApp par share karein.'
          : '✅ Achievement copied to clipboard! Paste on WhatsApp to share.';
      toast.classList.remove('hidden');
      setTimeout(() => toast.classList.add('hidden'), 4000);
    });
  } else {
    toast.textContent = text;
    toast.classList.remove('hidden');
  }
}

// --------------------------------------------------------------------------
// 8. GOLDEN RULES OF DIGITAL AMANAH (TAB 3)
// --------------------------------------------------------------------------
const GOLDEN_RULES = [
  {
    num: 1,
    titleEn: 'UPI PIN is ONLY for sending money, NEVER for receiving.',
    titleHi: 'UPI PIN sirf paise BHEJNE ke liye hota hai, paise LENE ke liye kabhi nahi.',
    tipEn:
      'Never enter your UPI PIN or scan a QR code to claim cashback, lottery prizes, or buyer payments.',
    tipHi:
      'Cashback, inaam ya khareedar se paise lene ke liye kabhi UPI PIN na daalein aur na QR scan karein.',
    ayah: 'Surah An-Nisa 4:29'
  },
  {
    num: 2,
    titleEn: 'Verify urgent money calls via video call or direct callback.',
    titleHi: 'Emergency mein paise maangne wali call ko video call ya asli number par verify karein.',
    tipEn:
      'AI can clone a loved one’s voice in seconds. Always hang up and call their real saved number first.',
    tipHi:
      'AI kisi ki bhi awaz ki nakal kar sakta hai. Hamesha phone kaat kar unke purane saved number par confirm karein.',
    ayah: 'Surah Al-Hujurat 49:6'
  },
  {
    num: 3,
    titleEn: 'Never share OTP, CVV, MPIN, or install screen-sharing apps.',
    titleHi: 'Apna OTP, CVV, MPIN kabhi na batayein aur AnyDesk/TeamViewer jaise apps install na karein.',
    tipEn:
      'No real bank, police officer, or electricity board ever asks for your OTP or remote phone access.',
    tipHi:
      'Koi bhi asli bank, police ya bijli vibhag kabhi aapka OTP ya screen-share access nahi maangta.',
    ayah: 'Surah Al-Anfal 8:27 (Guard Trusts)'
  },
  {
    num: 4,
    titleEn: 'Reject "200% Guaranteed Profit" & "Pay-to-Earn" job traps.',
    titleHi: '"200% Pakka Munafa" aur "Paise dekar Naukri/Task" jaise lalach ko turant thukrayein.',
    tipEn:
      'Halal business carries real effort and risk without false promises. Never pay a registration fee for a job.',
    tipHi:
      'Halal tijarat mein mehnat aur sachai hoti hai. Kisi bhi job ke liye pehle registration fee na bhejein.',
    ayah: 'Surah Al-Baqarah 2:188'
  },
  {
    num: 5,
    titleEn: 'Pause on 2-hour threats & inspect links before tapping.',
    titleHi: '2-ghante mein account band hone ki dhamki par ghabrayein nahi; link dhyan se check karein.',
    tipEn:
      'Avoid `.xyz`, `.top`, and shortened links. Open your bank’s official app directly to check any alert.',
    tipHi:
      '`.xyz`, `.top` ya short links par click na karein. Hamesha seedha apna official bank app khol kar check karein.',
    ayah: 'Surah Al-Mutaffifin 83:1-3'
  }
];

function renderGoldenRules() {
  const container = document.getElementById('goldenRulesList');
  container.innerHTML = GOLDEN_RULES.map((rule, idx) => {
    const checked = appState.checkedRules[idx];
    const title = appState.lang === 'hi' ? rule.titleHi : rule.titleEn;
    const tip = appState.lang === 'hi' ? rule.tipHi : rule.tipEn;
    return `
      <label class="block cursor-pointer select-none">
        <input type="checkbox" class="sr-only rule-checkbox" ${
          checked ? 'checked' : ''
        } onchange="toggleRule(${idx}, this.checked)" />
        <div class="rule-card-body rounded-2xl border-2 border-slate-200 hover:border-emerald-300 bg-white p-4 sm:p-5 transition-all flex items-start gap-4 shadow-sm">
          <div class="rule-check-circle w-8 h-8 rounded-full border-2 border-slate-300 flex items-center justify-center font-extrabold text-sm flex-shrink-0 mt-0.5 transition-all">
            ${checked ? '✓' : rule.num}
          </div>
          <div class="flex-1 space-y-1">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h3 class="text-sm sm:text-base font-extrabold text-emerald-950">${escapeHtml(
                title
              )}</h3>
              <span class="text-[11px] font-bold bg-amber-100 text-amber-900 px-2.5 py-0.5 rounded-full border border-amber-200">
                📖 ${escapeHtml(rule.ayah)}
              </span>
            </div>
            <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${escapeHtml(tip)}</p>
          </div>
        </div>
      </label>
    `;
  }).join('');

  updateRulesProgress();
}

function toggleRule(idx, isChecked) {
  appState.checkedRules[idx] = isChecked;
  try {
    localStorage.setItem(STORAGE_KEYS.CHECKLIST, JSON.stringify(appState.checkedRules));
  } catch (_) {}

  renderGoldenRules();
  const count = appState.checkedRules.filter(Boolean).length;
  if (count === GOLDEN_RULES.length && isChecked) {
    AudioEngine.playSafeChime();
  } else if (isChecked) {
    AudioEngine.playTone(660, 0, 0.14, 'sine', 0.1);
  }
}

function updateRulesProgress() {
  const count = appState.checkedRules.filter(Boolean).length;
  const pct = (count / GOLDEN_RULES.length) * 100;

  document.getElementById('rulesProgressBar').style.width = `${pct}%`;
  document.getElementById('rulesProgressText').textContent =
    appState.lang === 'hi'
      ? `${count} / 5 Rules Poore Hue`
      : `${count} / 5 Rules Checked`;

  const banner = document.getElementById('rulesCompleteBanner');
  const crown = document.getElementById('rulesCrownIcon');
  if (count === GOLDEN_RULES.length) {
    banner.classList.remove('hidden');
    crown.textContent = '👑';
  } else {
    banner.classList.add('hidden');
    crown.textContent = '🛡️';
  }
}

function saveChecklistNow() {
  try {
    localStorage.setItem(STORAGE_KEYS.CHECKLIST, JSON.stringify(appState.checkedRules));
  } catch (_) {}
  AudioEngine.playSafeChime();
  const toast = document.getElementById('rulesSaveToast');
  toast.textContent =
    appState.lang === 'hi'
      ? '✅ Aapki 5 Golden Rules checklist browser mein save ho gayi!'
      : '✅ Your Golden Rules safety pledge is saved in this browser!';
  toast.classList.remove('hidden');
  setTimeout(() => toast.classList.add('hidden'), 3500);
}

function resetChecklist() {
  appState.checkedRules = [false, false, false, false, false];
  try {
    localStorage.setItem(STORAGE_KEYS.CHECKLIST, JSON.stringify(appState.checkedRules));
  } catch (_) {}
  renderGoldenRules();
}

function downloadRulesCard() {
  const canvas = document.getElementById('exportCanvas');
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#064E3B';
  ctx.fillRect(0, 0, 1200, 750);

  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 8;
  ctx.strokeRect(24, 24, 1152, 702);

  ctx.fillStyle = '#FCD34D';
  ctx.textAlign = 'center';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText('AMANAHGUARD BY MUNAZZA • QURAN EXPO 2026 (BASAVAKALYAN)', 600, 78);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 44px sans-serif';
  ctx.fillText('5 Golden Rules of Digital Amanah', 600, 134);

  ctx.textAlign = 'left';
  GOLDEN_RULES.forEach((rule, i) => {
    const y = 185 + i * 96;
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.fillRect(64, y, 1072, 78);
    ctx.fillStyle = '#D97706';
    ctx.fillRect(64, y, 14, 78);

    ctx.fillStyle = '#064E3B';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(`${rule.num}. ${rule.titleEn}`, 96, y + 34);

    ctx.fillStyle = '#475569';
    ctx.font = '18px sans-serif';
    ctx.fillText(`${rule.ayah} — ${rule.tipEn}`, 96, y + 62);
  });

  ctx.textAlign = 'center';
  ctx.fillStyle = '#A7F3D0';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText(
    'Surah An-Nisa 4:29 • Report Cyber Fraud in India: Call 1930 or visit cybercrime.gov.in',
    600,
    700
  );

  const link = document.createElement('a');
  link.download = 'AmanahGuard-5-Golden-Rules-Card.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
  AudioEngine.playSafeChime();
}

// --------------------------------------------------------------------------
// 9. NAVIGATION, LANGUAGE & SOUND CONTROLS
// --------------------------------------------------------------------------
function switchTab(tabName) {
  appState.activeTab = tabName;

  // Pause countdown if user leaves simulator mid-round, resume if returning
  if (tabName !== 'simulator') {
    clearSimTimer();
  } else if (appState.sim.active && !appState.sim.answered && appState.sim.secondsLeft > 0) {
    resumeSimTimer();
  }

  document.querySelectorAll('.tab-panel').forEach((panel) => {
    panel.classList.add('hidden');
  });
  document.getElementById(`panel-${tabName}`).classList.remove('hidden');

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.classList.remove('active-tab');
  });
  document.getElementById(`tabBtn-${tabName}`).classList.add('active-tab');
}

function setLanguage(lang) {
  appState.lang = lang === 'hi' ? 'hi' : 'en';
  try {
    localStorage.setItem(STORAGE_KEYS.LANG, appState.lang);
  } catch (_) {}

  const dict = I18N[appState.lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.getElementById('messageInput').placeholder = dict.placeholderText;

  // Update toggle button styles
  const enBtn = document.getElementById('langEnBtn');
  const hiBtn = document.getElementById('langHiBtn');
  if (appState.lang === 'en') {
    enBtn.className =
      'px-3 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all bg-amber-500 text-emerald-950 shadow-sm min-h-[40px]';
    hiBtn.className =
      'px-3 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all text-emerald-100 hover:text-white min-h-[40px]';
  } else {
    hiBtn.className =
      'px-3 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all bg-amber-500 text-emerald-950 shadow-sm min-h-[40px]';
    enBtn.className =
      'px-3 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all text-emerald-100 hover:text-white min-h-[40px]';
  }

  updateSoundUI();
  renderGoldenRules();

  if (appState.lastAnalysisText) {
    analyzeCurrentMessage();
  }
  if (appState.sim.active && !appState.sim.answered) {
    const s = SIM_SCENARIOS[appState.sim.index];
    document.getElementById('scenarioTag').textContent =
      appState.lang === 'hi' ? s.tagHi : s.tagEn;
    document.getElementById('scenarioRiskTag').textContent =
      appState.lang === 'hi' ? s.riskLabelHi : s.riskLabelEn;
    document.getElementById('scenarioTitle').textContent =
      appState.lang === 'hi' ? s.titleHi : s.titleEn;
    document.getElementById('scenarioContext').textContent =
      appState.lang === 'hi' ? s.contextHi : s.contextEn;
  }
}

function toggleSound() {
  appState.muted = !appState.muted;
  try {
    localStorage.setItem(STORAGE_KEYS.MUTED, String(appState.muted));
  } catch (_) {}
  updateSoundUI();
  if (!appState.muted) {
    AudioEngine.playTone(587.33, 0, 0.14, 'sine', 0.1);
  }
}

function updateSoundUI() {
  const icon = document.getElementById('soundIcon');
  const label = document.getElementById('soundLabel');
  const btn = document.getElementById('soundToggleBtn');
  const dict = I18N[appState.lang];

  if (appState.muted) {
    icon.textContent = '🔇';
    label.textContent = dict.soundOff;
    btn.setAttribute('aria-pressed', 'true');
  } else {
    icon.textContent = '🔊';
    label.textContent = dict.soundOn;
    btn.setAttribute('aria-pressed', 'false');
  }
}

// --------------------------------------------------------------------------
// 10. INITIALIZATION
// --------------------------------------------------------------------------
function initApp() {
  try {
    const savedLang = localStorage.getItem(STORAGE_KEYS.LANG);
    if (savedLang === 'hi' || savedLang === 'en') {
      appState.lang = savedLang;
    }
    const savedMuted = localStorage.getItem(STORAGE_KEYS.MUTED);
    if (savedMuted === 'true') {
      appState.muted = true;
    }
    const savedRules = localStorage.getItem(STORAGE_KEYS.CHECKLIST);
    if (savedRules) {
      const parsed = JSON.parse(savedRules);
      if (Array.isArray(parsed) && parsed.length === GOLDEN_RULES.length) {
        appState.checkedRules = parsed.map(Boolean);
      }
    }
  } catch (_) {}

  setLanguage(appState.lang);
  renderGoldenRules();
  switchTab('analyzer');
}

document.addEventListener('DOMContentLoaded', initApp);
