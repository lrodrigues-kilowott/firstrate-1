// Source of the SEO/AEO copy. Run: node scripts/seo-copy.mjs  ->  writes src/data/seo.json and validates lengths.
// Facts come only from the existing site content. Anything unconfirmed is a TODO(client) string; those are shown on test builds only.
import fs from 'node:fs';

const services = [
  {
    id: 'service-executivesearch', slug: { no: 'executive-search', en: 'executive-search' },
    title: { no: 'Executive search', en: 'Executive search' },
    seoTitle: { no: 'Executive search i Norge | Firstrate', en: 'Executive search in Norway | Firstrate' },
    seoDesc: { no: 'Executive search fra Firstrate: diskret søk etter ledere som ikke er aktivt på jobbmarkedet. Kontorer i Oslo, Stavanger, Fredrikstad og Hønefoss.', en: 'Executive search from Firstrate: a discreet search for leaders who are not actively looking. Offices in Oslo, Stavanger, Fredrikstad and Hønefoss.' },
    answer: {
      no: 'Executive search er et diskret søk etter ledere og nøkkelpersoner som ikke er aktivt på jobbsøk. Tjenesten passer for virksomheter som skal besette en kritisk lederstilling. Vi lager en kandidatprofil sammen med deg, søker målrettet i vårt nettverk og markedet, og leverer kandidater som passer både rollen og kulturen.',
      en: 'Executive search is a discreet search for leaders and key people who are not actively looking for a job. It suits organisations that need to fill a critical leadership role. We build the candidate profile with you, search the market and our network in a targeted way, and deliver candidates who fit both the role and the culture.',
    },
    faqs: [
      { q: { no: 'Hva er executive search, og når trenger man det?', en: 'What is executive search, and when do you need it?' },
        a: { no: 'Executive search er et diskret søk etter kandidater som ikke er på aktivt jobbsøk, basert på en nøye utarbeidet kandidatprofil. Du trenger det når en leder- eller nøkkelrolle er avgjørende for resultatene, når de beste kandidatene sitter i andre jobber, eller når søket må skje uten offentlig oppmerksomhet.', en: 'Executive search is a discreet search for candidates who are not actively job hunting, based on a carefully developed candidate profile. You need it when a leadership or key role is decisive for results, when the best candidates already hold other jobs, or when the search must happen without public attention.' } },
      { q: { no: 'Hva er forskjellen på rekruttering og executive search?', en: 'What is the difference between recruitment and executive search?' },
        a: { no: 'Rekruttering dekker et konkret bemanningsbehov, ofte med annonsering og aktiv kandidatsøk. Executive search er et diskret, direkte søk etter personer som ikke er på jobbmarkedet, vanligvis til ledere og nøkkelroller. Begge har en strukturert prosess, men executive search er mer målrettet og krever mer av nettverk og markedskunnskap.', en: 'Recruitment covers a specific staffing need, often with advertising and active candidate search. Executive search is a discreet, direct approach to people who are not on the job market, usually for leaders and key roles. Both follow a structured process, but executive search is more targeted and relies more on network and market knowledge.' } },
      { q: { no: 'Hvordan foregår et executive search-oppdrag hos Firstrate?', en: 'How does an executive search assignment work at Firstrate?' },
        a: { no: 'Vi starter med en grundig behovsanalyse og kravspesifikasjon sammen med deg. Deretter søker vi målrettet og tar direkte kontakt med relevante kandidater. Kandidatene vurderes og kvalitetssikres gjennom en strukturert utvelgelse. Hele prosessen håndteres diskret, fra første kontakt til signert kontrakt.', en: 'We start with a thorough needs analysis and requirements specification together with you. We then search in a targeted way and approach relevant candidates directly. Candidates are assessed and quality-assured through a structured selection. The whole process is handled discreetly, from first contact to signed contract.' } },
      { q: { no: 'Hva koster et executive search-oppdrag?', en: 'What does an executive search assignment cost?' },
        a: { no: 'Prisen avhenger av rollen, hvor krevende søket er og hvor mye av prosessen vi tar ansvar for. Vi tilpasser oppdraget til behovet ditt. Ta kontakt og beskriv stillingen, så forklarer vi hva som inngår og hva det koster for akkurat ditt oppdrag, før du bestemmer deg.', en: 'The price depends on the role, how demanding the search is and how much of the process we take responsibility for. We tailor the assignment to your need. Get in touch and describe the position, and we will explain what is included and what it costs for your specific assignment before you decide.' },
        todo: 'TODO(client): price range or fee model for executive search' },
    ],
    related: ['service-rekruttering', 'service-leispesialist', 'service-talentacquisition'],
  },
  {
    id: 'service-leispesialist', slug: { no: 'interimledelse', en: 'interim-management' },
    title: { no: 'Interimledelse – lei en spesialist', en: 'Interim management – hire a specialist' },
    seoTitle: { no: 'Interimledelse og interimleder | Firstrate', en: 'Interim management and interim leaders | Firstrate' },
    seoDesc: { no: 'Trenger du en interimleder eller spesialist? Firstrate leverer erfarne ledere, HR- og rekrutteringsspesialister som skaper verdi fra dag én.', en: 'Need an interim leader or specialist? Firstrate provides experienced leaders, HR and recruitment specialists who step in fast and add value from day one.' },
    answer: {
      no: 'Interimledelse gir deg rask tilgang til en erfaren leder eller spesialist når behovet er der, men kapasiteten ikke strekker til. Tjenesten passer for virksomheter med prosjekter, permisjoner, vekst eller høy rekrutteringsaktivitet. Våre konsulenter går rett inn i rollen og skaper verdi fra dag én, i den form du trenger.',
      en: 'Interim management gives you fast access to an experienced leader or specialist when the need is there but capacity falls short. It suits organisations with projects, leave, growth or high recruitment activity. Our consultants step straight into the role and add value from day one, in the form you need.',
    },
    faqs: [
      { q: { no: 'Hva er interimledelse, og hva kan dere stille med?', en: 'What is interim management, and what can you provide?' },
        a: { no: 'Interimledelse betyr å hente inn en erfaren person midlertidig. Vi leverer rekruttering for leie, HR for leie og ledelse for leie: en rekrutteringsspesialist, en HR-rådgiver med operativ og strategisk erfaring, eller en leder til prosjekt eller interimsroller. Løsningen tilpasses behovet ditt.', en: 'Interim management means bringing in an experienced person temporarily. We provide recruitment for hire, HR for hire and management for hire: a recruitment specialist, an HR adviser with operational and strategic experience, or a leader for project-based or interim roles. The solution is tailored to your need.' } },
      { q: { no: 'Hvor raskt kan en interimleder starte?', en: 'How quickly can an interim leader start?' },
        a: { no: 'Det avhenger av behovet og av hvem som passer best. Våre konsulenter går rett inn i rollen og skaper verdi fra dag én. Beskriv situasjonen din, så sier vi hva som er realistisk oppstart. Behovet kan komme brått, og vi legger opp løsningen for å være fleksibel, effektiv og trygg.', en: 'It depends on the need and on who fits best. Our consultants step straight into the role and add value from day one. Describe your situation and we will tell you what a realistic start date is. Needs can arise suddenly, and we shape the solution to be flexible, efficient and secure.' },
        todo: 'TODO(client): typical time from request to start for an interim leader' },
      { q: { no: 'Hva koster en interimleder?', en: 'What does an interim leader cost?' },
        a: { no: 'Prisen avhenger av rollen, hvor lenge du trenger støtten og hvor mye ansvar konsulenten skal ha. Vi tilpasser løsningen til behovet ditt. Ta kontakt og fortell hva du trenger, så beskriver vi hva som inngår og hva det koster, slik at du kan vurdere det mot behovet ditt.', en: 'The price depends on the role, how long you need the support and how much responsibility the consultant will carry. We tailor the solution to your need. Get in touch and tell us what you need, and we will describe what is included and what it costs, so you can weigh it against your need.' },
        todo: 'TODO(client): price range for interim leaders / specialists for hire' },
      { q: { no: 'Når bør man hente inn en interimleder eller spesialist?', en: 'When should you bring in an interim leader or specialist?' },
        a: { no: 'Typiske situasjoner er høy rekrutteringsaktivitet eller manglende kapasitet, prosjekter, permisjoner, vekstperioder og midlertidig behov for HR- eller lederkompetanse. En interimløsning gir deg erfaring umiddelbart, uten å binde virksomheten til en fast ansettelse mens behovet fortsatt er uavklart, og kan trappes opp eller ned underveis.', en: 'Typical situations are high recruitment activity or a lack of capacity, projects, leave, periods of growth and a temporary need for HR or leadership expertise. An interim solution gives you experience immediately, without tying the organisation to a permanent hire while the need is still unclear.' } },
    ],
    related: ['service-executivesearch', 'service-rekruttering', 'service-ledelse'],
  },
  {
    id: 'service-lederutvikling', slug: { no: 'lederutvikling', en: 'leadership-development' },
    title: { no: 'Lederutvikling', en: 'Leadership development' },
    seoTitle: { no: 'Lederutvikling for ledere og ledergrupper | Firstrate', en: 'Leadership development for leaders and teams | Firstrate' },
    seoDesc: { no: 'Lederutvikling fra Firstrate: lederprogrammer, individuell lederstøtte og utvikling av ledergrupper, kultur og samarbeid i hele Norge.', en: 'Leadership development from Firstrate: leadership programmes, individual leader support and development of leadership teams, culture and collaboration.' },
    answer: {
      no: 'Lederutvikling styrker ledere, ledergrupper og kulturen rundt dem. Tjenesten passer for nye og erfarne ledere og for virksomheter i endring. Vi kombinerer lederprogrammer, individuell sparring og arbeid med ledergruppen, med gode planer for både grupper og enkeltpersoner.',
      en: 'Leadership development strengthens leaders, leadership teams and the culture around them. It suits new and experienced leaders and organisations going through change. We combine leadership programmes, individual sparring and work with the leadership team, with sound plans for both groups and individuals.',
    },
    faqs: [
      { q: { no: 'Hvordan foregår en lederutviklingsprosess hos Firstrate?', en: 'How does a leadership development process work at Firstrate?' },
        a: { no: 'Vi tilpasser prosessen til virksomheten og de lederne det gjelder. Den kan bestå av lederprogrammer, individuell støtte som sparringspartner, arbeid med ledergruppens samarbeid og kultur, og støtte under press og endring. Vi lager gode planer for både grupper og enkeltpersoner, og støtter konstruktivt og respektfullt.', en: 'We tailor the process to the organisation and the leaders involved. It can consist of leadership programmes, individual support as a sparring partner, work on the leadership team’s collaboration and culture, and support under pressure and change. We build sound plans for both groups and individuals, and support them constructively and respectfully.' } },
      { q: { no: 'Hvem passer lederutvikling for?', en: 'Who is leadership development for?' },
        a: { no: 'Den passer for nye ledere som trenger en god start, erfarne ledere som vil utvikle seg videre, og ledergrupper som vil styrke samarbeid og kultur. Den passer også for ledere som står i vekst, endring eller krevende situasjoner, og for den som trenger råd om karrierevalg i en omstillingsfase.', en: 'It suits new leaders who need a good start, experienced leaders who want to keep developing, and leadership teams that want to strengthen collaboration and culture. It also suits leaders facing growth, change or demanding situations, and anyone who needs advice on career choices during a period of transition.' } },
      { q: { no: 'Kan en enkelt leder få individuell støtte?', en: 'Can an individual leader get one-to-one support?' },
        a: { no: 'Ja. Vi tilbyr individuell lederstøtte, der en erfaren og trygg sparringspartner hjelper nye og erfarne ledere, for eksempel med introduksjon til lederrollen, prioritering, kommunikasjon og lederskap under press. Støtten kan stå alene eller inngå i et større utviklingsløp for hele virksomheten.', en: 'Yes. We offer individual leader support, where an experienced and trusted sparring partner helps new and experienced leaders, for example with the introduction to the leadership role, prioritising, communication and leading under pressure. The support can stand alone or be part of a wider development path for the whole organisation.' } },
      { q: { no: 'Hvem hos Firstrate jobber med lederutvikling?', en: 'Who at Firstrate works with leadership development?' },
        a: { no: 'Lederutvikling leveres av våre rådgivere Monica Drage-Bergli, Wendy Skjellnan og Anne May Brauther. De har bakgrunn fra ledelse, HR og organisasjonsutvikling og kombinerer erfaring med et ønske om å støtte mennesker konstruktivt. Du finner profilene deres på siden Om Firstrate, med kontaktinformasjon.', en: 'Leadership development is delivered by our advisers Monica Drage-Bergli, Wendy Skjellnan and Anne May Brauther. They have backgrounds in leadership, HR and organisational development and combine experience with a wish to support people constructively. You will find their profiles on the About Firstrate page, with contact details.' } },
    ],
    related: ['service-ledelse', 'service-leispesialist', 'service-executivesearch'],
  },
  {
    id: 'service-rekruttering', slug: { no: 'rekruttering', en: 'recruitment' },
    title: { no: 'Rekruttering', en: 'Recruitment' },
    seoTitle: { no: 'Rekrutteringsbyrå for ledere og spesialister | Firstrate', en: 'Recruitment agency for leaders and specialists | Firstrate' },
    seoDesc: { no: 'Rekrutteringsbyrå med kompetansehus-tilnærming: trygg og profesjonell rekruttering av spesialister, mellomledere og toppledere i Norge.', en: 'A recruitment agency with a consultancy approach: secure, professional recruitment of specialists, middle managers and senior leaders in Norway.' },
    answer: {
      no: 'Rekruttering hos Firstrate er en komplett og profesjonell prosess for deg som har et klart bemanningsbehov. Vi tar ansvar for hele eller deler av prosessen, fra behovsanalyse og annonsering til intervjuer, referansesjekker og avtale. Vi rekrutterer både spesialister og mellomledere og toppledere.',
      en: 'Recruitment at Firstrate is a complete and professional process for organisations with a clear staffing need. We take responsibility for all or part of the process, from needs analysis and advertising to interviews, reference checks and contract. We recruit specialists as well as middle managers and senior leaders.',
    },
    faqs: [
      { q: { no: 'Hva er forskjellen på rekruttering og executive search?', en: 'What is the difference between recruitment and executive search?' },
        a: { no: 'Rekruttering dekker et konkret behov, ofte med annonsering og aktiv kandidatsøk, og passer for spesialister og ledere på flere nivåer. Executive search er et diskret og direkte søk etter personer som ikke er på jobbmarkedet, vanligvis til toppledere og nøkkelroller. Vi hjelper deg å velge riktig tilnærming.', en: 'Recruitment covers a specific need, often with advertising and active candidate search, and suits specialists and leaders at several levels. Executive search is a discreet, direct approach to people who are not on the job market, usually for senior leaders and key roles. We help you choose the right approach.' } },
      { q: { no: 'Hva inngår i en rekrutteringsprosess hos Firstrate?', en: 'What is included in a recruitment process at Firstrate?' },
        a: { no: 'Prosessen starter med behovsanalyse og kravspesifikasjon. Vi lager stillingsprofil og annonse, annonserer målrettet og søker aktivt etter kandidater. Deretter gjennomfører vi intervjuer, testing og referansesjekker, og støtter deg i forhandlingene og med signering. Prosessen skal oppleves profesjonell for både arbeidsgiver og kandidat.', en: 'The process starts with a needs analysis and requirements specification. We draft the job profile and advertisement, advertise in a targeted way and search actively for candidates. We then carry out interviews, testing and reference checks, and support you with negotiation and signing. The process should feel professional for both employer and candidate.' } },
      { q: { no: 'Kan dere ta ansvar for bare deler av rekrutteringen?', en: 'Can you take responsibility for only part of the recruitment?' },
        a: { no: 'Ja. Vi tar ansvar for hele eller deler av prosessen og tilpasser oss virksomhetens behov og kapasitet. Du kan for eksempel bruke oss til kravspesifikasjon og annonse, til aktiv kandidatsøk, eller til intervjuer og referansesjekker. Har du behov for ekstra kapasitet, kan vi også stille med en rekrutteringsspesialist.', en: 'Yes. We take responsibility for all or part of the process and adapt to the organisation’s needs and capacity. You can use us for the requirements specification and advertisement, for active candidate search, or for interviews and reference checks. If you need extra capacity, we can also provide a recruitment specialist.' } },
      { q: { no: 'Hvilke bransjer jobber Firstrate med?', en: 'Which industries does Firstrate work in?' },
        a: { no: 'Våre rådgivere har bistått virksomheter i både privat og offentlig sektor, blant annet innen energi, finans, direktorater, helse og bygg og anlegg. Vi rekrutterer spesialister, mellomledere og toppledere. Fortell oss om bransjen din, så sier vi hvilke rådgivere som har mest relevant erfaring.', en: 'Our advisers have assisted organisations in both the private and public sectors, including energy, finance, government directorates, health and construction. We recruit specialists, middle managers and senior leaders. Tell us about your industry and we will say which advisers have the most relevant experience.' },
        todo: 'TODO(client): confirm the list of sectors served' },
    ],
    related: ['service-executivesearch', 'service-talentacquisition', 'service-leispesialist'],
  },
  {
    id: 'service-talentacquisition', slug: { no: 'talent-acquisition', en: 'talent-acquisition' },
    title: { no: 'Talent acquisition', en: 'Talent acquisition' },
    seoTitle: { no: 'Talent acquisition: strategisk rekruttering | Firstrate', en: 'Talent acquisition: strategic hiring | Firstrate' },
    seoDesc: { no: 'Talent acquisition fra Firstrate: tiltrekk, utvikle og behold rett kompetanse over tid, fra bemanningsplanlegging til onboarding og etterfølgerplaner.', en: 'Talent acquisition from Firstrate: attract, develop and retain the right people over time, from workforce planning to onboarding and succession planning.' },
    answer: {
      no: 'Talent acquisition er en strategisk investering i virksomhetens fremtid, ikke bare å fylle en stilling. Vi hjelper deg å tiltrekke, utvikle og beholde de rette menneskene over tid. Vi bygger talentpipelines og forstår både dagens og morgendagens kompetansebehov sammen med deg.',
      en: 'Talent acquisition is a strategic investment in the organisation’s future, not just filling a position. We help you attract, develop and retain the right people over time. We build talent pipelines and work with you to understand both today’s and tomorrow’s skills needs.',
    },
    faqs: [
      { q: { no: 'Hva er talent acquisition?', en: 'What is talent acquisition?' },
        a: { no: 'Talent acquisition er en langsiktig tilnærming til å skaffe og beholde kompetanse. I stedet for å rekruttere bare når en stilling blir ledig, planlegger man fremtidige bemanningsbehov, bygger talentpipelines og jobber med arbeidsgivermerkevare, onboarding og beholdelse, slik at virksomheten alltid har tilgang til rett kompetanse.', en: 'Talent acquisition is a long-term approach to securing and retaining skills. Instead of recruiting only when a position becomes vacant, you plan future staffing needs, build talent pipelines and work on employer branding, onboarding and retention, so the organisation always has access to the right skills.' } },
      { q: { no: 'Hva er forskjellen på talent acquisition og rekruttering?', en: 'What is the difference between talent acquisition and recruitment?' },
        a: { no: 'Rekruttering løser et konkret og umiddelbart bemanningsbehov. Talent acquisition er bredere og mer langsiktig: det omfatter strategisk planlegging, søk og rekruttering, vurdering, onboarding, employer branding, beholdelse og etterfølgerplanlegging. Mange virksomheter trenger begge deler, avhengig av situasjon, vekst og hvor modne de er på området.', en: 'Recruitment solves a specific and immediate staffing need. Talent acquisition is broader and more long-term: it covers strategic planning, search and recruitment, assessment, onboarding, employer branding, retention and succession planning. Many organisations need both, depending on their situation and maturity.' } },
      { q: { no: 'Hva inngår i talent acquisition hos Firstrate?', en: 'What does talent acquisition at Firstrate include?' },
        a: { no: 'Vi kan hjelpe med strategisk planlegging av fremtidig bemanning, søk og rekruttering gjennom flere kanaler, vurdering og utvelgelse, strukturert onboarding, employer branding, tiltak for å beholde ansatte og etterfølgerplanlegging. Du velger selv hele løpet eller de delene som gir mest verdi.', en: 'We can help with strategic planning of future staffing, search and recruitment through several channels, assessment and selection, structured onboarding, employer branding, measures to retain employees and succession planning. You choose the whole path or the parts that give the most value.' } },
      { q: { no: 'Hvem passer talent acquisition for?', en: 'Who is talent acquisition for?' },
        a: { no: 'Det passer for virksomheter som vokser, som rekrutterer jevnlig eller som vet at nøkkelkompetanse blir vanskelig å få tak i. Det passer også for dem som vil styrke arbeidsgivermerket og beholde folk lenger. Vi jobber tett med deg for å forstå både nåværende og fremtidige behov.', en: 'It suits organisations that are growing, that recruit regularly or that know key skills will be hard to find. It also suits those who want to strengthen their employer brand and keep people longer. We work closely with you to understand both current and future needs.' } },
    ],
    related: ['service-rekruttering', 'service-hrmarketing', 'service-executivesearch'],
  },
  {
    id: 'service-ledelse', slug: { no: 'organisasjonsutvikling', en: 'organisational-development' },
    title: { no: 'Kultur og organisasjonsutvikling', en: 'Culture and organisational development' },
    seoTitle: { no: 'Organisasjonsutvikling og kultur | Firstrate', en: 'Organisational and culture development | Firstrate' },
    seoDesc: { no: 'Organisasjonsutvikling fra Firstrate: støtte til omorganisering, vekst, kultur og samarbeid, med rådgivere som sparringspartner og tilrettelegger.', en: 'Organisational development from Firstrate: support with reorganisation, growth, culture and collaboration, with advisers as sparring partner.' },
    answer: {
      no: 'Organisasjonsutvikling handler om å utvikle ledere, en sunn kultur og varig endring i virksomheten. Vi støtter små og store organisasjoner med endringsprosesser, lederutvikling og organisasjonsdesign. Vi jobber tett med deg som sparringspartner, tilrettelegger og rådgiver, tilpasset den virkeligheten du står i.',
      en: 'Organisational development is about developing leaders, a healthy culture and lasting change in the organisation. We support small and large organisations with change processes, leadership development and organisational design. We work closely with you as sparring partner, facilitator and adviser, adapted to the reality you face.',
    },
    faqs: [
      { q: { no: 'Hva er organisasjonsutvikling?', en: 'What is organisational development?' },
        a: { no: 'Organisasjonsutvikling er systematisk arbeid for å styrke hvordan en virksomhet er ledet, organisert og samarbeider. Det kan handle om omorganisering, vekst, strukturendringer, kultur og samarbeidsklima. Målet er å styrke både menneskene og systemene som får organisasjonen til å fungere, slik at endringen blir varig.', en: 'Organisational development is systematic work to strengthen how an organisation is led, organised and collaborates. It can concern reorganisation, growth, structural change, culture and the collaborative climate. The aim is to strengthen both the people and the systems that make the organisation work, so that change lasts.' } },
      { q: { no: 'Når trenger en virksomhet organisasjonsutvikling?', en: 'When does an organisation need organisational development?' },
        a: { no: 'Typiske situasjoner er omorganisering, vekst, oppkjøp, strukturendringer eller behov for å styrke kultur og samarbeid. Det kan også være når ledere trenger støtte i endring, eller når man vil bygge visjon og mål. Vi hjelper deg både med å skape noe nytt og med å støtte det som allerede er på plass.', en: 'Typical situations are reorganisation, growth, acquisitions, structural change or a need to strengthen culture and collaboration. It can also be when leaders need support through change, or when you want to build a vision and goals. We help both with creating something new and with supporting what is already in place.' } },
      { q: { no: 'Hvordan jobber Firstrate med organisasjonsutvikling?', en: 'How does Firstrate work with organisational development?' },
        a: { no: 'Vi jobber tett med deg som sparringspartner, tilrettelegger og rådgiver. Arbeidet kan omfatte lederutvikling og lederstøtte, støtte ved omorganisering og vekst, utvikling og forankring av kultur og verdier, karriereveiledning og verktøy for gode beslutninger om mennesker og roller. Alt tilpasses virksomhetens virkelighet.', en: 'We work closely with you as sparring partner, facilitator and adviser. The work can include leadership development and leader support, support through reorganisation and growth, developing and embedding culture and values, career guidance, and tools for good decisions about people and roles. Everything is adapted to the organisation’s reality.' } },
      { q: { no: 'Hvem hos Firstrate jobber med organisasjonsutvikling?', en: 'Who at Firstrate works with organisational development?' },
        a: { no: 'Tjenesten leveres av seniorrådgiverne Wendy Skjellnan og Anne May Brauther. De har bakgrunn fra ledelse, HR og endringsarbeid, og har støttet både små og store virksomheter. Du finner profilene deres, med kontaktinformasjon, under Om Firstrate. Ta gjerne direkte kontakt med den du vil snakke med.', en: 'The service is delivered by senior advisers Wendy Skjellnan and Anne May Brauther. They have backgrounds in leadership, HR and change work, and have supported both small and large organisations. You will find their profiles, with contact details, under About Firstrate. Feel free to contact the one you would like to speak to directly.' } },
    ],
    related: ['service-lederutvikling', 'service-leispesialist', 'service-hrmarketing'],
  },
  {
    id: 'service-hrmarketing', slug: { no: 'hr-markedsforing', en: 'hr-marketing' },
    title: { no: 'Employer branding og HR-markedsføring', en: 'Employer branding & HR marketing' },
    seoTitle: { no: 'Employer branding og HR-markedsføring | Firstrate', en: 'Employer branding and HR marketing | Firstrate' },
    seoDesc: { no: 'Employer branding og HR-markedsføring fra Firstrate: tydelig arbeidsgiverposisjon, rekrutteringskommunikasjon, annonser og innhold som tiltrekker rett folk', en: 'Employer branding and HR marketing from Firstrate: a clear employer position, recruitment communication, job adverts and content that attracts talent.' },
    answer: {
      no: 'Employer branding og HR-markedsføring gjør virksomheten attraktiv for nye og eksisterende ansatte. Vi hjelper deg å tydeliggjøre hvem du er som arbeidsgiver, hva du tilbyr og hvorfor jobben er meningsfull. Gjennom strategisk kommunikasjon og relevant innhold sørger vi for at mulighetene dine blir sett og valgt av rett folk.',
      en: 'Employer branding and HR marketing make the organisation attractive to new and existing employees. We help you clarify who you are as an employer, what you offer and why the work is meaningful. Through strategic communication and relevant content, we make sure your opportunities are seen and chosen by the right people.',
    },
    faqs: [
      { q: { no: 'Hva er employer branding?', en: 'What is employer branding?' },
        a: { no: 'Employer branding er arbeidet med å definere og kommunisere hvem virksomheten er som arbeidsgiver: hva dere tilbyr, hva dere står for og hvorfor det er meningsfullt å jobbe hos dere. Det gir en tydelig arbeidsgiverposisjon som gjør det lettere å tiltrekke seg og beholde rett kompetanse.', en: 'Employer branding is the work of defining and communicating who the organisation is as an employer: what you offer, what you stand for and why working with you is meaningful. It gives a clear employer position that makes it easier to attract and retain the right skills.' } },
      { q: { no: 'Hva inngår i HR-markedsføring hos Firstrate?', en: 'What does HR marketing at Firstrate include?' },
        a: { no: 'Vi hjelper med strategi, budskap og historiefortelling for arbeidsgivermerket, rekrutteringskommunikasjon og synlighet, stillingsannonser og kampanjer som faktisk blir sett og lest, innholdsproduksjon som video, tekst og visuelle formater, samt rådgivning og beslutningsstøtte, slik at du tar bedre valg både i rekrutteringen og i markedsføringen av virksomheten som arbeidsgiver.', en: 'We help with strategy, messaging and storytelling for the employer brand, recruitment communication and visibility, job adverts and campaigns that actually get seen and read, content production such as video, text and visual formats, and advice and decision support for better choices in recruitment and marketing.' } },
      { q: { no: 'Hvorfor trenger man HR-markedsføring i tillegg til rekruttering?', en: 'Why do you need HR marketing in addition to recruitment?' },
        a: { no: 'Rekruttering finner kandidater til en konkret stilling, mens HR-markedsføring bygger kjennskap, interesse og tillit over tid. Når arbeidsgivermerket er tydelig, blir hver rekruttering enklere, og flere av de rette personene søker seg til dere av egen drift. De to tjenestene styrker hverandre.', en: 'Recruitment finds candidates for a specific position, while HR marketing builds awareness, interest and trust over time. When the employer brand is clear, every recruitment becomes easier and more of the right people come to you on their own initiative. The two services reinforce each other.' } },
      { q: { no: 'Hvem hos Firstrate jobber med employer branding?', en: 'Who at Firstrate works with employer branding?' },
        a: { no: 'Employer branding og HR-markedsføring ledes av Maria Halseth, Associate Partner i Firstrate. Hun jobber sammen med våre øvrige rådgivere, slik at kommunikasjonen henger sammen med rekrutteringen og behovet i virksomheten. Kontaktinformasjon finner du under Kontakt, eller du kan bruke kontaktskjemaet.', en: 'Employer branding and HR marketing are led by Maria Halseth, Associate Partner at Firstrate. She works together with our other advisers so that communication fits the recruitment and the organisation’s needs. You will find contact details under Contact, or you can use the contact form.' } },
    ],
    related: ['service-talentacquisition', 'service-rekruttering', 'service-lederutvikling'],
  },
];

