export interface InviteEvent {
  id: string;
  name: string;
  date: string;
  time: string;
  startIso: string;
  venue: string;
  address: string;
  mapUrl: string;
  note?: string;
}

export interface StoryChapter {
  id: string;
  year: string;
  title: string;
  caption: string;
  accent: string;
}

export interface InviteUiLabels {
  navFamily: string;
  navDate: string;
  navEvents: string;
  withDivider: string;
  saveTheDateTitle: string;
  countdownLead: string;
  countdownPassed: string;
  scratchLabel: string;
  swipeToScratch: string;
  clearedSuffix: string;
  scratchAgain: string;
  timelineSubheading: string;
  timelineHeading: string;
  viewOnMap: string;
  addToCalendar: string;
  thankYouTitle: string;
  warmlyWelcomedBy: string;
  shareOnWhatsApp: string;
  rsvpWhatsApp: string;
  callUs: string;
  madeWithLove: string;
  tapToOpen: string;
  coverCaption: string;
}

export const INVITE_DATA = {
  groom: 'Rohan',
  bride: 'Kritika',
  monogram: 'RK',
  hashtag: '#RohanKiKritika',
  city: 'Akola, Maharashtra',
  countdownTargetIso: '2027-02-20T11:30:00+05:30',
  showStory: false,
  showRsvp: false,
  introLine:
    'With the blessings of our families, we joyfully invite you to celebrate the wedding of',
  groomFamilyText: 'Rohan, son of Mr. Suresh Kadam & Mrs. Meena Kadam',
  brideFamilyText: 'Kritika, daughter of Mr. Anil Deshmukh & Mrs. Sunita Deshmukh',
  quote: 'Two souls, one heart, a lifetime of love.',
  story: [
    {
      id: 'chapter-1',
      year: 'Chapter I',
      title: 'First Glance',
      caption:
        'A warm conversation over evening chai that turned minutes into hours and strangers into kindred spirits.',
      accent: '01',
    },
    {
      id: 'chapter-2',
      year: 'Chapter II',
      title: 'Growing Together',
      caption:
        'Through seasons of laughter, quiet support, and shared dreams, every step brought us closer to home.',
      accent: '02',
    },
    {
      id: 'chapter-3',
      year: 'Chapter III',
      title: 'Forever Begins',
      caption:
        'Surrounded by the blessings of our elders and loved ones, we now step hand-in-hand into a lifetime together.',
      accent: '03',
    },
  ] as StoryChapter[],
  events: [
    {
      id: 'haldi-sangeet',
      name: 'Haldi & Sangeet Ceremony',
      date: '18 Feb 2027',
      time: '5:00 PM',
      startIso: '2027-02-18T17:00:00+05:30',
      venue: 'Shree Garden Lawns',
      address: 'Shree Garden Lawns, Akola',
      mapUrl: 'https://maps.google.com/?q=Shree+Garden+Lawns+Akola',
      note: 'Dress code: Yellow, pastel & festive florals',
    },
    {
      id: 'wedding',
      name: 'Wedding',
      date: '20 Feb 2027',
      time: '11:30 AM',
      startIso: '2027-02-20T11:30:00+05:30',
      venue: 'Royal Palace Banquet Hall',
      address: 'Royal Palace Banquet Hall, Akola',
      mapUrl: 'https://maps.google.com/?q=Royal+Palace+Banquet+Hall+Akola',
      note: 'Valet parking available at the main gate',
    },
    {
      id: 'reception',
      name: 'Reception',
      date: '20 Feb 2027',
      time: '7:30 PM',
      startIso: '2027-02-20T19:30:00+05:30',
      venue: 'Royal Palace Banquet Hall',
      address: 'Royal Palace Banquet Hall, Akola',
      mapUrl: 'https://maps.google.com/?q=Royal+Palace+Banquet+Hall+Akola',
      note: 'Dress code: Traditional or formal evening attire',
    },
  ] as InviteEvent[],
  closing: 'Your presence will be the most precious gift.',
  familyList: 'Brothers & Sisters, Uncles & Aunts, All Family Members & Friends',
  footer: 'With love, Rohan & Kritika',
  rsvpPhone: '91XXXXXXXXXX',
  ui: {
    navFamily: 'Family',
    navDate: 'Date',
    navEvents: 'Events',
    withDivider: 'WITH',
    saveTheDateTitle: 'Save the Date',
    countdownLead: 'Counting down the moments until the celebration begins!',
    countdownPassed: 'The celebration has begun!',
    scratchLabel: 'SCRATCH',
    swipeToScratch: 'Swipe to scratch',
    clearedSuffix: '% cleared',
    scratchAgain: 'Scratch Again',
    timelineSubheading: 'Timeline',
    timelineHeading: 'Wedding Events',
    viewOnMap: 'View on Map',
    addToCalendar: 'Add to Calendar',
    thankYouTitle: 'Thank You',
    warmlyWelcomedBy: 'Warmly Welcomed By',
    shareOnWhatsApp: 'Share on WhatsApp',
    rsvpWhatsApp: 'RSVP on WhatsApp',
    callUs: 'Call Us',
    madeWithLove: 'Made with love',
    tapToOpen: 'TAP TO OPEN',
    coverCaption: 'For the wedding of Rohan & Kritika',
  } as InviteUiLabels,
};

