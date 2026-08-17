export const site = {
  name: 'Notarin Julia Schellenbach',
  title: 'Notarin in Lahnstein | Julia Schellenbach',
  description:
    'Notarielle Beratung und Beurkundung in Lahnstein. Persönlich. Neutral. Rechtssicher.',
  email: 'info@notarin-schellenbach.de',
  phone: '+49 (0) 2621 - 1874-0',
  phoneHref: 'tel:+49262118740',
  fax: '+49 (0) 2621 - 1874-22',
  address: {
    street: 'Nordallee 6',
    zip: '56112',
    city: 'Lahnstein',
    full: 'Nordallee 6, 56112 Lahnstein',
  },
  hours: {
    label: 'Montag bis Freitag',
    short: 'Mo bis Fr',
    time: '8.00 Uhr - 17.30 Uhr',
    timeShort: '8.00 - 17.30 Uhr',
  },
  vatId: 'DE290423122',
  chamber: {
    name: 'Notarkammer Koblenz',
    street: 'Hohenzollernstraße 18',
    zipCity: '56068 Koblenz',
  },
  mapUrl:
    'https://www.openstreetmap.org/?mlat=50.3015&mlon=7.6054#map=17/50.3015/7.6054',
  tagline: 'Persönlich. Neutral. Rechtssicher.',
  heroLead:
    'So einfach wie nötig, so verständlich wie möglich. Vereinbaren Sie einen Termin.',
} as const;

export const emailHref = `mailto:${site.email}`;

export const nav = [
  { href: '/', label: 'Home' },
  { href: '/ueber-uns', label: 'Über uns' },
  { href: '/leistungen', label: 'Leistungen' },
  { href: '/kontakt', label: 'Kontakt' },
] as const;

export type ServiceTeaser = {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  items: string[];
};

export const serviceTeasers: ServiceTeaser[] = [
  {
    id: 'immobilien',
    title: 'Immobilien und Grundstücke',
    subtitle: 'Immobilien und Grundstücke',
    icon: '/images/services/immobilien.svg',
    items: [
      'Kaufverträge über Grundbesitz oder Wohnungseigentum',
      'Kauf vom Bauträger / Gestaltung von Bauträgerverträgen',
      'Aufteilung von Wohnungseigentum',
      'Schenkung von Immobilien',
      'Bestellung von Kreditsicherheiten (Grundschulden und Hypotheken), Nießbrauchs- und Wohnungsrechten sowie Dienstbarkeiten (z.B. Geh- und Fahrrechte)',
      'Weitergabe eines Betriebes mit Immobilien',
    ],
  },
  {
    id: 'erbrecht',
    title: 'Erben und Vererben',
    subtitle: 'Erbrecht und Schenkungsverträge',
    icon: '/images/services/erbrecht.svg',
    items: [
      'Gestaltung und Beurkundung von Testamenten und Erbverträgen',
      'Erbscheinsanträge',
      'Erbauseinandersetzungen und Nachlassverteilungen',
      'Gestaltung und Umsetzung von Maßnahmen der vorweggenommenen Erbfolge (Schenkungsverträge, Übergabeverträge, Übergabe gegen Versorgungsversprechen, Gründung von Familienpools und vermögensverwaltenden Gesellschaften)',
      'Gestaltung der Unternehmensnachfolge',
    ],
  },
  {
    id: 'gesellschaften',
    title: 'Unternehmen und Gesellschaftsrecht',
    subtitle: 'Unternehmen und Gesellschaften',
    icon: '/images/services/gesellschaften.svg',
    items: [
      'Gründung von Gesellschaften (Personen- und Kapitalgesellschaften)',
      'Registeranmeldungen',
      'Errichtung und Änderung von Gesellschaftsverträgen und Satzungen',
      'Beurkundung von Unternehmenskaufverträgen',
      'Umwandlungen und Umstrukturierungen (Verschmelzung, Spaltung, Formwechsel, Einbringungen)',
      'Regelungen zur Unternehmensnachfolge und Anteilsübertragungen',
    ],
  },
  {
    id: 'vorsorge',
    title: 'Vorsorge, Vollmacht & Betreuung',
    subtitle: 'Vorsorge',
    icon: '/images/services/vorsorge.svg',
    items: [
      'Generalvollmachten',
      'Vorsorgevollmachten',
      'Betreuungsvollmachten',
      'Patientenverfügungen',
    ],
  },
  {
    id: 'familie',
    title: 'Ehe, Partnerschaft und Familie',
    subtitle: 'Ehe, Partnerschaft und Familie',
    icon: '/images/services/familie.svg',
    items: [
      'Eheverträge',
      'Lebenspartnerschaftsverträge',
      'Verträge für nichteheliche Lebensgemeinschaften',
      'Scheidungsvereinbarungen',
      'Adoption',
    ],
  },
  {
    id: 'beglaubigungen',
    title: 'Beglaubigungen',
    subtitle: 'Beglaubigungen',
    icon: '/images/services/beglaubigungen.svg',
    items: [
      'Beglaubigungen von Dokumenten z.B. unter Vollmachten und Auslandsdokumenten',
      'Einholen der Apostille',
      'Erstellen von beglaubigten Abschriften von Urkunden aller Art',
    ],
  },
];

