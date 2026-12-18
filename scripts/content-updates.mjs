// Content update supplied by the client (profiles + About intro). Norwegian is the client's text; English is a translation of it (to be reviewed by the client).
// Applied by build-seed.mjs to the extracted prototype docs, so `npm run seed:import` pushes the same text to Sanity.
const block = (id, text) => ({ _type: 'block', _key: `u${id}`, style: 'normal', markDefs: [], children: [{ _type: 'span', _key: `u${id}s`, text, marks: [] }] });
const set = (obj, key, no, en) => { obj[key] = { ...(obj[key] || {}), no, ...(en !== undefined ? { en } : {}) }; };

const ABOUT = {
  lead: 'Gode resultater skapes av mennesker. Derfor hjelper vi virksomheter med å finne, tilføre og utvikle lederne og organisasjonene de trenger for å lykkes.',
  paras: [
    'Firstrate Consulting er et kompetansehus innen mennesker, organisasjon og ledelse. Vi bistår eiere, styrer og ledere gjennom tre sentrale tjenesteområder:',
    'Lederrekruttering: Vi finner ledere med kompetansen, motivasjonen og gjennomføringsevnen som kreves for å realisere virksomhetens strategi.',
    'Interimledelse: Vi tilfører erfarne ledere som raskt kan ta ansvar, sikre kontinuitet og skape fremdrift i kritiske perioder.',
    'Leder- og organisasjonsutvikling: Vi utvikler ledere, team og organisasjoner for å styrke samspill, lederskap og gjennomføringsevne.',
    'Rådgiverne våre har selv stått i krevende lederroller. Vi forstår hva som står på spill når en nøkkelperson skal ansettes, når organisasjonen er i endring, eller når strategien ikke gir ønskede resultater. Derfor ser vi alltid mennesker, kultur, strategi og forretning i sammenheng.',
    'Vi kombinerer praktisk ledererfaring med forskningsbaserte metoder, moderne teknologi og tydelige råd. Vi stiller spørsmålene som avdekker det reelle behovet, utfordrer når det er nødvendig og følger prosessen tett fra beslutning til resultat.',
    'Firstrate Consulting har kontorer i Oslo, Stavanger, Fredrikstad og Hønefoss. Ambisjonen vår er å være den foretrukne samarbeidspartneren for virksomheter som vil skape bedre resultater gjennom mennesker og ledelse.',
    'Vi tilfører reell verdi - med ekte mennesker.',
  ],
};

