// Country data with payment methods and exchange rates
// Exchange rates are static for now - structured for easy API integration later

export interface CountryData {
  code: string;
  name: string;
  flag: string;
  currency: {
    code: string;
    symbol: string;
    name: string;
  };
  exchangeRate: number; // 1 USD = X local currency
  sendMethods: string[];
  receiveMethods: string[];
  // Investor-grade narrative data
  marketNarrative: string;
  primaryPaymentRail: string;
  settlementSpeed: string;
  hasMobileMoney: boolean;
  heroDescription: string;
}

// Mock exchange rates - replace with API call later
const mockExchangeRates: Record<string, number> = {
  NG: 1500,      // Nigerian Naira
  GH: 15.5,      // Ghanaian Cedi
  KE: 153,       // Kenyan Shilling
  RW: 1280,      // Rwandan Franc
  UG: 3750,      // Ugandan Shilling
  TZ: 2500,      // Tanzanian Shilling
  ZA: 18.5,      // South African Rand
  SN: 610,       // CFA Franc (Senegal)
  CM: 610,       // CFA Franc (Cameroon)
  CI: 610,       // CFA Franc (Ivory Coast)
  BJ: 610,       // CFA Franc (Benin)
  TG: 610,       // CFA Franc (Togo)
  ML: 610,       // CFA Franc (Mali)
  BF: 610,       // CFA Franc (Burkina Faso)
  GA: 610,       // CFA Franc (Gabon)
  CD: 2750,      // Congolese Franc (DRC)
  CG: 610,       // CFA Franc (Congo)
  ZM: 27,        // Zambian Kwacha
  MW: 1700,      // Malawian Kwacha
  BW: 13.5,      // Botswana Pula
  US: 1,         // US Dollar
  GB: 0.79,      // British Pound
  CA: 1.36,      // Canadian Dollar
};

const currencyInfo: Record<string, { code: string; symbol: string; name: string }> = {
  NG: { code: "NGN", symbol: "₦", name: "Nigerian Naira" },
  GH: { code: "GHS", symbol: "₵", name: "Ghanaian Cedi" },
  KE: { code: "KES", symbol: "KSh", name: "Kenyan Shilling" },
  RW: { code: "RWF", symbol: "FRw", name: "Rwandan Franc" },
  UG: { code: "UGX", symbol: "USh", name: "Ugandan Shilling" },
  TZ: { code: "TZS", symbol: "TSh", name: "Tanzanian Shilling" },
  ZA: { code: "ZAR", symbol: "R", name: "South African Rand" },
  SN: { code: "XOF", symbol: "CFA", name: "CFA Franc" },
  CM: { code: "XAF", symbol: "CFA", name: "CFA Franc" },
  CI: { code: "XOF", symbol: "CFA", name: "CFA Franc" },
  BJ: { code: "XOF", symbol: "CFA", name: "CFA Franc" },
  TG: { code: "XOF", symbol: "CFA", name: "CFA Franc" },
  ML: { code: "XOF", symbol: "CFA", name: "CFA Franc" },
  BF: { code: "XOF", symbol: "CFA", name: "CFA Franc" },
  GA: { code: "XAF", symbol: "CFA", name: "CFA Franc" },
  CD: { code: "CDF", symbol: "FC", name: "Congolese Franc" },
  CG: { code: "XAF", symbol: "CFA", name: "CFA Franc" },
  ZM: { code: "ZMW", symbol: "ZK", name: "Zambian Kwacha" },
  MW: { code: "MWK", symbol: "MK", name: "Malawian Kwacha" },
  BW: { code: "BWP", symbol: "P", name: "Botswana Pula" },
  US: { code: "USD", symbol: "$", name: "US Dollar" },
  GB: { code: "GBP", symbol: "£", name: "British Pound" },
  CA: { code: "CAD", symbol: "C$", name: "Canadian Dollar" },
};

