// packages/mobile/data/sample-data.js

export const notebooks = [
  {
    id: 1,
    title: 'Broken Hearts Notebook',
    quote: '"What is broken is broken, and I\'d rather remember it as it was than mend it and see the broken places as long as I lived."',
    entries: 23,
    feltBy: 4,
    color: 'bg-coral',
  },
  {
    id: 2,
    title: 'Daily Reflections',
    quote: '"The unexamined life is not worth living."',
    entries: 15,
    feltBy: 8,
    color: 'bg-sage-green',
  },
  {
    id: 3,
    title: 'Gratitude Journal',
    quote: '"Gratitude turns what we have into enough."',
    entries: 42,
    feltBy: 12,
    color: 'bg-peach',
  },
  {
    id: 4,
    title: 'Dream Diary',
    quote: '"Dreams are the royal road to the unconscious."',
    entries: 8,
    feltBy: 1,
    color: 'bg-calm-blue',
  },
];

export const journalEntries = [
  {
    id: 1,
    notebook: 'Broken Hearts Notebook',
    title: 'Broken Hearts Notebook',
    content: 'Here is a preview of the first few lines of the journal entry, giving a glimpse into the feeling and thoughts shared within this space...',
  },
  {
    id: 2,
    notebook: 'Glimmers of Hope',
    title: 'A Glimmer of Hope',
    content: 'It\'s in the quiet moments, just before dawn, that a sense of possibility seems to whisper on the breeze. I\'m holding onto that feeling today.',
  },
  {
    id: 3,
    notebook: 'Quiet Joy',
    title: 'Quiet Joy',
    content: 'Today, joy wasn\'t loud. It was the warmth of the sun on my face, the taste of my morning coffee, and a song I\'d forgotten I loved. It\'s enough.',
  },
];

export const feelings = ['Longing', 'Loneliness', 'Hope', 'Love', 'Sadness', 'Joy'];

export const notifications = [
    {
        id: 1,
        icon: 'favorite',
        color: 'coral',
        title: '3 people felt your entry',
        timestamp: 'A moment ago',
        isNew: true,
    },
    {
        id: 2,
        icon: 'visibility',
        color: 'primary',
        title: 'Someone read quietly',
        timestamp: '1 hour ago',
        isNew: true,
    },
    {
        id: 3,
        icon: 'auto_stories',
        color: 'sage',
        title: 'You wrote your 10th entry',
        subtitle: 'Your soul must feel lighter.',
        timestamp: 'Yesterday',
        isNew: false,
    },
    {
        id: 4,
        icon: 'footprint',
        color: 'peach',
        title: 'Your notebook was visited twice this week',
        timestamp: '2 days ago',
        isNew: false,
    },
    {
        id: 5,
        icon: 'calendar_month',
        color: 'primary',
        title: "You've been writing for a month",
        subtitle: "Look how far you've come.",
        timestamp: '4 days ago',
        isNew: false,
    },
];

export const emotionMap = {
    dominant: 'Özlem',
    distribution: [
        { name: 'Özlem', percentage: 40, color: 'bg-peach' },
        { name: 'Huzur', percentage: 30, color: 'bg-sage' },
        { name: 'Yalnızlık', percentage: 20, color: 'bg-primary' },
        { name: 'Umut', percentage: 10, color: 'bg-coral' },
    ]
};

export const discoverSentences = [
    { id: 1, text: 'Bazen aramızdaki sessizlik, kelimelerin anlatabileceğinden çok daha fazlasını söyler.', source: 'Paylaşılan bir içe bakış hissi.' },
    { id: 2, text: 'I wish you were here to see the sunset with me.', source: 'From a notebook' },
    { id: 3, text: 'Sometimes the silence is louder than the words.', source: 'From a notebook' },
];

export const discoverHighlights = [
    {
        id: 1,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOZlksP6pzEJeax7qtZKeeTKo4maY8xZa7KcDCz2I625LcnM3nud-FsRtICy4uA42fYhzRBOLaKpJQ2o-mFUjUL8d1LIjttBHI2388UHwuqj1oS4G-xuQY3wXEKD20WJ61FPLWbsoHW-wuP5fV_lLVxaeDKHgEIUeGC6ma5isjRazXxYc-PgKXOCwt8YNXwPECnH08TP3ESCUMLA6I4BOjvjzMHdacyRsDxFAz622PjHHCsBgd2KsPnGlHcVjrioYdcKS7h-PBRSs',
        text: 'Geçmişin yankıları bugünün melodisini bozmamalı. Her gün yeni bir şarkı.',
        source: 'İçsel bir huzur anı.'
    },
    {
        id: 2,
        text: 'Kaybolmak, bazen kendini bulmanın en güzel yoludur. Bugün kendimi orman yollarında buldum.',
        source: 'Sakin bir keşif.'
    },
    {
        id: 3,
        image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA18sVN6jQ40r5dW3asCoWtOiPsKzLERSAfN2ifyaJe6S1sBIfT73GkJPYuTf3zjagNwgAF4ctS_7H_ITkVEgEn2XSRPLvKLem6JHz6Pqujc54iLBV2Rk8SgOqD8ZijC26WWvGOTW7oL0dR0gmhejH2FuLbekBy7ShwDNgMFQjbRgGK0QOsbEt0osBwunNhCJkA0LrY_gF5s94SbcXooeo7AM3cUafjm2OdJmYljtG7UHecZ6j4GHsA9tp-s2B1FSNxLB5V0ZrKceM',
        text: 'Bir fincan çayın buğusunda kaybolan düşünceler, ruhuma şifa gibi geldi.',
        source: 'Yenilenme hissi.'
    }
];

export const welcomeScreenData = {
    nickname: 'Melancholic Wind',
    feelingOptions: ['😊', '😌', '🤔', '😟', '❤️'],
    selectedFeeling: '😊',
};