export type InviteData = typeof INVITE_DATA;

export const INVITE_DATA_MR: InviteData = {
  ...INVITE_DATA,
  introLine: 'आमच्या कुटुंबांच्या आशीर्वादाने, आम्ही आपल्याला सस्नेह निमंत्रित करतो की आमच्या विवाह सोहळ्यास उपस्थित राहावे',
  groomFamilyText: 'रोहन, श्री. सुरेश कदम व सौ. मीना कदम यांचे चिरंजीव',
  brideFamilyText: 'कृतिका, श्री. अनिल देशमुख व सौ. सुनीता देशमुख यांची सुकन्या',
  quote: 'दोन जीव, एक हृदय, प्रेमाचा अनंत प्रवास.',
  events: [
    {
      ...INVITE_DATA.events[0],
      name: 'हळद व संगीत सोहळा',
    },
    {
      ...INVITE_DATA.events[1],
      name: 'शुभविवाह',
    },
    {
      ...INVITE_DATA.events[2],
      name: 'स्वागत समारंभ (रिसेप्शन)',
    },
  ],
  closing: 'आपली उपस्थिती हीच आमच्यासाठी सर्वात मोठी भेट आहे.',
  familyList: 'भाऊ व बहिणी, काका-काकी, मामा-मामी, सर्व परिवारजन आणि स्नेहीजन',
  footer: 'सस्नेह, रोहन व कृतिका',
  ui: {
    navFamily: 'परिवार',
    navDate: 'दिनांक',
    navEvents: 'सोहळे',
    withDivider: 'शुभ विवाह',
    saveTheDateTitle: 'Save the Date',
    countdownLead: 'शुभमंगल क्षणाची आतुरतेने प्रतीक्षा!',
    countdownPassed: 'विवाह सोहळा सुरू झाला आहे!',
    scratchLabel: 'SCRATCH',
    swipeToScratch: 'तारीख पाहण्यासाठी स्क्रॅच करा',
    clearedSuffix: '% पूर्ण',
    scratchAgain: 'पुन्हा पहा',
    timelineSubheading: 'कार्यक्रम',
    timelineHeading: 'विवाह सोहळे',
    viewOnMap: 'नकाशा पहा',
    addToCalendar: 'कॅलेंडरमध्ये जोडा',
    thankYouTitle: 'धन्यवाद',
    warmlyWelcomedBy: 'निमंत्रक',
    shareOnWhatsApp: 'WhatsApp वर शेअर करा',
    rsvpWhatsApp: 'WhatsApp वर प्रतिसाद द्या',
    callUs: 'संपर्क करा',
    madeWithLove: 'प्रेमाने साकारलेले',
    tapToOpen: 'उघडण्यासाठी टॅप करा',
    coverCaption: 'रोहन आणि कृतिका यांच्या शुभविवाहाचे निमंत्रण',
  },
};

export function getWeddingDateParts(iso: string = INVITE_DATA.countdownTargetIso) {
  const d = new Date(iso);
  const parts = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  }).formatToParts(d);

  const day = parts.find((p) => p.type === 'day')?.value ?? '20';
  const month = parts.find((p) => p.type === 'month')?.value ?? '02';
  const year = parts.find((p) => p.type === 'year')?.value ?? '2027';
  const weekday = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    timeZone: 'Asia/Kolkata',
  }).format(d);

  const dotDate = `${day}.${month}.${year}`;
  return {
    dotDate,
    weekday,
    fullLabel: `${dotDate} (${weekday})`,
  };
}
