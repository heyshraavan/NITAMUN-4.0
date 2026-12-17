// Centralized Committee & Portfolio Configuration for NITAMUN 4.0
// Official Committees:
// 1. UNSC  | United Nations Security Council
// 2. UNHRC | United Nations Human Rights Council
// 3. UNCSW | United Nations Commission on the Status of Women
// 4. AIPPM | All India Political Parties Meet

export type CommitteeId = 'UNSC' | 'UNHRC' | 'UNCSW' | 'AIPPM';

export interface PortfolioOption {
  displayName: string;
  value: string;
  aliases: string[];
}

export interface CommitteePortfolioData {
  id: CommitteeId;
  name: string;
  fullName: string;
  portfolioType: 'Country' | 'Political Dignitary';
  strictSelection: boolean;
  portfolios: string[];
  portfolioOptions: PortfolioOption[];
}

interface CountryEntry {
  displayName: string;
  aliases: string[];
}

// Single source of truth for UN official country display names and search-only aliases.
// Aliases are strictly for search matching and never create additional selectable portfolios.
const UN_COUNTRY_CATALOG = {
  Albania: { displayName: 'Republic of Albania', aliases: ['Albania'] },
  Argentina: { displayName: 'Argentine Republic', aliases: ['Argentina'] },
  Australia: { displayName: 'Commonwealth of Australia', aliases: ['Australia'] },
  Bahrain: { displayName: 'Kingdom of Bahrain', aliases: ['Bahrain'] },
  Bangladesh: { displayName: "People's Republic of Bangladesh", aliases: ['Bangladesh'] },
  Bhutan: { displayName: 'Kingdom of Bhutan', aliases: ['Bhutan'] },
  Botswana: { displayName: 'Republic of Botswana', aliases: ['Botswana'] },
  Brazil: { displayName: 'Federative Republic of Brazil', aliases: ['Brazil'] },
  Cambodia: { displayName: 'Kingdom of Cambodia', aliases: ['Cambodia'] },
  Canada: { displayName: 'Canada', aliases: [] },
  Chile: { displayName: 'Republic of Chile', aliases: ['Chile'] },
  China: { displayName: "People's Republic of China", aliases: ['China', 'PRC'] },
  Colombia: { displayName: 'Republic of Colombia', aliases: ['Colombia'] },
  'Costa Rica': { displayName: 'Republic of Costa Rica', aliases: ['Costa Rica'] },
  Cuba: { displayName: 'Republic of Cuba', aliases: ['Cuba'] },
  Czechia: { displayName: 'Czech Republic', aliases: ['Czechia'] },
  'Democratic Republic of the Congo': {
    displayName: 'Democratic Republic of the Congo',
    aliases: ['DRC', 'DR Congo', 'Congo'],
  },
  Denmark: { displayName: 'Kingdom of Denmark', aliases: ['Denmark'] },
  Ecuador: { displayName: 'Republic of Ecuador', aliases: ['Ecuador'] },
  Egypt: { displayName: 'Arab Republic of Egypt', aliases: ['Egypt'] },
  Ethiopia: { displayName: 'Federal Democratic Republic of Ethiopia', aliases: ['Ethiopia'] },
  Fiji: { displayName: 'Republic of Fiji', aliases: ['Fiji'] },
  France: { displayName: 'French Republic', aliases: ['France'] },
  Germany: { displayName: 'Federal Republic of Germany', aliases: ['Germany'] },
  Ghana: { displayName: 'Republic of Ghana', aliases: ['Ghana'] },
  Greece: { displayName: 'Hellenic Republic', aliases: ['Greece'] },
  Hungary: { displayName: 'Hungary', aliases: [] },
  India: { displayName: 'Republic of India', aliases: ['India'] },
  Indonesia: { displayName: 'Republic of Indonesia', aliases: ['Indonesia'] },
  Iran: { displayName: 'Islamic Republic of Iran', aliases: ['Iran'] },
  Iraq: { displayName: 'Republic of Iraq', aliases: ['Iraq'] },
  Ireland: { displayName: 'Ireland', aliases: [] },
  Israel: { displayName: 'State of Israel', aliases: ['Israel'] },
  Italy: { displayName: 'Italian Republic', aliases: ['Italy'] },
  Japan: { displayName: 'Japan', aliases: [] },
  Kenya: { displayName: 'Republic of Kenya', aliases: ['Kenya'] },
  Laos: { displayName: "Lao People's Democratic Republic", aliases: ['Laos', 'Lao PDR'] },
  Latvia: { displayName: 'Republic of Latvia', aliases: ['Latvia'] },
  Liberia: { displayName: 'Republic of Liberia', aliases: ['Liberia'] },
  Malaysia: { displayName: 'Malaysia', aliases: [] },
  Maldives: { displayName: 'Republic of Maldives', aliases: ['Maldives'] },
  Mexico: { displayName: 'United Mexican States', aliases: ['Mexico'] },
  Mongolia: { displayName: 'Mongolia', aliases: [] },
  Morocco: { displayName: 'Kingdom of Morocco', aliases: ['Morocco'] },
  Nepal: { displayName: 'Federal Democratic Republic of Nepal', aliases: ['Nepal'] },
  Netherlands: { displayName: 'Kingdom of the Netherlands', aliases: ['Netherlands', 'Holland'] },
  Nigeria: { displayName: 'Federal Republic of Nigeria', aliases: ['Nigeria'] },
  Norway: { displayName: 'Kingdom of Norway', aliases: ['Norway'] },
  Pakistan: { displayName: 'Islamic Republic of Pakistan', aliases: ['Pakistan'] },
  Panama: { displayName: 'Republic of Panama', aliases: ['Panama'] },
  Paraguay: { displayName: 'Republic of Paraguay', aliases: ['Paraguay'] },
  Peru: { displayName: 'Republic of Peru', aliases: ['Peru'] },
  Poland: { displayName: 'Republic of Poland', aliases: ['Poland'] },
  Qatar: { displayName: 'State of Qatar', aliases: ['Qatar'] },
  'Republic of Korea': {
    displayName: 'Republic of Korea',
    aliases: ['South Korea', 'Korea', 'ROK'],
  },
  Romania: { displayName: 'Romania', aliases: [] },
  'Russian Federation': { displayName: 'Russian Federation', aliases: ['Russia'] },
  Rwanda: { displayName: 'Republic of Rwanda', aliases: ['Rwanda'] },
  'Saudi Arabia': { displayName: 'Kingdom of Saudi Arabia', aliases: ['Saudi Arabia', 'KSA'] },
  Senegal: { displayName: 'Republic of Senegal', aliases: ['Senegal'] },
  Serbia: { displayName: 'Republic of Serbia', aliases: ['Serbia'] },
  Somalia: { displayName: 'Federal Republic of Somalia', aliases: ['Somalia'] },
  'South Africa': { displayName: 'Republic of South Africa', aliases: ['South Africa'] },
  Spain: { displayName: 'Kingdom of Spain', aliases: ['Spain'] },
  'Sri Lanka': { displayName: 'Democratic Socialist Republic of Sri Lanka', aliases: ['Sri Lanka'] },
  Sweden: { displayName: 'Kingdom of Sweden', aliases: ['Sweden'] },
  Switzerland: { displayName: 'Swiss Confederation', aliases: ['Switzerland'] },
  Thailand: { displayName: 'Kingdom of Thailand', aliases: ['Thailand'] },
  Türkiye: {
    displayName: 'Türkiye',
    aliases: ['Turkey', 'Turkiye', 'Republic of Türkiye', 'Republic of Turkey'],
  },
  Ukraine: { displayName: 'Ukraine', aliases: [] },
  'United Arab Emirates': { displayName: 'United Arab Emirates', aliases: ['UAE'] },
  'United Kingdom of Great Britain and Northern Ireland': {
    displayName: 'United Kingdom of Great Britain and Northern Ireland',
    aliases: ['UK', 'United Kingdom', 'Britain', 'Great Britain'],
  },
  'United States of America': {
    displayName: 'United States of America',
    aliases: ['USA', 'US', 'United States'],
  },
  Venezuela: { displayName: 'Bolivarian Republic of Venezuela', aliases: ['Venezuela'] },
  Zambia: { displayName: 'Republic of Zambia', aliases: ['Zambia'] },
} as const satisfies Record<string, CountryEntry>;