const pages = {
  home: {
    no: { title: 'Executive search og interimledelse | Firstrate', description: 'Firstrate hjelper virksomheter med executive search, interimledere og lederutvikling. Kontorer i Oslo, Stavanger, Fredrikstad og Hønefoss.' },
    en: { title: 'Executive search and interim management | Firstrate', description: 'Firstrate helps businesses with executive search, interim leaders and leadership development. Offices in Oslo, Stavanger, Fredrikstad and Hønefoss.' },
  },
  services: {
    no: { title: 'Våre tjenester: executive search og interim | Firstrate', description: 'Executive search, interimledelse, rekruttering, talent acquisition, lederutvikling, organisasjonsutvikling og HR-markedsføring fra Firstrate Consulting.' },
    en: { title: 'Our services: executive search and interim | Firstrate', description: 'Executive search, interim management, recruitment, talent acquisition, leadership development, organisational development and HR marketing from Firstrate.' },
  },
  about: {
    no: { title: 'Om Firstrate: kompetansehus for ledere | Firstrate', description: 'Firstrate Consulting er et kompetansehus grunnlagt i 2021, med kontorer i Oslo, Stavanger, Fredrikstad og Hønefoss. Møt rådgiverne og se hvordan vi jobber.' },
    en: { title: 'About Firstrate: a leadership consultancy | Firstrate', description: 'Firstrate Consulting is a consultancy founded in 2021 with offices in Oslo, Stavanger, Fredrikstad and Hønefoss. Meet the advisers and see how we work.' },
  },
  news: {
    no: { title: 'Nyheter og innsikt om rekruttering | Firstrate', description: 'Artikler og innsikt fra Firstrate om rekruttering, lederskap og organisasjonsutvikling, skrevet av våre rådgivere.' },
    en: { title: 'News and insight on recruitment | Firstrate', description: 'Articles and insight from Firstrate on recruitment, leadership and organisational development, written by our advisers.' },
  },
  contact: {
    no: { title: 'Kontakt Firstrate: Oslo, Stavanger og flere | Firstrate', description: 'Ta kontakt med Firstrate om executive search, interimledelse eller lederutvikling. Kontorer i Oslo, Stavanger, Fredrikstad og Hønefoss.' },
    en: { title: 'Contact Firstrate: Oslo, Stavanger and more | Firstrate', description: 'Get in touch with Firstrate about executive search, interim management or leadership development. Offices in Oslo, Stavanger, Fredrikstad and Hønefoss.' },
  },
  privacy: {
    no: { title: 'Personvernerklæring | Firstrate', description: 'Slik behandler Firstrate Consulting personopplysninger og informasjonskapsler (cookies) på firstrate.no.' },
    en: { title: 'Privacy policy | Firstrate', description: 'How Firstrate Consulting handles personal data and cookies on firstrate.no.' },
  },
  'article-rekruttering': {
    no: { title: 'Rekruttering: nøkkelen i gode og dårlige tider | Firstrate', description: 'Hvorfor rekruttering er en strategisk nøkkel for virksomheter både i oppgangstider og når markedet er krevende. Artikkel fra Firstrate.' },
    en: { title: 'Recruitment: key in good times and bad | Firstrate', description: 'Why recruitment is a strategic key for organisations in both good times and demanding markets. An article from Firstrate.' },
  },
};