// Country-specific market narratives for investor-grade storytelling
const countryNarratives: Record<string, { narrative: string; primaryRail: string; settlement: string; hasMobileMoney: boolean; heroDescription: string }> = {
  NG: {
    narrative: "Nigeria is Africa's largest economy with 200M+ people and a $500B+ GDP. Its young, mobile-first population drives massive P2P payment volumes, making it a critical market for pan-African financial infrastructure.",
    primaryRail: "P2P Bank Transfers & Local Banks",
    settlement: "Instant, 24/7 availability",
    hasMobileMoney: false,
    heroDescription: "Send money to Nigeria in seconds. Access Africa's largest economy with instant bank transfers and competitive Naira rates.",
  },
  GH: {
    narrative: "Ghana leads West Africa in mobile money adoption with 40%+ adult penetration. Its stable economy and regulatory environment make it a strategic hub for cross-border payments in the ECOWAS region.",
    primaryRail: "Mobile Money & Bank Transfers",
    settlement: "Near-instant, 24/7",
    hasMobileMoney: true,
    heroDescription: "Move money to Ghana effortlessly. Mobile Money or bank transfers — your cedis arrive instantly.",
  },
  KE: {
    narrative: "Kenya pioneered mobile money with M-Pesa, now processing $50B+ annually. It's the fintech capital of East Africa with 80%+ mobile money penetration among adults.",
    primaryRail: "Mobile Money (M-Pesa)",
    settlement: "Instant, 24/7",
    hasMobileMoney: true,
    heroDescription: "Send to M-Pesa instantly. Kenya's leading mobile money network, now just a tap away.",
  },
  RW: {
    narrative: "Rwanda is Africa's fastest-digitizing economy with government-backed mobile money initiatives. Its 'cashless Rwanda' vision creates unique infrastructure opportunities.",
    primaryRail: "Mobile Money & Bank Transfers",
    settlement: "Near-instant, 24/7",
    heroDescription: "Transfer to Rwanda seamlessly. Support Africa's fastest-digitizing economy with instant mobile money.",
    hasMobileMoney: true,
  },
  UG: {
    narrative: "Uganda has 30M+ mobile money accounts, surpassing traditional bank accounts. It's a critical East African corridor for remittances and cross-border trade.",
    primaryRail: "Mobile Money",
    settlement: "Instant, 24/7",
    hasMobileMoney: true,
    heroDescription: "Send to Uganda instantly. 30M+ mobile money users ready to receive your transfers.",
  },
  TZ: {
    narrative: "Tanzania processes $7B+ in mobile money monthly, with operators like Vodacom M-Pesa and Airtel Money dominating. It's the second-largest mobile money market in East Africa.",
    primaryRail: "Mobile Money",
    settlement: "Instant, 24/7",
    hasMobileMoney: true,
    heroDescription: "Transfer to Tanzania in moments. Reach Vodacom M-Pesa and Airtel Money wallets directly.",
  },
  ZA: {
    narrative: "South Africa has the most sophisticated banking infrastructure in Africa with $400B+ in assets. Its established EFT system enables seamless integration for continental expansion.",
    primaryRail: "EFT & Bank Transfers",
    settlement: "Same-day to instant",
    hasMobileMoney: false,
    heroDescription: "Send to South Africa with confidence. Access Africa's most sophisticated banking system instantly.",
  },
  SN: {
    narrative: "Senegal anchors the Francophone West African mobile money ecosystem with Orange Money dominance. Its CFA franc zone membership enables seamless 8-country coverage.",
    primaryRail: "Mobile Money (Orange)",
    settlement: "Near-instant, 24/7",
    hasMobileMoney: true,
    heroDescription: "Move money to Senegal effortlessly. Orange Money and bank transfers, all in one place.",
  },
  CM: {
    narrative: "Cameroon bridges Central and West Africa with both CFA zones. Its 25M population and bilingual market makes it strategic for pan-African expansion.",
    primaryRail: "Mobile Money & Bank Transfers",
    settlement: "Near-instant, 24/7",
    hasMobileMoney: true,
    heroDescription: "Send to Cameroon seamlessly. Bridge Central and West Africa with instant transfers.",
  },
  CI: {
    narrative: "Ivory Coast is the economic powerhouse of Francophone West Africa with the highest GDP in UEMOA. Its mature mobile money market processes billions monthly.",
    primaryRail: "Mobile Money (Orange, MTN)",
    settlement: "Instant, 24/7",
    hasMobileMoney: true,
    heroDescription: "Transfer to Ivory Coast instantly. West Africa's economic powerhouse at your fingertips.",
  },
  BJ: {
    narrative: "Benin serves as a key trade corridor between Nigeria and Francophone West Africa. Its strategic location enables critical cross-border payment flows.",
    primaryRail: "Mobile Money",
    settlement: "Near-instant, 24/7",
    hasMobileMoney: true,
    heroDescription: "Send to Benin quickly. Mobile money transfers connecting West Africa's key trade corridor.",
  },
  TG: {
    narrative: "Togo is a compact but strategic market connecting Ghana, Benin, and Burkina Faso. Its growing mobile money adoption supports regional trade payments.",
    primaryRail: "Mobile Money",
    settlement: "Near-instant, 24/7",
    hasMobileMoney: true,
    heroDescription: "Send to Togo instantly. Connect to West Africa's growing mobile money network.",
  },
  ML: {
    narrative: "Mali is a key Sahelian market with strong mobile money growth despite challenges. Orange Money dominates, enabling financial inclusion for millions.",
    primaryRail: "Mobile Money (Orange)",
    settlement: "Near-instant",
    hasMobileMoney: true,
    heroDescription: "Transfer to Mali effortlessly. Orange Money reaching millions across the Sahel.",
  },
  BF: {
    narrative: "Burkina Faso is a growing mobile money market in the CFA zone with strong Orange Money presence. It's a strategic link in the Sahelian payment corridor.",
    primaryRail: "Mobile Money",
    settlement: "Near-instant",
    hasMobileMoney: true,
    heroDescription: "Send to Burkina Faso quickly. Mobile money connecting the Sahelian corridor.",
  },
  GA: {
    narrative: "Gabon has the highest GDP per capita in Central Africa. Its oil-driven economy and small population create unique high-value payment opportunities.",
    primaryRail: "Mobile Money & Bank Transfers",
    settlement: "Near-instant, 24/7",
    hasMobileMoney: true,
    heroDescription: "Transfer to Gabon seamlessly. Access Central Africa's wealthiest economy instantly.",
  },
  CD: {
    narrative: "DR Congo has 100M+ people and massive untapped potential. Mobile money is exploding with providers like Airtel Money and M-Pesa serving millions without bank access.",
    primaryRail: "Mobile Money",
    settlement: "Near-instant, 24/7",
    hasMobileMoney: true,
    heroDescription: "Send to DR Congo instantly. Mobile money reaching 100M+ people across the region.",
  },
  CG: {
    narrative: "Republic of Congo is a strategic Central African market with growing mobile money adoption and important trade links to neighboring DRC.",
    primaryRail: "Mobile Money & Bank Transfers",
    settlement: "Near-instant",
    hasMobileMoney: true,
    heroDescription: "Transfer to Congo effortlessly. Bridge Central Africa with instant mobile money.",
  },
  ZM: {
    narrative: "Zambia connects Southern and East Africa with strategic trade corridors. Mobile money growth is accelerating, with MTN and Airtel leading adoption.",
    primaryRail: "Mobile Money & Bank Transfers",
    settlement: "Near-instant, 24/7",
    hasMobileMoney: true,
    heroDescription: "Send to Zambia quickly. MTN and Airtel Money connecting Southern and East Africa.",
  },
  MW: {
    narrative: "Malawi has seen explosive mobile money growth, with Airtel Money leading. Its agricultural economy drives seasonal payment patterns.",
    primaryRail: "Mobile Money",
    settlement: "Near-instant",
    hasMobileMoney: true,
    heroDescription: "Transfer to Malawi instantly. Airtel Money reaching communities across the warm heart of Africa.",
  },
  BW: {
    narrative: "Botswana has Africa's highest credit rating and sophisticated banking infrastructure. Its stable economy makes it ideal for secure cross-border flows.",
    primaryRail: "Bank Transfers & EFT",
    settlement: "Same-day to instant",
    hasMobileMoney: false,
    heroDescription: "Send to Botswana with confidence. Africa's most stable economy, your most reliable transfers.",
  },
  US: {
    narrative: "The United States is the largest source of remittances to Africa at $40B+ annually. Dayfi enables diaspora to send money home instantly and affordably.",
    primaryRail: "Bank Transfers & Wire",
    settlement: "Same-day to instant",
    hasMobileMoney: false,
    heroDescription: "Send from the US to Africa instantly. Join the diaspora moving $40B+ home every year, now faster.",
  },
  GB: {
    narrative: "The UK hosts a large African diaspora sending billions home annually. Dayfi provides faster, cheaper alternatives to traditional remittance services.",
    primaryRail: "Faster Payments & Bank Transfers",
    settlement: "Instant to same-day",
    hasMobileMoney: false,
    heroDescription: "Transfer from the UK in seconds. Faster Payments means your money arrives before you finish your tea.",
  },
  CA: {
    narrative: "Canada has a growing African immigrant population, driving increasing remittance volumes. Interac enables seamless domestic integration.",
    primaryRail: "Interac & Bank Transfers",
    settlement: "Same-day to instant",
    hasMobileMoney: false,
    heroDescription: "Send from Canada effortlessly. Interac integration makes supporting family back home simple.",
  },
};