type CountryKey = keyof typeof UN_COUNTRY_CATALOG;

function buildCountryOptions(keys: readonly CountryKey[]): PortfolioOption[] {
  return keys.map((key) => {
    const entry = UN_COUNTRY_CATALOG[key];
    return {
      displayName: entry.displayName,
      value: entry.displayName,
      aliases: [...entry.aliases],
    };
  });
}

// Approved 50 UNSC portfolios
const UNSC_KEYS: readonly CountryKey[] = [
  'Argentina',
  'Australia',
  'Bahrain',
  'Brazil',
  'Chile',
  'China',
  'Colombia',
  'Cuba',
  'Czechia',
  'Democratic Republic of the Congo',
  'Denmark',
  'Egypt',
  'France',
  'Germany',
  'Ghana',
  'Greece',
  'Hungary',
  'India',
  'Indonesia',
  'Iran',
  'Iraq',
  'Ireland',
  'Israel',
  'Kenya',
  'Latvia',
  'Liberia',
  'Malaysia',
  'Morocco',
  'Mexico',
  'Netherlands',
  'Norway',
  'Pakistan',
  'Panama',
  'Poland',
  'Qatar',
  'Romania',
  'Russian Federation',
  'Saudi Arabia',
  'Serbia',
  'Somalia',
  'South Africa',
  'Republic of Korea',
  'Sweden',
  'Switzerland',
  'Thailand',
  'Türkiye',
  'United Arab Emirates',
  'Ukraine',
  'United Kingdom of Great Britain and Northern Ireland',
  'United States of America',
];