const offices = [
  { city: 'Oslo', slug: 'oslo', advisers: ['martine', 'lee', 'christopher', 'wendy', 'anne-may'],
    text: { no: 'Oslo er Firstrates største kontor, med fem rådgivere og Martine Grønlund som kontorleder. Herfra dekker vi executive search, rekruttering, organisasjonsutvikling og lederutvikling, og vi kan stille med ledelse, HR og rekruttering for leie. Kontoret ligger i Tollbugata i Kvadraturen.', en: 'Oslo is Firstrate’s largest office, with five advisers and Martine Grønlund as office manager. From here we cover executive search, recruitment, organisational development and leadership development, and we can provide management, HR and recruitment for hire. The office is on Tollbugata in the Kvadraturen district.' },
    sectors: { no: 'TODO(client): sektorer kontoret i Oslo betjener', en: 'TODO(client): sectors served by the Oslo office' } },
  { city: 'Stavanger', slug: 'stavanger', advisers: ['mats'],
    text: { no: 'Stavanger er hjemmebasen til grunnlegger og daglig leder Mats Løstegård. Herfra jobber han med lederrekruttering, executive search og talent acquisition for virksomheter på Sørvestlandet og ellers i landet. Kontoret ligger i Grenseveien i Sandnes, like ved Stavanger.', en: 'Stavanger is the home base of founder and managing director Mats Løstegård. From here he works on leadership recruitment, executive search and talent acquisition for organisations in south-west Norway and beyond. The office is on Grenseveien in Sandnes, next to Stavanger.' },
    sectors: { no: 'TODO(client): sektorer kontoret i Stavanger betjener', en: 'TODO(client): sectors served by the Stavanger office' } },
  { city: 'Fredrikstad', slug: 'fredrikstad', advisers: ['lee'],
    text: { no: 'I Fredrikstad er seniorrådgiver Lee Harald stasjonert, ved siden av Oslo. Han jobber med rekruttering, executive search og talent acquisition for virksomheter i Østfold og Viken. Kontoret holder til i House of Fellows i St. Croix gate.', en: 'Senior adviser Lee Harald is based in Fredrikstad, alongside Oslo. He works on recruitment, executive search and talent acquisition for organisations in Østfold and the surrounding area. The office is in House of Fellows on St. Croix gate.' },
    sectors: { no: 'TODO(client): sektorer kontoret i Fredrikstad betjener', en: 'TODO(client): sectors served by the Fredrikstad office' } },
  { city: 'Hønefoss', slug: 'honefoss', advisers: ['wendy'],
    text: { no: 'Hønefoss er kontoret til seniorrådgiver Wendy Skjellnan, som også jobber fra Oslo. Hun har over 20 års erfaring og jobber med topplederrekruttering, organisasjonsutvikling og ledelsesutvikling, og stiller med ledelse for leie. Kontoret ligger i HM40 på Hvervenmoveien.', en: 'Hønefoss is the office of senior adviser Wendy Skjellnan, who also works from Oslo. With more than 20 years of experience she works on senior leadership recruitment, organisational development and leadership development, and provides management for hire. The office is in HM40 on Hvervenmoveien.' },
    sectors: { no: 'TODO(client): sektorer kontoret i Hønefoss betjener', en: 'TODO(client): sectors served by the Hønefoss office' } },
];