export const questionnaires = [
  {
    id: 'kaufvertrag',
    section: 'immobilien',
    label: 'Fragebogen: Kaufvertrag Immobilien',
    href: '/files/fragebogen-kaufvertrag-immobilien.pdf',
  },
  {
    id: 'testament',
    section: 'erbrecht',
    label: 'Fragebogen: Testament / Erbvertrag',
    href: '/files/fragebogen-testamente-erbvertraege.pdf',
  },
  {
    id: 'schenkung',
    section: 'erbrecht',
    label: 'Fragebogen: Schenkungsvertrag',
    href: '/files/fragebogen-schenkung-immobilien.pdf',
  },
  {
    id: 'vorsorge',
    section: 'vorsorge',
    label: 'Fragebogen: Vorsorgevollmacht / Patientenverfügung',
    href: '/files/fragebogen-vorsorgevollmacht-patientenverfuegung.pdf',
  },
] as const;

export type Questionnaire = (typeof questionnaires)[number];

/** Questionnaires of a service section and/or with the given ids, in data order. */
export function findQuestionnaires(filter: {
  section?: string;
  ids?: readonly string[];
}): readonly Questionnaire[] {
  const { section, ids } = filter;
  return questionnaires.filter(
    (q) => (!section || q.section === section) && (!ids || ids.includes(q.id)),
  );
}

export type TeamMember = {
  name: string;
  role: string;
  photo: string;
  phone?: string;
};

export const notary: TeamMember & { bio: string[] } = {
  name: 'Julia Schellenbach',
  role: 'Notarin',
  photo: '/images/team/julia-schellenbach.jpg',
  bio: [
    'Abitur am Görres-Gymnasium in Koblenz',
    'Studium der Rechtswissenschaften an den Universitäten in Trier und Bonn nebst Fachspezifischer Fremdsprachenausbildung im anglo-amerikanischen Recht',
    'Referendariat in Koblenz',
    'Seit 2010 Notarassessorin bei der Notarkammer Koblenz mit Verwendung in den Notariaten in Bingen am Rhein und Andernach; Notariatsverwalterin in Linz am Rhein, Hillesheim und Koblenz',
    'Von 2013 bis 2020 Notarin mit dem Amtssitz in Nassau als Amtsnachfolgerin u.a. des Notars Dr. Joachim Mädrich',
    'Seit 2020 Notarin in Lahnstein als Amtsnachfolgerin u.a. des Notars Dr. Sascha Suda',
  ],
};

export const team: TeamMember[] = [
  {
    name: 'Saranda Stolla',
    role: 'Notarfachangestellte',
    photo: '/images/team/saranda-stolla.jpg',
    phone: '+49 (0) 2621 - 1874-0',
  },
  {
    name: 'Jasmina Rekić',
    role: 'Notarangestellte',
    photo: '/images/team/jasmina-rekic.jpg',
    phone: '+49 (0) 2621 - 1874-0',
  },
  {
    name: 'Janja Orsolić',
    role: 'Notarfachangestellte',
    photo: '/images/team/janja-orsolic.jpg',
    phone: '+49 (0) 2621 - 1874-0',
  },
  {
    name: 'Ionela Pritzl',
    role: 'Büroangestellte',
    photo: '/images/team/ionela-pritzl.jpg',
    phone: '+49 (0) 2621 - 1874-0',
  },
];
