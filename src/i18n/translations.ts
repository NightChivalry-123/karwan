import { Language } from '../engine/types';

export interface Translations {
  langName: string;
  nav: {
    stage: string;
    prizes: string;
    winners: string;
    operator: string;
    eventInfo: string;
    fullscreen: string;
    exitFullscreen: string;
    soundOn: string;
    soundOff: string;
    musicOn: string;
    musicOff: string;
    volume: string;
    operatorAuthorized: string;
    operatorLocked: string;
    unlockOperator: string;
  };
  intro: {
    motto: string;
    orgName: string;
    affiliated: string;
    eventTitle: string;
    causeLine: string;
    dateLabel: string;
    dateValue: string;
    venueLabel: string;
    venueValue: string;
    timeLabel: string;
    timeValue: string;
    contributionLabel: string;
    contributionValue: string;
    enterBtn: string;
    skipBtn: string;
    audioHint: string;
  };
  stage: {
    liveBadge: string;
    currentPrizeLabel: string;
    tokenRangeHint: string;
    awaitingDraw: string;
    rollingStatus: string;
    digit1Status: string;
    digit2Status: string;
    digit3Status: string;
    digit4Status: string;
    suspenseStatus: string;
    startDraw: string;
    completeReveal: string;
    nextWinner: string;
    previousWinners: string;
    allCompleteTitle: string;
    allCompleteSubtitle: string;
    seventhProgress: (slot: number, total: number) => string;
    startAutoSeventh: string;
    stopAutoSeventh: string;
    autoNextIn: (seconds: number) => string;
    autoStoppedNote: string;
    operatorOnlyHint: string;
    unlockToDraw: string;
  };
  mascot: {
    welcomeCaption: string;
    openingCurtain: string;
    bowlRevealed: string;
    quickRevealCaption: string;
  };
  bowl: {
    totalLabel: string;
    remainingLabel: string;
    awardedLabel: string;
    eachCoinNote: string;
    silverUnit: string;
    coinsWord: string;
    gramsWord: string;
    zeroReached: string;
  };
  winnerAnnouncement: {
    congratulations: string;
    winningToken: string;
    silverCoinsLabel: string;
    remainingBalanceLabel: string;
    nextPrizeLabel: string;
    finalWinnerDone: string;
    continueBtn: string;
    triggerCelebrationBtn: string;
  };
  celebration5th: {
    badge: (coins: number) => string;
    hindiLine1: string;
    hindiLine2: string;
    englishLine1: string;
    englishLine2: string;
    thankYou: string;
    balanceNote: (coins: number) => string;
    continueBtn: string;
    replayWalkHint: string;
  };
  prizes: {
    sectionTitle: string;
    sectionSubtitle: string;
    silverCoins: string;
    winnersWord: string;
    winnerWord: string;
    totalCoinsCol: string;
    activeBadge: string;
    completedBadge: string;
    pendingBadge: string;
    totalRowLabel: string;
  };
  winnersSection: {
    title: string;
    subtitle: string;
    emptyState: string;
    drawNo: string;
    tokenNo: string;
    prizeCol: string;
    coinsCol: string;
    balanceAfterCol: string;
    searchPlaceholder: string;
  };
  operator: {
    title: string;
    subtitle: string;
    pinLabel: string;
    pinPlaceholder: string;
    pinHint: string;
    unlockBtn: string;
    lockBtn: string;
    wrongPin: string;
    statsTokensDrawn: string;
    statsTotalWinners: string;
    statsCurrentPrize: string;
    statsPrizeProgress: string;
    statsRemainingCoins: string;
    statsRemainingCategories: string;
    controlsTitle: string;
    undoLast: string;
    resetEvent: string;
    downloadCsv: string;
    confirmUndoTitle: string;
    confirmUndoBody: string;
    confirmResetTitle: string;
    confirmResetBody: string;
    confirmYes: string;
    confirmCancel: string;
    persistenceNote: string;
  };
  eventInfo: {
    title: string;
    orgTitle: string;
    affiliated: string;
    eventName: string;
    cause: string;
    dateLabel: string;
    dateVal: string;
    venueLabel: string;
    venueVal: string;
    timeLabel: string;
    timeVal: string;
    contributionLabel: string;
    contributionVal: string;
    specialAttractionTitle: string;
    specialAttractionBody: string;
    specialAttractionDisclaimer: string;
  };
  footer: {
    organizedBy: string;
    orgName: string;
    madeWith: string;
    byLabel: string;
    teamName: string;
    rightsNote: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  hi: {
    langName: 'हिंदी',
    nav: {
      stage: 'मुख्य मंच',
      prizes: 'पुरस्कार सूची',
      winners: 'विजेता इतिहास',
      operator: 'ऑपरेटर पैनल',
      eventInfo: 'कार्यक्रम विवरण',
      fullscreen: 'फुल स्क्रीन',
      exitFullscreen: 'स्क्रीन सामान्य करें',
      soundOn: 'ध्वनि चालू',
      soundOff: 'ध्वनि बंद',
      musicOn: 'संगीत चालू',
      musicOff: 'संगीत बंद',
      volume: 'आवाज़',
      operatorAuthorized: 'ऑपरेटर सक्रिय',
      operatorLocked: 'दर्शक मोड',
      unlockOperator: 'ऑपरेटर लॉगिन',
    },
    intro: {
      motto: 'युवा शक्ति राष्ट्र शक्ति',
      orgName: 'मारवाड़ी युवा मंच, राँची शाखा',
      affiliated: 'अखिल भारतीय मारवाड़ी युवा मंच से सम्बद्ध',
      eventTitle: 'कारवाँ 2.0 • ड्रॉ 2026',
      causeLine: 'सामाजिक कार्यों हेतु सहयोगार्थ',
      dateLabel: 'दिनांक',
      dateValue: '20 दिसंबर 2026 (20.12.2026)',
      venueLabel: 'स्थान',
      venueValue: 'B.N.R. चाणक्य, राँची',
      timeLabel: 'समय',
      timeValue: 'दोपहर 1:00 बजे से',
      contributionLabel: 'सहयोग राशि',
      contributionValue: '₹500',
      enterBtn: 'लकी ड्रॉ में प्रवेश करें | ENTER LUCKY DRAW',
      skipBtn: 'परिचय छोड़ें (Skip Intro)',
      audioHint: 'बटन दबाने पर उत्सव ध्वनि और संगीत सक्रिय होगा',
    },
    stage: {
      liveBadge: 'कारवाँ 2.0 • लाइव लकी ड्रॉ 2026',
      currentPrizeLabel: 'वर्तमान पुरस्कार',
      tokenRangeHint: 'वैध टोकन सीमा: 1001 से 5999 (पूर्णतः अद्वितीय चयन)',
      awaitingDraw: 'अगले विजेता टोकन के लिए तैयार',
      rollingStatus: 'स्वर्ण चक्र घूम रहे हैं...',
      digit1Status: 'पहला अंक तेज़ी से घूम रहा है...',
      digit2Status: 'दूसरा अंक स्थिर होने वाला है...',
      digit3Status: 'तीसरा अंक रोमांच बढ़ा रहा है...',
      digit4Status: 'अंतिम अंक पर पूरा रोमांच...',
      suspenseStatus: 'दिल थाम लीजिए! चौथा अंक रुकने ही वाला है...',
      startDraw: 'ड्रॉ शुरू करें (START DRAW)',
      completeReveal: 'तुरंत प्रकट करें (COMPLETE REVEAL)',
      nextWinner: 'अगला विजेता (NEXT WINNER)',
      previousWinners: 'पिछले विजेता (PREVIOUS WINNERS)',
      allCompleteTitle: 'सभी 27 पुरस्कार सफलतापूर्वक घोषित!',
      allCompleteSubtitle:
        'सभी 291 चाँदी के सिक्के (2,910 ग्राम शुद्ध चाँदी) विजेताओं को प्रदान किए जा चुके हैं।',
      seventhProgress: (slot, total) =>
        `सप्तम पुरस्कार – विजेता ${slot} / ${total}`,
      startAutoSeventh: '7वाँ पुरस्कार ऑटो-ड्रॉ शुरू करें (3 सेकंड)',
      stopAutoSeventh: 'ऑटो-ड्रॉ रोकें (STOP)',
      autoNextIn: (seconds) => `अगला स्लॉट ${seconds} सेकंड में...`,
      autoStoppedNote:
        'ऑटो-ड्रॉ रोका गया — आगे बढ़ाने के लिए पुनः शुरू करें।',
      operatorOnlyHint:
        'नया ड्रॉ केवल अधिकृत ऑपरेटर द्वारा शुरू किया जा सकता है।',
      unlockToDraw: 'ड्रॉ चलाने के लिए ऑपरेटर अनलॉक करें',
    },
    mascot: {
      welcomeCaption:
        'नमस्ते राँची! आइए चाँदी के सिक्कों का भव्य कलश देखें!',
      openingCurtain: 'मखमली पर्दा खुल रहा है...',
      bowlRevealed: '291 शुद्ध चाँदी के सिक्कों से सुसज्जित भव्य कटोरा!',
      quickRevealCaption: 'बधाई हो! चाँदी के सिक्कों की वर्षा जारी है!',
    },
    bowl: {
      totalLabel: 'कुल चाँदी के सिक्के: 291',
      remainingLabel: 'शेष चाँदी के सिक्के',
      awardedLabel: 'वितरित सिक्के',
      eachCoinNote: 'प्रत्येक सिक्का = 10 ग्राम शुद्ध चाँदी',
      silverUnit: 'ग्राम चाँदी',
      coinsWord: 'सिक्के',
      gramsWord: 'ग्राम',
      zeroReached: 'सभी 291 सिक्के गौरवपूर्वक वितरित — शेष: 0',
    },
    winnerAnnouncement: {
      congratulations: 'हार्दिक बधाई! (CONGRATULATIONS!)',
      winningToken: 'विजेता टोकन संख्या',
      silverCoinsLabel: 'चाँदी के सिक्के',
      remainingBalanceLabel: 'शेष सिक्के',
      nextPrizeLabel: 'अगला पुरस्कार',
      finalWinnerDone: 'यह इस भव्य आयोजन का अंतिम पुरस्कार था!',
      continueBtn: 'आगे बढ़ें',
      triggerCelebrationBtn: 'विशेष उत्सव देखें',
    },
    celebration5th: {
      badge: (coins) =>
        `पंचम पुरस्कार विशेष भावनात्मक उत्सव • शेष ${coins} सिक्के`,
      hindiLine1: 'खुशियाँ बाँटने का एक छोटा सा प्रयास!',
      hindiLine2: 'आपका सहयोग, समाज के चेहरे पर मुस्कान।',
      englishLine1: 'A Little Effort, A Lot of Happiness!',
      englishLine2: 'Your Contribution Brings Smiles to Our Community.',
      thankYou: 'कारवाँ 2.0 ड्रॉ 2026 का हिस्सा बनने के लिए हार्दिक धन्यवाद!',
      balanceNote: (coins) =>
        `वर्तमान शेष कोष: ${coins} चाँदी के सिक्के (चतुर्थ पुरस्कार हेतु तैयार)`,
      continueBtn: 'आगे बढ़ें | CONTINUE LUCKY DRAW',
      replayWalkHint: 'पाँच खुशहाल सदस्य चाँदी के सिक्कों के साथ घर लौटते हुए',
    },
    prizes: {
      sectionTitle: 'पुरस्कार संरचना एवं कोष (291 चाँदी के सिक्के)',
      sectionSubtitle: 'कुल 27 विजेता • प्रत्येक सिक्का 10 ग्राम शुद्ध चाँदी',
      silverCoins: 'चाँदी के सिक्के',
      winnersWord: 'विजेता',
      winnerWord: 'विजेता',
      totalCoinsCol: 'कुल सिक्के',
      activeBadge: 'सक्रिय पुरस्कार',
      completedBadge: 'घोषित',
      pendingBadge: 'प्रतीक्षारत',
      totalRowLabel: 'महायोग (27 विजेता)',
    },
    winnersSection: {
      title: 'पिछले विजेता एवं टोकन इतिहास',
      subtitle: 'सभी घोषित विजेता टोकन और चाँदी के सिक्कों का सटीक विवरण',
      emptyState: 'अभी तक कोई विजेता घोषित नहीं हुआ है। पहला ड्रॉ शुरू करें!',
      drawNo: 'क्रम',
      tokenNo: 'टोकन संख्या',
      prizeCol: 'पुरस्कार',
      coinsCol: 'सिक्के',
      balanceAfterCol: 'शेष कोष',
      searchPlaceholder: 'टोकन संख्या या पुरस्कार खोजें...',
    },
    operator: {
      title: 'ऑपरेटर नियंत्रण कक्ष (Operator Dashboard)',
      subtitle: 'लाइव स्टेज नियंत्रण, सुरक्षा एवं विजेता डेटा प्रबंधन',
      pinLabel: 'ऑपरेटर पिन (डिफ़ॉल्ट: 2026)',
      pinPlaceholder: 'पिन दर्ज करें (2026)',
      pinHint: 'लाइव मंच पर अनचाहे क्लिक रोकने हेतु ऑपरेटर पिन आवश्यक है।',
      unlockBtn: 'ऑपरेटर अनलॉक करें',
      lockBtn: 'ऑपरेटर लॉक करें',
      wrongPin: 'गलत पिन। कृपया 2026 दर्ज करें।',
      statsTokensDrawn: 'निकाले गए टोकन',
      statsTotalWinners: 'कुल विजेता',
      statsCurrentPrize: 'वर्तमान पुरस्कार',
      statsPrizeProgress: 'वर्तमान प्रगति',
      statsRemainingCoins: 'शेष चाँदी के सिक्के',
      statsRemainingCategories: 'शेष पुरस्कार श्रेणियाँ',
      controlsTitle: 'स्टेज एवं डेटा नियंत्रण',
      undoLast: 'अंतिम ड्रॉ वापस लें (Undo)',
      resetEvent: 'पूरा इवेंट रीसेट करें',
      downloadCsv: 'विजेता सूची CSV डाउनलोड करें',
      confirmUndoTitle: 'अंतिम ड्रॉ वापस लेने की पुष्टि करें',
      confirmUndoBody:
        'क्या आप वाकई अंतिम घोषित विजेता को रद्द करना चाहते हैं? इससे टोकन पुनः उपलब्ध हो जाएगा और सिक्कों की शेष राशि वापस जुड़ जाएगी।',
      confirmResetTitle: 'पूरा इवेंट रीसेट करने की पुष्टि करें',
      confirmResetBody:
        'चेतावनी: इससे सभी 27 विजेताओं का इतिहास मिट जाएगा और सिक्कों की शेष राशि पुनः 291 हो जाएगी। क्या आप निश्चित हैं?',
      confirmYes: 'हाँ, पुष्टि करें',
      confirmCancel: 'रद्द करें',
      persistenceNote:
        'सभी डेटा ब्राउज़र में सुरक्षित सहेजा जाता है (रीफ्रेश करने पर भी सुरक्षित)। साझा डेटाबेस एडॉप्टर तैयार है।',
    },
    eventInfo: {
      title: 'आधिकारिक कार्यक्रम जानकारी',
      orgTitle: 'मारवाड़ी युवा मंच, राँची शाखा',
      affiliated: 'अखिल भारतीय मारवाड़ी युवा मंच से सम्बद्ध',
      eventName: 'कारवाँ 2.0 • ड्रॉ 2026',
      cause: 'सामाजिक कार्यों हेतु सहयोगार्थ',
      dateLabel: 'दिनांक',
      dateVal: '20.12.2026 (20 दिसंबर 2026)',
      venueLabel: 'स्थान',
      venueVal: 'B.N.R. Chanakya, Ranchi',
      timeLabel: 'समय',
      timeVal: 'दोपहर 1:00 बजे (Afternoon 1:00 PM)',
      contributionLabel: 'सहयोग राशि',
      contributionVal: '₹500',
      specialAttractionTitle: 'विशेष आकर्षण (Special Attraction)',
      specialAttractionBody:
        'प्रत्येक 10 टिकट (1 बुक) पर 1 चाँदी का सिक्का (10 ग्राम) सुनिश्चित उपहार।',
      specialAttractionDisclaimer:
        'महत्वपूर्ण सूचना: यह विशेष आकर्षण मुख्य पुरस्कार पूल के 291 चाँदी के सिक्कों से अलग है और स्वचालित सिक्का गणना में शामिल नहीं है।',
    },
    footer: {
      organizedBy: 'आयोजक:',
      orgName: 'Marwari Yuva Manch, Ranchi Branch',
      madeWith: 'Made with ❤️ by Harshul Agarwal',
      byLabel: '',
      teamName: 'TEAM QUANTASTRA',
      rightsNote: 'Karwaan 2.0 Lucky Draw 2026 • लाइव इवेंट प्रस्तुति प्रणाली',
    },
  },
  en: {
    langName: 'English',
    nav: {
      stage: 'Live Stage',
      prizes: 'Prizes',
      winners: 'Winners',
      operator: 'Operator',
      eventInfo: 'Event Info',
      fullscreen: 'Full Screen',
      exitFullscreen: 'Exit Full Screen',
      soundOn: 'Sound ON',
      soundOff: 'Sound OFF',
      musicOn: 'Music ON',
      musicOff: 'Music OFF',
      volume: 'Volume',
      operatorAuthorized: 'Operator Active',
      operatorLocked: 'Audience View',
      unlockOperator: 'Operator Unlock',
    },
    intro: {
      motto: 'Yuva Shakti Rashtra Shakti',
      orgName: 'Marwari Yuva Manch, Ranchi Branch',
      affiliated: 'Affiliated with Akhil Bharatiya Marwari Yuva Manch',
      eventTitle: 'Karwaan 2.0 Draw 2026',
      causeLine: 'In Support of Social Welfare Initiatives',
      dateLabel: 'Date',
      dateValue: '20 December 2026',
      venueLabel: 'Venue',
      venueValue: 'B.N.R. Chanakya, Ranchi',
      timeLabel: 'Time',
      timeValue: '1:00 PM onwards',
      contributionLabel: 'Contribution',
      contributionValue: '₹500',
      enterBtn: 'लकी ड्रॉ में प्रवेश करें | ENTER LUCKY DRAW',
      skipBtn: 'Skip Intro',
      audioHint: 'Festive audio & coin effects unlock on interaction',
    },
    stage: {
      liveBadge: 'KARWAAN 2.0 • LIVE LUCKY DRAW 2026',
      currentPrizeLabel: 'Current Prize',
      tokenRangeHint: 'Valid Token Range: 1001 to 5999 (Strictly Unique)',
      awaitingDraw: 'Ready for the next winning token',
      rollingStatus: 'Spinning the golden mechanical reels...',
      digit1Status: 'Digit 1 spinning rapidly...',
      digit2Status: 'Digit 2 locking in...',
      digit3Status: 'Digit 3 building suspense...',
      digit4Status: 'Hold your breath for the final digit...',
      suspenseStatus: 'Almost there! Final digit teasing the lock...',
      startDraw: 'START DRAW',
      completeReveal: 'COMPLETE REVEAL',
      nextWinner: 'NEXT WINNER',
      previousWinners: 'PREVIOUS WINNERS',
      allCompleteTitle: 'All 27 Winners Announced!',
      allCompleteSubtitle:
        'All 291 Silver Coins (2,910g pure silver) have been joyfully awarded.',
      seventhProgress: (slot, total) => `7th Prize – Winner ${slot} of ${total}`,
      startAutoSeventh: 'AUTO DRAW 7TH PRIZE (3s)',
      stopAutoSeventh: 'STOP AUTO DRAW',
      autoNextIn: (seconds) => `Rotating next slot in ${seconds}s...`,
      autoStoppedNote:
        'Auto-draw stopped by operator — click Start/Resume to continue.',
      operatorOnlyHint: 'Only an authorized operator can initiate a new draw.',
      unlockToDraw: 'Unlock Operator Mode to Start Draw',
    },
    mascot: {
      welcomeCaption:
        'Namaste Ranchi! Let us unveil the royal Silver Coin Bowl!',
      openingCurtain: 'Drawing open the velvet curtains...',
      bowlRevealed: 'Revealing the 291 Pure Silver Coins Bowl!',
      quickRevealCaption: 'Congratulations! Silver coins awarded from the bowl!',
    },
    bowl: {
      totalLabel: 'TOTAL SILVER COINS: 291',
      remainingLabel: 'Remaining Silver Coins',
      awardedLabel: 'Coins Awarded',
      eachCoinNote: 'Every coin represents 10 grams of pure silver',
      silverUnit: 'g Silver',
      coinsWord: 'Coins',
      gramsWord: 'grams',
      zeroReached: 'All 291 Silver Coins Awarded — Balance: 0',
    },
    winnerAnnouncement: {
      congratulations: 'CONGRATULATIONS!',
      winningToken: 'WINNING TOKEN NUMBER',
      silverCoinsLabel: 'SILVER COINS',
      remainingBalanceLabel: 'Remaining Coin Balance',
      nextPrizeLabel: 'Next Prize',
      finalWinnerDone: 'Grand Finale Complete — All Prizes Awarded!',
      continueBtn: 'Continue',
      triggerCelebrationBtn: 'Begin Special Celebration',
    },
    celebration5th: {
      badge: (coins) =>
        `5th Prize Special Celebration • Balance: ${coins} Silver Coins`,
      hindiLine1: 'खुशियाँ बाँटने का एक छोटा सा प्रयास!',
      hindiLine2: 'आपका सहयोग, समाज के चेहरे पर मुस्कान।',
      englishLine1: 'A Little Effort, A Lot of Happiness!',
      englishLine2: 'Your Contribution Brings Smiles to Our Community.',
      thankYou: 'THANK YOU FOR BEING PART OF KARWAAN 2.0 DRAW 2026!',
      balanceNote: (coins) =>
        `Verified Remaining Balance: ${coins} Silver Coins (Resuming at 4th Prize)`,
      continueBtn: 'CONTINUE LUCKY DRAW | आगे बढ़ें',
      replayWalkHint: 'Five happy community members returning home with silver coins',
    },
    prizes: {
      sectionTitle: 'Official Prize Structure (291 Silver Coins)',
      sectionSubtitle: '27 Total Winners • Each coin = 10 grams of silver',
      silverCoins: 'Silver Coins',
      winnersWord: 'Winners',
      winnerWord: 'Winner',
      totalCoinsCol: 'Total Coins',
      activeBadge: 'Active Draw',
      completedBadge: 'Completed',
      pendingBadge: 'Upcoming',
      totalRowLabel: 'GRAND TOTAL (27 Winners)',
    },
    winnersSection: {
      title: 'Previous Winners History',
      subtitle: 'Live verified ledger of every winning token and silver coin balance',
      emptyState: 'No winners drawn yet. Start the first draw on stage!',
      drawNo: '#',
      tokenNo: 'Token Number',
      prizeCol: 'Prize Category',
      coinsCol: 'Coins Awarded',
      balanceAfterCol: 'Remaining Balance',
      searchPlaceholder: 'Search token number or prize...',
    },
    operator: {
      title: 'Operator Dashboard',
      subtitle: 'Live stage controls, safeguards & winner ledger export',
      pinLabel: 'Operator PIN (Default: 2026)',
      pinPlaceholder: 'Enter PIN',
      pinHint: 'PIN protection prevents accidental draws from audience screens.',
      unlockBtn: 'Unlock Operator',
      lockBtn: 'Lock Operator',
      wrongPin: 'Incorrect PIN. Please enter 2026.',
      statsTokensDrawn: 'Total Tokens Drawn',
      statsTotalWinners: 'Total Winners',
      statsCurrentPrize: 'Current Prize Category',
      statsPrizeProgress: 'Current Prize Progress',
      statsRemainingCoins: 'Remaining Silver Coins',
      statsRemainingCategories: 'Remaining Categories',
      controlsTitle: 'Stage & Data Controls',
      undoLast: 'Undo Last Draw',
      resetEvent: 'Reset Event',
      downloadCsv: 'Download Winner List CSV',
      confirmUndoTitle: 'Confirm Undo Last Draw',
      confirmUndoBody:
        'Are you sure you want to undo the most recent winner? That token will be unlocked and its silver coins returned to the balance.',
      confirmResetTitle: 'Confirm Full Event Reset',
      confirmResetBody:
        'Warning: This will erase all winner history and reset the silver coin balance back to 291. Are you sure?',
      confirmYes: 'Yes, Confirm',
      confirmCancel: 'Cancel',
      persistenceNote:
        'All completed draws and coin balances persist across page refreshes via localStorage (database-adapter ready).',
    },
    eventInfo: {
      title: 'Official Event Information',
      orgTitle: 'Marwari Yuva Manch, Ranchi Branch',
      affiliated: 'Affiliated with Akhil Bharatiya Marwari Yuva Manch',
      eventName: 'Karwaan 2.0 Draw 2026',
      cause: 'In Support of Social Welfare Initiatives',
      dateLabel: 'Date',
      dateVal: '20.12.2026 (20 December 2026)',
      venueLabel: 'Venue',
      venueVal: 'B.N.R. Chanakya, Ranchi',
      timeLabel: 'Time',
      timeVal: 'Afternoon 1:00 PM',
      contributionLabel: 'Contribution',
      contributionVal: '₹500',
      specialAttractionTitle: 'Special Attraction',
      specialAttractionBody:
        '1 Silver Coin (10 gm) with every 10 Tickets (1 Book).',
      specialAttractionDisclaimer:
        'Important: This special attraction is completely separate from the 291 silver coins allocated to the prize pool and is never included in the automatic balance calculation.',
    },
    footer: {
      organizedBy: 'Organized by:',
      orgName: 'Marwari Yuva Manch, Ranchi Branch',
      madeWith: 'Made with ❤️ by',
      byLabel: '',
      teamName: 'TEAM QUANTASTRA',
      rightsNote: 'Karwaan 2.0 Lucky Draw 2026 • Live Event Presentation System',
    },
  },
};