// Payment methods per country
const paymentMethods: Record<string, { send: string[]; receive: string[] }> = {
  NG: {
    send: ["P2P (Bank Transfer)", "Bank Transfer"],
    receive: ["Bank Transfer", "Mobile Money"],
  },
  GH: {
    send: ["Mobile Money", "Bank Transfer"],
    receive: ["Mobile Money", "Bank Transfer"],
  },
  KE: {
    send: ["Mobile Money", "Bank Transfer"],
    receive: ["Mobile Money", "Bank Transfer"],
  },
  RW: {
    send: ["Mobile Money", "Bank Transfer"],
    receive: ["Mobile Money", "Bank Transfer"],
  },
  UG: {
    send: ["Mobile Money", "Bank Transfer"],
    receive: ["Mobile Money", "Bank Transfer"],
  },
  TZ: {
    send: ["Mobile Money", "Bank Transfer"],
    receive: ["Mobile Money", "Bank Transfer"],
  },
  ZA: {
    send: ["EFT (Bank Transfer)", "Bank Transfer"],
    receive: ["EFT (Bank Transfer)", "Bank Transfer"],
  },
  SN: {
    send: ["Mobile Money", "Bank Transfer"],
    receive: ["Mobile Money", "Bank Transfer"],
  },
  CM: {
    send: ["Mobile Money", "Bank Transfer"],
    receive: ["Mobile Money", "Bank Transfer"],
  },
  CI: {
    send: ["Mobile Money", "Bank Transfer"],
    receive: ["Mobile Money", "Bank Transfer"],
  },
  BJ: {
    send: ["Mobile Money", "Bank Transfer"],
    receive: ["Mobile Money", "Bank Transfer"],
  },
  TG: {
    send: ["Mobile Money", "Bank Transfer"],
    receive: ["Mobile Money", "Bank Transfer"],
  },
  ML: {
    send: ["Mobile Money", "Bank Transfer"],
    receive: ["Mobile Money", "Bank Transfer"],
  },
  BF: {
    send: ["Mobile Money", "Bank Transfer"],
    receive: ["Mobile Money", "Bank Transfer"],
  },
  GA: {
    send: ["Mobile Money", "Bank Transfer"],
    receive: ["Mobile Money", "Bank Transfer"],
  },
  CD: {
    send: ["Mobile Money", "Bank Transfer"],
    receive: ["Mobile Money", "Bank Transfer"],
  },
  CG: {
    send: ["Mobile Money", "Bank Transfer"],
    receive: ["Mobile Money", "Bank Transfer"],
  },
  ZM: {
    send: ["Mobile Money", "Bank Transfer"],
    receive: ["Mobile Money", "Bank Transfer"],
  },
  MW: {
    send: ["Mobile Money", "Bank Transfer"],
    receive: ["Mobile Money", "Bank Transfer"],
  },
  BW: {
    send: ["Bank Transfer", "EFT (Bank Transfer)"],
    receive: ["Bank Transfer", "EFT (Bank Transfer)"],
  },
  US: {
    send: ["Bank Transfer", "Wire Transfer"],
    receive: ["Bank Transfer", "Wire Transfer"],
  },
  GB: {
    send: ["Bank Transfer", "Faster Payments"],
    receive: ["Bank Transfer", "Faster Payments"],
  },
  CA: {
    send: ["Bank Transfer", "Interac"],
    receive: ["Bank Transfer", "Interac"],
  },
};