const ABOUT_EN = {
  lead: 'Great results are created by people. That is why we help organisations find, bring in and develop the leaders and organisations they need to succeed.',
  paras: [
    'Firstrate Consulting is a consultancy in people, organisation and leadership. We support owners, boards and leaders through three core service areas:',
    'Leadership recruitment: We find leaders with the competence, motivation and drive to deliver that the organisation’s strategy requires.',
    'Interim management: We bring in experienced leaders who can quickly take responsibility, ensure continuity and create momentum in critical periods.',
    'Leadership and organisational development: We develop leaders, teams and organisations to strengthen collaboration, leadership and the ability to deliver.',
    'Our advisers have held demanding leadership roles themselves. We understand what is at stake when a key person is to be hired, when the organisation is changing, or when the strategy is not delivering the desired results. That is why we always see people, culture, strategy and business as a whole.',
    'We combine practical leadership experience with research-based methods, modern technology and clear advice. We ask the questions that uncover the real need, challenge when necessary and follow the process closely from decision to result.',
    'Firstrate Consulting has offices in Oslo, Stavanger, Fredrikstad and Hønefoss. Our ambition is to be the preferred partner for organisations that want to create better results through people and leadership.',
    'We add real value – with real people.',
  ],
};
const PEOPLE = {
  'person-mats': {
    role: 'Grunnlegger og daglig leder', homeLoc: ' · Stavanger',
    bio: [
      'Mats Løstegård er grunnlegger og daglig leder i Firstrate Consulting. Han har omfattende erfaring innen Executive Search, leder- og topplederrekruttering, strategisk rådgivning og forretningsutvikling.',
      'Som erfaren forretningsutvikler, gründer og virksomhetsleder kombinerer Mats sterk kommersiell forståelse med inngående kompetanse innen mennesker, organisasjon og ledelse. Han bistår eiere, styrer og toppledere i en av deres viktigste beslutninger: å identifisere og tiltrekke ledere som kan omsette strategiske ambisjoner til målbare resultater og langsiktig verdiskaping.',
      'Mats etablerte Firstrate Consulting i 2021 med en tydelig overbevisning: Den største verdien i et selskap er menneskene som jobber der. Med dette som utgangspunkt har han bygget et kompetansehus som hjelper kundene med å skape reell verdi gjennom ekte menneskelig innsikt.',
      'Hans primære fagområde er Executive Search til strategisk viktige lederstillinger. Han har bred bransjeerfaring, med særlig innsikt i energi, industri, teknologi og vekstselskaper.',
      'Før han etablerte Firstrate Consulting, arbeidet Mats i flere år med Executive Search. Tidligere i karrieren var han kommersiell pilot i SAS og Air Atlanta Icelandic. Den tverrfaglige bakgrunnen har gitt ham en rolig og analytisk tilnærming, et sterkt internasjonalt perspektiv og erfaring fra USA, Asia og Midtøsten.',
      'Mats har en bachelorgrad i internasjonal markedsføring fra Handelshøyskolen BI, inkludert studier ved Fudan University i Shanghai. Han har også pilotutdanning fra Luftfartsskolen og Hillsboro Aviation i Portland, Oregon. I tillegg er han sertifisert av Master People i evne-, personlighet-, atferds- og motivasjonsanalyser.',
    ],
    areas: ['Executive Search', 'Topplederrekruttering', 'Strategisk rådgivning', 'Forretningsutvikling'],
  },
  'person-linda': {
    role: 'Seniorrådgiver, partner, medeier og kommersiell leder', homeLoc: '',
    bio: [
      'Linda Lillebø er seniorrådgiver, partner, medeier og kommersiell leder i Firstrate Consulting. Hun har en sentral rolle i selskapets kommersielle utvikling og bistår samtidig kunder med leder- og topplederrekruttering, lederutvikling og strategisk forretningsutvikling.',
      'Linda har bred ledererfaring fra bank og finans, media, salg og rekruttering. Hun har blant annet vært banksjef, salgssjef, senior prosjektleder og daglig leder. Hun har ledet team, utviklet nye forretningsområder og drevet større endrings- og implementeringsprosesser. Hun har også grunnlagt og bygget opp sitt eget rekrutteringsbyrå, noe som har gitt henne verdifull erfaring med rekrutteringsfaget, entreprenørskap og virksomhetsutvikling.',
      'Hun kombinerer et skarpt kommersielt blikk med varme og en oppriktig interesse for menneskene hun møter. Erfaringen fra både leder- og rådgiverroller gjør at hun raskt forstår kundens situasjon, stiller spørsmålene som bringer prosessen videre, og ser sammenhengen mellom strategi, organisasjon og ledelse.',
      'Linda er kjent for å være tydelig, energisk og direkte, samtidig som hun skaper trygghet og tillit. Hun utfordrer når det er nødvendig, skaper fremdrift og trives best når ambisjoner skal omsettes til konkrete resultater.',
      'Linda har utdanning innen økonomi og markedsføring fra Handelshøyskolen BI. Hun er sertifisert i Masters psykometriske testverktøy for rekruttering, samt i EASI for kartlegging av atferds- og motivasjonsstiler innen leder- og teamutvikling.',
    ],
    areas: ['Leder- og topplederrekruttering', 'Lederutvikling', 'Kommersiell strategi', 'Forretningsutvikling'],
  },
  'person-lee': {
    role: 'Seniorrådgiver', homeLoc: ' · Oslo og Fredrikstad',
    bio: [
      'Lee Harald har over 14 års erfaring innen rekruttering, Talent Acquisition og operativ ledelse. Han har bistått virksomheter i både privat og offentlig sektor med å tiltrekke teknisk og strategisk nøkkelkompetanse, og er spesialisert på Executive Search for leder-, spesialist- og teknologitunge roller i komplekse organisasjoner.',
      'Som seniorrådgiver i Firstrate Consulting hjelper Lee Harald selskaper i vekst med å sikre riktig kompetanse på strategisk viktige nivåer. Gjennom målrettede søk og tett samarbeid med ledelse og styre bidrar han til varige rekrutteringer som styrker konkurransekraften og organisasjonsutviklingen.',
      'Arbeidsformen hans kombinerer kvalitet, tempo og presisjon. Ved å sette seg grundig inn i virksomhetens strategi, kultur og behov identifiserer han kandidater som kan skape verdi fra første dag og bidra over tid.',
    ],
    areas: ['Executive Search', 'Talent Acquisition', 'Lederrekruttering', 'Spesialistroller og teknologitunge organisasjoner'],
  },
  'person-wendy': {
    role: 'Seniorrådgiver', homeLoc: ' · Oslo og Hønefoss',
    bio: [
      'Wendy Skjellnan har over 20 års erfaring som rådgiver innen lederrekruttering, organisasjonsutvikling og endringsledelse. Hun har solid HR-bakgrunn fra internasjonale selskaper innen industri, varehandel og bemanning, og har bistått virksomheter i både offentlig og privat sektor, blant annet innen finans, direktorater, helserelaterte fagområder samt bygg og anlegg.',
      'Hun har ledet og vært rådgiver i organisasjonsutviklingsprosesser knyttet til oppkjøp, nedbemanning og større omstillinger. Wendy har også lang erfaring med utvikling av ledere og team, individuell coaching og lederrådgivning. Den brede styreerfaringen gjør henne godt rustet til å hjelpe kunder med å sette sammen effektive og komplementære styrer med riktig balanse mellom kompetanse og perspektiver.',
      'I Firstrate Consulting arbeider Wendy med lederrekruttering og utviklingsprosesser som styrker individer, team og organisasjoner. Den lange og brede erfaringen fra ulike bransjer gjør at hun kan se komplekse utfordringer fra flere perspektiver og omsette innsikt til praktisk fremdrift.',
      'Wendy er kjent som en ærlig, lojal og lyttende rådgiver. Hun bygger sterke relasjoner, skaper tillit og kombinerer nærvær med tydelige råd. Bærekraft og mangfold er sentrale fokusområder i arbeidet hennes, med et særlig engasjement for å få flere kvinner inn i lederroller.',
      'Wendy er utdannet psykoterapeut ved Norsk Gestaltinstitutt Høyskole og har gjennomført flere videreutdanninger. Hun har også studert administrative fag og styrekompetanse ved Handelshøyskolen BI og er sertifisert i flere anerkjente kartleggings- og utviklingsverktøy.',
    ],
    areas: ['Lederrekruttering', 'Organisasjonsutvikling', 'Endringsledelse', 'Styresammensetning', 'Leder- og teamutvikling'],
  },
  'person-monica': {
    role: 'Seniorrådgiver - leder- og organisasjonsutvikling', homeLoc: '',
    bio: [
      'Monica Drage-Bergli har over 20 års erfaring innen ledelse, salg og menneskelig utvikling. I Firstrate bistår hun ledere, ledergrupper og virksomheter med leder- og organisasjonsutvikling, prestasjonsutvikling og strategiske endringsprosesser.',
      'Hun har bred operativ og kommersiell ledererfaring, med 17 år som salgssjef og seks år som daglig leder. Som gründer av Utviklingscoach har hun utviklet og gjennomført lederutviklingsprogrammer for både enkeltledere og virksomheter.',
      'Monica kombinerer sterk kommersiell forståelse med inngående kompetanse innen menneskelig atferd, emosjonell intelligens og ledelse. Hun er mental trener og EQ-terapeut. Med over 2 500 individuelle coachingsamtaler har hun solid innsikt i hva som fremmer og hemmer utvikling, prestasjon og samspill.',
      'Hun er kjent for å være tydelig, modig og varm, med en særlig evne til å skape tillit, utfordre etablerte tankemønstre og omsette innsikt til handling. Monica brenner for å utvikle trygge og robuste ledere som bygger sterke team, utvikler gode organisasjonskulturer og skaper varige resultater gjennom mennesker.',
    ],
    areas: ['Leder- og organisasjonsutvikling', 'Prestasjonsutvikling', 'Strategiske endringsprosesser', 'Mental trening og emosjonell intelligens'],
  },
};

