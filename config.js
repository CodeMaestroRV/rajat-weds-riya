/* =========================================================
   EDIT EVERYTHING HERE — names, dates, venues, contacts.
   Dates are "YYYY-MM-DD"; times are 24-hour "HH:MM" in Indian time (IST).
   A field ending in "Hi" is the Hindi version of the field before it.
   After editing, run:  node tools/build.mjs
   (it refreshes the family page, the calendar files and the link preview).
   ========================================================= */

// Where the invitation will live once published (used for WhatsApp link previews).
const SITE_URL = "https://codemaestrorv.github.io/rajat-weds-riya/";

// Paste each venue's Google Maps pin link into `mapsUrl`.
// While it is empty, "Directions" searches Google Maps for `mapsQuery`.
const PLACES = {
  residence: {
    name: "Groom's Residence",
    nameHi: "निवास स्थान",
    address: "Ward No. 2, Hiranagar (Gurha-Priyan)",
    addressHi: "वार्ड नं. 2, हीरानगर (गुढ़ा-प्रियां)",
    mapsUrl: "",
    mapsQuery: "Ward No. 2, Hiranagar, Kathua, Jammu and Kashmir",
  },
  dewanResort: {
    name: "Dewan Resort",
    nameHi: "दीवान रिज़ॉर्ट",
    address: "Kathua",
    addressHi: "कठुआ",
    mapsUrl: "",
    mapsQuery: "Dewan Resort, Kathua, Jammu and Kashmir",
  },
  brahamLaxmi: {
    name: "Braham Laxmi",
    nameHi: "ब्रह्म लक्ष्मी",
    address: "Railway Road, Dayala Chack (Hiranagar), Kathua",
    addressHi: "रेलवे रोड, दयाला चक (हीरानगर), कठुआ",
    mapsUrl: "",
    mapsQuery: "Braham Laxmi, Railway Road, Dayala Chack, Hiranagar, Kathua",
  },
};