// Base country data
const baseCountries = [
  { code: "NG", name: "Nigeria", flag: "/assets/icons/svgs/world_flags/nigeria.svg" },
  { code: "GH", name: "Ghana", flag: "/assets/icons/svgs/world_flags/ghana.svg" },
  { code: "KE", name: "Kenya", flag: "/assets/icons/svgs/world_flags/kenya.svg" },
  { code: "RW", name: "Rwanda", flag: "/assets/icons/svgs/world_flags/rwanda.svg" },
  { code: "UG", name: "Uganda", flag: "/assets/icons/svgs/world_flags/uganda.svg" },
  { code: "TZ", name: "Tanzania", flag: "/assets/icons/svgs/world_flags/tanzania.svg" },
  { code: "ZA", name: "South Africa", flag: "/assets/icons/svgs/world_flags/south africa.svg" },
  { code: "SN", name: "Senegal", flag: "/assets/icons/svgs/world_flags/senegal.svg" },
  { code: "CM", name: "Cameroon", flag: "/assets/icons/svgs/world_flags/cameroon.svg" },
  { code: "CI", name: "Ivory Coast", flag: "/assets/icons/svgs/world_flags/ivory coast.svg" },
  { code: "BJ", name: "Benin", flag: "/assets/icons/svgs/world_flags/benin.svg" },
  { code: "TG", name: "Togo", flag: "/assets/icons/svgs/world_flags/togo.svg" },
  { code: "ML", name: "Mali", flag: "/assets/icons/svgs/world_flags/mali.svg" },
  { code: "BF", name: "Burkina Faso", flag: "/assets/icons/svgs/world_flags/burkina faso.svg" },
  { code: "GA", name: "Gabon", flag: "/assets/icons/svgs/world_flags/gabon.svg" },
  { code: "CD", name: "DR Congo", flag: "/assets/icons/svgs/world_flags/democratic republic of congo.svg" },
  { code: "CG", name: "Congo", flag: "/assets/icons/svgs/world_flags/republic of the congo.svg" },
  { code: "ZM", name: "Zambia", flag: "/assets/icons/svgs/world_flags/zambia.svg" },
  { code: "MW", name: "Malawi", flag: "/assets/icons/svgs/world_flags/malawi.svg" },
  { code: "BW", name: "Botswana", flag: "/assets/icons/svgs/world_flags/botswana.svg" },
//   { code: "US", name: "United States", flag: "/assets/icons/svgs/world_flags/united states.svg" },
//   { code: "GB", name: "United Kingdom", flag: "/assets/icons/svgs/world_flags/united kingdom.svg" },
//   { code: "CA", name: "Canada", flag: "/assets/icons/svgs/world_flags/canada.svg" },
];