const EN = {
 "person-mats": {
  "role": "Founder and Managing Director",
  "areas": [
   "Executive Search",
   "Senior leadership recruitment",
   "Strategic advisory",
   "Business development"
  ],
  "bio": [
   "Mats Løstegård is the founder and managing director of Firstrate Consulting. He has extensive experience in Executive Search, leadership and senior leadership recruitment, strategic advisory and business development.",
   "As an experienced business developer, entrepreneur and business leader, Mats combines strong commercial understanding with deep expertise in people, organisation and leadership. He supports owners, boards and senior leaders in one of their most important decisions: identifying and attracting leaders who can turn strategic ambitions into measurable results and long-term value creation.",
   "Mats established Firstrate Consulting in 2021 with a clear conviction: the greatest asset of a company is the people who work there. On that basis he has built a consultancy that helps clients create real value through genuine human insight.",
   "His primary field is Executive Search for strategically important leadership positions. He has broad industry experience, with particular insight into energy, industry, technology and growth companies.",
   "Before establishing Firstrate Consulting, Mats worked with Executive Search for several years. Earlier in his career he was a commercial pilot with SAS and Air Atlanta Icelandic. This multidisciplinary background has given him a calm and analytical approach, a strong international perspective and experience from the USA, Asia and the Middle East.",
   "Mats holds a bachelor’s degree in international marketing from BI Norwegian Business School, including studies at Fudan University in Shanghai. He also has pilot training from Luftfartsskolen and Hillsboro Aviation in Portland, Oregon. In addition, he is certified by Master People in ability, personality, behaviour and motivation assessments."
  ]
 },
 "person-linda": {
  "role": "Senior Adviser, Partner, Co-owner and Commercial Lead",
  "areas": [
   "Leadership and senior leadership recruitment",
   "Leadership development",
   "Commercial strategy",
   "Business development"
  ],
  "bio": [
   "Linda Lillebø is a senior adviser, partner, co-owner and commercial lead at Firstrate Consulting. She plays a central role in the company’s commercial development while also supporting clients with leadership and senior leadership recruitment, leadership development and strategic business development.",
   "Linda has broad leadership experience from banking and finance, media, sales and recruitment. Among other roles she has been a bank manager, sales director, senior project manager and managing director. She has led teams, developed new business areas and driven major change and implementation processes. She has also founded and built her own recruitment agency, which has given her valuable experience of the recruitment profession, entrepreneurship and business development.",
   "She combines a sharp commercial eye with warmth and a genuine interest in the people she meets. Her experience from both leadership and adviser roles means she quickly understands the client’s situation, asks the questions that move the process forward, and sees the connection between strategy, organisation and leadership.",
   "Linda is known for being clear, energetic and direct, while creating safety and trust. She challenges when necessary, creates momentum and thrives when ambitions are to be turned into concrete results.",
   "Linda has education in economics and marketing from BI Norwegian Business School. She is certified in Master’s psychometric testing tools for recruitment, and in EASI for mapping behavioural and motivational styles in leadership and team development."
  ]
 },
 "person-lee": {
  "role": "Senior Adviser",
  "areas": [
   "Executive Search",
   "Talent Acquisition",
   "Leadership recruitment",
   "Specialist roles and technology-heavy organisations"
  ],
  "bio": [
   "Lee Harald has more than 14 years of experience in recruitment, Talent Acquisition and operational management. He has helped organisations in both the private and public sectors attract technical and strategic key competence, and specialises in Executive Search for leadership, specialist and technology-heavy roles in complex organisations.",
   "As a senior adviser at Firstrate Consulting, Lee Harald helps growing companies secure the right competence at strategically important levels. Through targeted searches and close cooperation with management and the board, he contributes to lasting recruitments that strengthen competitiveness and organisational development.",
   "His way of working combines quality, pace and precision. By getting thoroughly acquainted with the organisation’s strategy, culture and needs, he identifies candidates who can create value from day one and contribute over time."
  ]
 },
 "person-wendy": {
  "role": "Senior Adviser",
  "areas": [
   "Leadership recruitment",
   "Organisational development",
   "Change management",
   "Board composition",
   "Leadership and team development"
  ],
  "bio": [
   "Wendy Skjellnan has more than 20 years of experience as an adviser in leadership recruitment, organisational development and change management. She has a solid HR background from international companies in industry, retail and staffing, and has supported organisations in both the public and private sectors, including finance, government directorates, health-related fields and construction.",
   "She has led and advised on organisational development processes linked to acquisitions, downsizing and major restructurings. Wendy also has long experience in developing leaders and teams, individual coaching and leadership advice. Her broad board experience makes her well equipped to help clients put together effective and complementary boards with the right balance of competence and perspectives.",
   "At Firstrate Consulting, Wendy works with leadership recruitment and development processes that strengthen individuals, teams and organisations. Her long and broad experience from different industries means she can see complex challenges from several perspectives and turn insight into practical progress.",
   "Wendy is known as an honest, loyal and attentive adviser. She builds strong relationships, creates trust and combines presence with clear advice. Sustainability and diversity are central focus areas in her work, with a particular commitment to getting more women into leadership roles.",
   "Wendy is a trained psychotherapist from the Norwegian Gestalt Institute University College and has completed several further education programmes. She has also studied administrative subjects and board competence at BI Norwegian Business School and is certified in several recognised assessment and development tools."
  ]
 },
 "person-monica": {
  "role": "Senior Adviser – Leadership and Organisational Development",
  "areas": [
   "Leadership and organisational development",
   "Performance development",
   "Strategic change processes",
   "Mental training and emotional intelligence"
  ],
  "bio": [
   "Monica Drage-Bergli has more than 20 years of experience in management, sales and human development. At Firstrate she supports leaders, leadership teams and organisations with leadership and organisational development, performance development and strategic change processes.",
   "She has broad operational and commercial leadership experience, with 17 years as a sales director and six years as a managing director. As the founder of Utviklingscoach, she has developed and delivered leadership development programmes for both individual leaders and organisations.",
   "Monica combines strong commercial understanding with deep expertise in human behaviour, emotional intelligence and leadership. She is a mental coach and EQ therapist. With more than 2,500 individual coaching conversations, she has solid insight into what promotes and hinders development, performance and collaboration.",
   "She is known for being clear, courageous and warm, with a particular ability to create trust, challenge established thought patterns and turn insight into action. Monica is passionate about developing safe and robust leaders who build strong teams, develop good organisational cultures and create lasting results through people."
  ]
 }
};