// Approved 50 UNHRC portfolios
const UNHRC_KEYS: readonly CountryKey[] = [
  'Albania',
  'Bangladesh',
  'Bhutan',
  'Botswana',
  'Brazil',
  'Cambodia',
  'Canada',
  'China',
  'Colombia',
  'Costa Rica',
  'Cuba',
  'Czechia',
  'Ecuador',
  'Ethiopia',
  'France',
  'Germany',
  'Hungary',
  'India',
  'Iran',
  'Iraq',
  'Israel',
  'Italy',
  'Japan',
  'Maldives',
  'Mongolia',
  'Morocco',
  'Nepal',
  'Netherlands',
  'Nigeria',
  'Pakistan',
  'Paraguay',
  'Peru',
  'Qatar',
  'Romania',
  'Russian Federation',
  'Rwanda',
  'Saudi Arabia',
  'Senegal',
  'Serbia',
  'South Africa',
  'Spain',
  'Sri Lanka',
  'Sweden',
  'Thailand',
  'Türkiye',
  'Ukraine',
  'United Kingdom of Great Britain and Northern Ireland',
  'United States of America',
  'Venezuela',
  'Zambia',
];

// Approved 50 UNCSW portfolios
const UNCSW_KEYS: readonly CountryKey[] = [
  'Albania',
  'Bangladesh',
  'Bhutan',
  'Botswana',
  'Brazil',
  'Cambodia',
  'Canada',
  'China',
  'Colombia',
  'Costa Rica',
  'Cuba',
  'Czechia',
  'Ethiopia',
  'Fiji',
  'France',
  'Germany',
  'Hungary',
  'India',
  'Iran',
  'Iraq',
  'Israel',
  'Italy',
  'Japan',
  'Laos',
  'Maldives',
  'Mongolia',
  'Morocco',
  'Nepal',
  'Netherlands',
  'Nigeria',
  'Pakistan',
  'Paraguay',
  'Qatar',
  'Romania',
  'Russian Federation',
  'Rwanda',
  'Saudi Arabia',
  'Senegal',
  'Serbia',
  'South Africa',
  'Spain',
  'Sweden',
  'Thailand',
  'Türkiye',
  'United Arab Emirates',
  'Ukraine',
  'United Kingdom of Great Britain and Northern Ireland',
  'United States of America',
  'Venezuela',
  'Zambia',
];