// Build full country data with all details
export const countryData: CountryData[] = baseCountries
  .map((country) => {
    const narrative = countryNarratives[country.code] || {
      narrative: `${country.name} is a key market in Africa's growing financial ecosystem.`,
      primaryRail: "Bank Transfers",
      settlement: "Near-instant",
      hasMobileMoney: false,
      heroDescription: `Send and receive money in ${country.name} instantly with Dayfi.`,
    };
    return {
      ...country,
      currency: currencyInfo[country.code],
      exchangeRate: mockExchangeRates[country.code],
      sendMethods: paymentMethods[country.code]?.send || ["Bank Transfer"],
      receiveMethods: paymentMethods[country.code]?.receive || ["Bank Transfer"],
      marketNarrative: narrative.narrative,
      primaryPaymentRail: narrative.primaryRail,
      settlementSpeed: narrative.settlement,
      hasMobileMoney: narrative.hasMobileMoney,
      heroDescription: narrative.heroDescription,
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

// Helper function to get country by code
export function getCountryByCode(code: string): CountryData | undefined {
  return countryData.find(
    (country) => country.code.toLowerCase() === code.toLowerCase()
  );
}

// Helper function to format exchange rate display
export function formatExchangeRate(country: CountryData): string {
  if (country.code === "US") {
    return "1 USD = $1.00";
  }
  return `1 USD = ${country.currency.symbol}${country.exchangeRate.toLocaleString()}`;
}

// Get total countries count for display
export function getTotalCountriesCount(): number {
  return countryData.length;
}

// TODO: Replace with actual API call
export async function fetchLiveExchangeRate(countryCode: string): Promise<number> {
  // Placeholder for future API integration
  // Example: const response = await fetch(`/api/exchange-rate/${countryCode}`);
  // return response.json();
  return mockExchangeRates[countryCode] || 1;
}