export function applyContentUpdates(docs) {
  const about = docs.find(d => d._id === 'page-about');
  set(about.intro, 'lead', ABOUT.lead, ABOUT_EN.lead); set(about.intro, 'paras', ABOUT.paras, ABOUT_EN.paras);
  for (const [id, u] of Object.entries(PEOPLE)) {
    const p = docs.find(d => d._id === id);
    const e = EN[id];
    const locEn = { ' · Stavanger': ' · Stavanger', ' · Oslo og Fredrikstad': ' · Oslo and Fredrikstad', ' · Oslo og Hønefoss': ' · Oslo and Hønefoss', '': '' }[u.homeLoc];
    set(p, 'homeRole', u.role + u.homeLoc, e.role + locEn); set(p, 'teamRole', u.role, e.role); set(p, 'profileRole', u.role.toUpperCase(), e.role.toUpperCase());
    set(p, 'bio', u.bio.map((t, i) => block(`${id.slice(7)}${i}`, t)), e.bio.map((t, i) => block(`${id.slice(7)}e${i}`, t)));
    set(p, 'areasHeading', 'Kjernekompetanse:', 'Core competence:'); set(p, 'areas', u.areas, e.areas);
    // Lee: surname dropped everywhere, per client
    if (id === 'person-lee') { set(p, 'name', 'Lee Harald', 'Lee Harald'); set(p.image, 'alt', 'Lee Harald, ' + u.role, 'Lee Harald, ' + e.role); }
  }
}