const ui = {
  no: {
    breadcrumbServices: 'Tjenester', faqHeading: 'Vanlige spørsmål', relatedHeading: 'Relaterte tjenester', advisersHeading: 'Rådgivere som jobber med tjenesten', ctaHeading: 'Snakk med oss om behovet ditt', ctaText: 'Fortell oss kort om situasjonen, så tar en av våre rådgivere kontakt.', ctaButton: 'Ta kontakt', readMore: 'Les mer om tjenesten',
    officesKicker: 'Kontorer', officesHeading: 'Våre fire kontorer', officeAdvisers: 'Rådgivere', officeAddress: 'Adresse', officeSectors: 'Sektorer', officeLocalHeading: 'Kontorer',
    factsKicker: 'Fakta', factsHeading: 'Om Firstrate i tall', factFounded: 'Grunnlagt', factOffices: 'Kontorer', factAdvisers: 'Seniorrådgivere', factSectors: 'Sektorer', factPlacements: 'Gjennomførte ansettelser', factInterim: 'Typisk oppstart for en interimleder',
    sectorsValue: 'Energi, finans, offentlig sektor, helse og bygg og anlegg', officesValue: 'Oslo, Stavanger, Fredrikstad og Hønefoss',
    personServices: 'Tjenester', personSectors: 'Bransjer', personExpertise: 'Fagområder', personBackground: 'Bakgrunn', personLinkedin: 'LinkedIn', allAdvisers: 'Alle rådgivere',
    formInterest: 'Hva gjelder henvendelsen? (valgfritt)', formInterestOther: 'Annet',
  },
  en: {
    breadcrumbServices: 'Services', faqHeading: 'Frequently asked questions', relatedHeading: 'Related services', advisersHeading: 'Advisers who work with this service', ctaHeading: 'Talk to us about your need', ctaText: 'Tell us briefly about your situation and one of our advisers will get in touch.', ctaButton: 'Contact us', readMore: 'Read more about the service',
    officesKicker: 'Offices', officesHeading: 'Our four offices', officeAdvisers: 'Advisers', officeAddress: 'Address', officeSectors: 'Sectors', officeLocalHeading: 'Offices',
    factsKicker: 'Facts', factsHeading: 'Firstrate in numbers', factFounded: 'Founded', factOffices: 'Offices', factAdvisers: 'Senior advisers', factSectors: 'Sectors', factPlacements: 'Placements made', factInterim: 'Typical time to start an interim leader',
    sectorsValue: 'Energy, finance, the public sector, health and construction', officesValue: 'Oslo, Stavanger, Fredrikstad and Hønefoss',
    personServices: 'Services', personSectors: 'Sectors', personExpertise: 'Areas of expertise', personBackground: 'Background', personLinkedin: 'LinkedIn', allAdvisers: 'All advisers',
    formInterest: 'What is your enquiry about? (optional)', formInterestOther: 'Other',
  },
  facts: { founded: '2021', offices: 4, advisers: 8,
    todoPlacements: 'TODO(client): number of placements made', todoInterim: 'TODO(client): typical time to start an interim leader' },
};