// Approved 65 AIPPM portfolios (Individual Name + Political Party Affiliation)
const AIPPM_ENTRIES: readonly CountryEntry[] = [
  { displayName: 'Narendra Modi (BJP)', aliases: [] },
  { displayName: 'Amit Shah (BJP)', aliases: [] },
  { displayName: 'Rajnath Singh (BJP)', aliases: [] },
  { displayName: 'Nirmala Sitharaman (BJP)', aliases: [] },
  { displayName: 'J. P. Nadda (BJP)', aliases: ['JP Nadda'] },
  { displayName: 'Kiren Rijiju (BJP)', aliases: [] },
  { displayName: 'Jyotiraditya Scindia (BJP)', aliases: [] },
  { displayName: 'Annapurna Devi (BJP)', aliases: [] },
  { displayName: 'Piyush Goyal (BJP)', aliases: [] },
  { displayName: 'Himanta Biswa Sarma (BJP)', aliases: [] },
  { displayName: 'Devendra Fadnavis (BJP)', aliases: [] },
  { displayName: 'Yogi Adityanath (BJP)', aliases: [] },
  { displayName: 'Smriti Irani (BJP)', aliases: [] },
  { displayName: 'Suvendu Adhikari (BJP)', aliases: [] },
  { displayName: 'Arjun Ram Meghwal (BJP)', aliases: [] },
  { displayName: 'Raghav Chadha (BJP)', aliases: [] },
  { displayName: 'Nitish Kumar (JD(U))', aliases: ['JDU'] },
  { displayName: 'N. Chandrababu Naidu (TDP)', aliases: ['N Chandrababu Naidu', 'Chandrababu Naidu'] },
  { displayName: 'Chirag Paswan (LJP)', aliases: [] },
  { displayName: 'Conrad K. Sangma (NPP)', aliases: ['Conrad Sangma'] },
  { displayName: 'Pawan Kalyan (Jana Sena Party)', aliases: ['JSP'] },
  { displayName: 'Eknath Shinde (Shiv Sena)', aliases: [] },
  { displayName: 'Rahul Gandhi (INC)', aliases: [] },
  { displayName: 'Mallikarjun Kharge (INC)', aliases: [] },
  { displayName: 'Sonia Gandhi (INC)', aliases: [] },
  { displayName: 'Shashi Tharoor (INC)', aliases: [] },
  { displayName: 'Priyanka Gandhi Vadra (INC)', aliases: [] },
  { displayName: 'Jairam Ramesh (INC)', aliases: [] },
  { displayName: 'Gaurav Gogoi (INC)', aliases: [] },
  { displayName: 'K. C. Venugopal (INC)', aliases: ['KC Venugopal'] },
  { displayName: 'Siddaramaiah (INC)', aliases: [] },
  { displayName: 'A. Revanth Reddy (INC)', aliases: ['A Revanth Reddy', 'Revanth Reddy'] },
  { displayName: 'Amar Kale (NCP)', aliases: [] },
  { displayName: 'Arvind Kejriwal (AAP)', aliases: [] },
  { displayName: 'Manish Sisodia (AAP)', aliases: [] },
  { displayName: 'Atishi (AAP)', aliases: [] },
  { displayName: 'Bhagwant Mann (AAP)', aliases: [] },
  { displayName: 'Sanjay Singh (AAP)', aliases: [] },
  { displayName: 'Mamata Banerjee (AITC)', aliases: ['TMC'] },
  { displayName: 'Abhishek Banerjee (AITC)', aliases: ['TMC'] },
  { displayName: 'Mahua Moitra (AITC)', aliases: ['TMC'] },
  { displayName: 'Kirti Azad (AITC)', aliases: ['TMC'] },
  { displayName: 'M. K. Stalin (DMK)', aliases: ['MK Stalin'] },
  { displayName: 'Kanimozhi Karunanidhi (DMK)', aliases: [] },
  { displayName: 'Akhilesh Yadav (Samajwadi Party)', aliases: ['SP'] },
  { displayName: 'Dimple Yadav (Samajwadi Party)', aliases: ['SP'] },
  { displayName: 'Sharad Pawar (NCP)', aliases: [] },
  { displayName: 'Supriya Sule (NCP)', aliases: [] },
  { displayName: 'Tejashwi Yadav (RJD)', aliases: [] },
  { displayName: 'Uddhav Thackeray (UBT)', aliases: [] },
  { displayName: 'Sanjay Raut (UBT)', aliases: [] },
  { displayName: 'Omar Abdullah (JKNC)', aliases: [] },
  { displayName: 'Mehbooba Mufti (PDP)', aliases: [] },
  { displayName: 'Asaduddin Owaisi (AIMIM)', aliases: [] },
  { displayName: 'Mayawati (BSP)', aliases: [] },
  { displayName: 'K. Chandrashekar Rao (BRS)', aliases: ['K Chandrashekar Rao', 'KCR'] },
  { displayName: 'Hemant Soren (JMM)', aliases: [] },
  { displayName: 'Naveen Patnaik (BJD)', aliases: [] },
  { displayName: 'Pradyot Bikram Manikya Debbarma (TIPRA Motha)', aliases: [] },
  { displayName: 'Pinarayi Vijayan (CPI(M))', aliases: ['CPIM'] },
  { displayName: 'C. Joseph Vijay (Vijay) (TVK)', aliases: ['Joseph Vijay', 'C Joseph Vijay'] },
  { displayName: 'Rajesh Ranjan (Pappu Yadav) (Independent)', aliases: [] },
  { displayName: 'Jitan Ram Manjhi (HAM(S))', aliases: ['HAMS'] },
  { displayName: 'H. D. Kumaraswamy (JD(S))', aliases: ['HD Kumaraswamy', 'JDS'] },
  { displayName: 'Jayant Chaudhary (RLD)', aliases: [] },
];