const CONFIG = {
  siteUrl: SITE_URL,

  groom: {
    name: "Rajat",
    nameHi: "रजत",
    deity: "Jai Kuldev Ji",
    deityHi: "जय कुलदेव जी",
    grandparents: "Grandson of Late Sh. Kartar Chand & Late Smt. Preeto Devi",
    grandparentsHi: "पौत्र — स्व. श्री करतार चंद एवं स्व. श्रीमती प्रीतो देवी",
    parents: "Son of Sh. Desh Bandhu & Smt. Veena Devi",
    parentsHi: "सुपुत्र — श्री देश बंधु एवं श्रीमती वीणा देवी",
    residence: "Ward No. 2, Hiranagar (Gurha-Priyan)",
    residenceHi: "वार्ड नं. 2, हीरानगर (गुढ़ा-प्रियां)",
  },
  bride: {
    name: "Riya",
    nameHi: "रिया",
    deity: "Jai Sujyoti Ji",
    deityHi: "जय सुज्योति जी",
    parents: "Daughter of Sh. Ashok Kumar & Smt. Anju Bala",
    parentsHi: "सुपुत्री — श्री अशोक कुमार एवं श्रीमती अंजू बाला",
  },

  family: "Verma Family",
  familyHi: "वर्मा परिवार",
  place: "Hiranagar · Kathua",
  placeHi: "हीरानगर · कठुआ",
  // Two links, each with its own cover date, countdown and WhatsApp preview:
  //   • the main link is for friends and shows only events marked `forFriends: true`
  //   • /family/ shows every ceremony
  // The countdown runs to `countdownTo`; fireworks start once it is reached.
  // `autoAdvance` turns the pages by themselves (see `autoAdvance` below).
  links: {
    friends: {
      title: "Rajat & Riya · Wedding Reception",
      description: "The Verma family warmly invites you to Rajat & Riya's wedding reception · Wednesday, 3 February 2027 · 8 PM · Braham Laxmi, Hiranagar",
      previewImage: "assets/images/og-friends.jpg",
      previewLabel: "Wedding Reception",
      themeColor: "#071230",
      coverDate: "2027-02-03",
      countdownTo: { date: "2027-02-03", time: "20:00" },
      autoAdvance: true,
    },
    family: {
      title: "Rajat & Riya · Wedding Invitation",
      description: "With the blessings of our elders, the Verma family invites you to the wedding of Rajat & Riya · 31 January 2027 · Hiranagar, Kathua",
      previewImage: "assets/images/og-family.jpg",
      previewLabel: "Wedding Invitation",
      themeColor: "#3a0511",
      coverDate: "2027-01-31",
      countdownTo: { date: "2027-01-31", time: "19:00" },
      autoAdvance: false,
    },
  },

  // After the envelope opens, each page stays up for these many seconds, then the next one slides in.
  // A thin gold bar at the bottom shows the time left. Any touch, scroll or key press pauses it, and it
  // carries on `resumeAfter` seconds after the guest stops. It stops at the last page.
  autoAdvance: {
    seconds: { home: 5, "ev-reception": 5, families: 5, kids: 5 },
    otherPages: 5,
    // A page taller than the screen first slides up to show its bottom part, which stays this long.
    restOfPage: 3,
    resumeAfter: 4,
  },

  // Shown in this order. `art` picks the illustration in art.js.
  events: [
    {
      id: "satsang",
      art: "diya",
      name: "Satsang",
      nameHi: "सत्संग",
      tagline: "Seeking divine blessings with devotion & prayer",
      taglineHi: "भक्ति एवं प्रार्थना से ईश्वर का आशीर्वाद",
      date: "2027-01-23",
      start: "12:00",
      place: PLACES.residence,
      theme: { bg1: "#e8873a", bg2: "#5c1806", accent: "#ffe2a6", ink: "#fff6ea", card: "rgba(50,10,0,0.26)", btnInk: "#5c1806" },
    },
    {
      id: "shagun",
      art: "kalash",
      name: "Shagun",
      nameHi: "शगुन",
      tagline: "An auspicious beginning, blessed by family",
      taglineHi: "परिवार के आशीर्वाद से शुभ शुरुआत",
      date: "2027-01-29",
      start: "11:00",
      place: PLACES.residence,
      theme: { bg1: "#c22a68", bg2: "#45072a", accent: "#ffd889", ink: "#fff0f6", card: "rgba(40,0,20,0.26)", btnInk: "#45072a" },
    },
    {
      id: "saant",
      art: "haldi",
      name: "Saant",
      nameHi: "सांत",
      tagline: "Haldi & vatna — a golden glow for the groom",
      taglineHi: "हल्दी-वटना से दूल्हे पर सुनहरा निखार",
      date: "2027-01-30",
      start: "10:00",
      place: PLACES.residence,
      theme: { bg1: "#ffe066", bg2: "#f29e1f", accent: "#7a3300", ink: "#4a2100", card: "rgba(255,251,236,0.72)", btnInk: "#fff8e6" },
    },
    {
      id: "sehra",
      art: "sehra",
      name: "Sehra Bandi",
      nameHi: "सेहरा बंदी",
      tagline: "The sacred sehra is tied upon the groom",
      taglineHi: "दूल्हे के सिर पर पावन सेहरा सजाने की रस्म",
      date: "2027-01-31",
      start: "17:00",
      end: "18:30",
      place: PLACES.residence,
      theme: { bg1: "#14806a", bg2: "#032a22", accent: "#f6d78a", ink: "#effbf6", card: "rgba(0,20,14,0.28)", btnInk: "#032a22" },
    },
    {
      id: "barat",
      art: "dhol",
      name: "Departure of Barat",
      nameHi: "बारात प्रस्थान",
      tagline: "The groom sets out with music, dhol & dance",
      taglineHi: "ढोल-नगाड़ों और नाच-गाने संग बारात की रवानगी",
      date: "2027-01-31",
      start: "19:00",
      place: PLACES.residence,
      to: PLACES.dewanResort, // shown as "Barat venue"
      theme: { bg1: "#6a2c9c", bg2: "#1a0833", accent: "#f7cf7a", ink: "#f6efff", card: "rgba(10,0,25,0.28)", btnInk: "#1a0833" },
    },
    {
      id: "wedding",
      art: "mandap",
      name: "Wedding Ceremony",
      nameHi: "शुभ विवाह",
      tagline: "Seven sacred vows around the holy fire",
      taglineHi: "पवित्र अग्नि के समक्ष सात फेरे, सात वचन",
      date: "2027-01-31",
      // No time on the card, so this note is shown instead of a time.
      timeNote: "Following the Barat arrival",
      timeNoteHi: "बारात आगमन के पश्चात",
      place: PLACES.dewanResort,
      theme: { bg1: "#8c1430", bg2: "#250209", accent: "#f8d98f", ink: "#fff4e4", card: "rgba(30,0,8,0.3)", btnInk: "#250209" },
    },
    {
      id: "reception",
      art: "chandelier",
      name: "Reception",
      nameHi: "स्वागत समारोह",
      forFriends: true,
      tagline: "An evening of celebration with family & friends",
      taglineHi: "परिवार और मित्रों संग उत्सव की एक शाम",
      // Used on the friends' link instead of `tagline`.
      friendsTagline: "Good music, great company & a night to remember!",
      friendsTaglineHi: "शानदार संगीत, प्यारे दोस्त और एक यादगार शाम!",
      date: "2027-02-03",
      start: "20:00",
      place: PLACES.brahamLaxmi,
      theme: { bg1: "#1d3c74", bg2: "#040a1c", accent: "#e8c56c", ink: "#eef2ff", card: "rgba(255,255,255,0.06)", btnInk: "#040a1c" },
    },
  ],

  kids: {
    message: "Mere Mamu ki Shaadi mein Zaroor Zaroor Aana!",
    messageHi: "मेरे मामू की शादी में ज़रूर ज़रूर आना!",
    by: "Devishi Verma",
    byHi: "देविशी वर्मा",
  },

  rsvp: [
    { name: "Mrs. Monika & Mr. Ankush", nameHi: "श्रीमती मोनिका एवं श्री अंकुश", relation: "Sister & Brother-in-law", relationHi: "बहन एवं जीजा जी" },
    { name: "Mr. Sahil Verma", nameHi: "श्री साहिल वर्मा", relation: "Brother", relationHi: "भाई" },
    { name: "Mr. Ganesh Dass", nameHi: "श्री गणेश दास", relation: "Uncle", relationHi: "अंकल" },
    { name: "Mr. Bue Lal", nameHi: "श्री बूए लाल", relation: "Uncle", relationHi: "अंकल" },
  ],

  // Shown under "With compliments from"; each becomes a tap-to-call button.
  phones: ["9149673331", "9697297008"],
  // The "RSVP on WhatsApp" button messages this number.
  whatsapp: "9149673331",

  // Drop the song file at this path. If it is missing, the music button stays hidden.
  music: { src: "assets/music/song.mp3", volume: 0.55 },
};
