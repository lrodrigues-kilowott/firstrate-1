// Norwegian content update supplied by the client (profiles + About intro). English is intentionally untouched until supplied.
// Applied by build-seed.mjs to the extracted prototype docs, so `npm run seed:import` pushes the same text to Sanity.
const block = (id, text) => ({ _type: 'block', _key: `u${id}`, style: 'normal', markDefs: [], children: [{ _type: 'span', _key: `u${id}s`, text, marks: [] }] });
const set = (obj, key, no) => { obj[key] = { ...(obj[key] || {}), no }; };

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

export function applyContentUpdates(docs) {
  const about = docs.find(d => d._id === 'page-about');
  set(about.intro, 'lead', ABOUT.lead); set(about.intro, 'paras', ABOUT.paras);
  for (const [id, u] of Object.entries(PEOPLE)) {
    const p = docs.find(d => d._id === id);
    set(p, 'homeRole', u.role + u.homeLoc); set(p, 'teamRole', u.role); set(p, 'profileRole', u.role.toUpperCase());
    set(p, 'bio', u.bio.map((t, i) => block(`${id.slice(7)}${i}`, t)));
    set(p, 'areasHeading', 'Kjernekompetanse:'); set(p, 'areas', u.areas);
    if (p.bioHeading) set(p, 'bioHeading', p.bioHeading.no); // heading kept as is
  }
}