// People: sectors only where already published in the person's own bio; everything else is a test-only TODO.
const people = {
  mats: { sectors: { no: 'Energi, industri, teknologi og vekstselskaper', en: 'Energy, industry, technology and growth companies' } },
  wendy: { sectors: { no: 'Finans, direktorater, helse og bygg og anlegg', en: 'Finance, government directorates, health and construction' } },
};

const out = { services, pages, offices, ui, people };
fs.writeFileSync('src/data/seo.json', JSON.stringify(out, null, 1));

// ---- validation
const wc = s => s.trim().split(/\s+/).length;
let bad = 0;
const chk = (c, m) => { if (!c) { bad++; console.log('FAIL', m); } };
const lim = (label, o) => { for (const l of ['no', 'en']) { chk(o[l].length <= 60 || label.endsWith('desc'), `${label} ${l} title ${o[l].length}: ${o[l]}`); } };
for (const s of services) {
  for (const l of ['no', 'en']) {
    chk(s.seoTitle[l].length <= 60 && s.seoTitle[l].endsWith('| Firstrate'), `${s.id} title ${l} ${s.seoTitle[l].length}`);
    chk(s.seoDesc[l].length <= 155, `${s.id} desc ${l} ${s.seoDesc[l].length}`);
    chk(s.faqs.length >= 4 && s.faqs.length <= 6, `${s.id} faq count`);
    for (const f of s.faqs) chk(wc(f.a[l]) >= 40 && wc(f.a[l]) <= 60, `${s.id} ${l} FAQ "${f.q[l].slice(0, 30)}" = ${wc(f.a[l])} words`);
  }
}
for (const [k, v] of Object.entries(pages)) for (const l of ['no', 'en']) {
  chk(v[l].title.length <= 60 && v[l].title.endsWith('| Firstrate') || k === 'privacy', `${k} ${l} title ${v[l].title.length}`);
  chk(v[l].description.length <= 155, `${k} ${l} desc ${v[l].description.length}`);
}
console.log(bad ? `${bad} problems` : 'seo.json OK', `(${services.length} services, ${services.reduce((n, s) => n + s.faqs.length, 0)} FAQs)`);