const AIPPM_PORTFOLIOS: string[] = AIPPM_ENTRIES.map((e) => e.displayName);

const unscOptions = buildCountryOptions(UNSC_KEYS);
const unhrcOptions = buildCountryOptions(UNHRC_KEYS);
const uncswOptions = buildCountryOptions(UNCSW_KEYS);
const aippmOptions: PortfolioOption[] = AIPPM_ENTRIES.map((e) => ({
  displayName: e.displayName,
  value: e.displayName,
  aliases: [...e.aliases],
}));

export const COMMITTEE_PORTFOLIOS: Record<CommitteeId, CommitteePortfolioData> = {
  UNSC: {
    id: 'UNSC',
    name: 'UNSC',
    fullName: 'United Nations Security Council',
    portfolioType: 'Country',
    strictSelection: true,
    portfolios: unscOptions.map((o) => o.displayName),
    portfolioOptions: unscOptions,
  },
  UNHRC: {
    id: 'UNHRC',
    name: 'UNHRC',
    fullName: 'United Nations Human Rights Council',
    portfolioType: 'Country',
    strictSelection: true,
    portfolios: unhrcOptions.map((o) => o.displayName),
    portfolioOptions: unhrcOptions,
  },
  UNCSW: {
    id: 'UNCSW',
    name: 'UNCSW',
    fullName: 'United Nations Commission on the Status of Women',
    portfolioType: 'Country',
    strictSelection: true,
    portfolios: uncswOptions.map((o) => o.displayName),
    portfolioOptions: uncswOptions,
  },
  AIPPM: {
    id: 'AIPPM',
    name: 'AIPPM',
    fullName: 'All India Political Parties Meet',
    portfolioType: 'Political Dignitary',
    strictSelection: true,
    portfolios: AIPPM_PORTFOLIOS,
    portfolioOptions: aippmOptions,
  },
};

export const AVAILABLE_COMMITTEES: CommitteeId[] = ['UNSC', 'UNHRC', 'UNCSW', 'AIPPM'];

export function getPortfoliosForCommittee(committee: string): string[] {
  if (!committee) return [];
  const found = COMMITTEE_PORTFOLIOS[committee as CommitteeId];
  return found ? found.portfolios : [];
}

export function getPortfolioOptionsForCommittee(committee: string): PortfolioOption[] {
  if (!committee) return [];
  const found = COMMITTEE_PORTFOLIOS[committee as CommitteeId];
  return found ? found.portfolioOptions : [];
}

export function isStrictPortfolioCommittee(committee: string): boolean {
  if (!committee) return false;
  const found = COMMITTEE_PORTFOLIOS[committee as CommitteeId];
  return found ? found.strictSelection : false;
}

export function isPortfolioAllowedForCommittee(committee: string, portfolioValue: string): boolean {
  const trimmed = portfolioValue.trim();
  if (!trimmed) return true;
  if (!isStrictPortfolioCommittee(committee)) return true;
  const options = getPortfolioOptionsForCommittee(committee);
  return options.some((opt) => opt.value === trimmed);
}
