export interface MarketAsset {
  id: string;
  name: string;
  symbol: string;
  category: 'indian_market' | 'global_indices' | 'crypto' | 'commodities' | 'safe_investments';
  market: string;
  currency: string;
  startingPrice: number;
  currentPrice: number;
  volatility: number;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Very High';
  dividendYield: number;
  trendBias: number;
  minInvestment: number;
  icon: string;
  description: string;
  priceHistory: number[]; // Store last 30 days of price history
}

export const MARKET_ASSETS: MarketAsset[] = [
  // Safe Investments
  {
    id: 'safe_fd',
    name: 'Fixed Deposit (FD)',
    symbol: 'BANK_FD',
    category: 'safe_investments',
    market: 'State Bank',
    currency: '₹',
    startingPrice: 100,
    currentPrice: 100,
    volatility: 0.0005, // very stable
    riskLevel: 'Low',
    dividendYield: 0.0002, // extra daily return
    trendBias: 0.0002, // steady compounding interest (approx 7.3% annual)
    minInvestment: 500,
    icon: '🏛️',
    description: 'A risk-free term deposit with the local rural bank that guarantees steady interest returns.',
    priceHistory: Array(30).fill(100)
  },
  {
    id: 'safe_bond',
    name: 'Government Bond (G-Sec)',
    symbol: 'GOVT_BOND',
    category: 'safe_investments',
    market: 'RBI Debt Market',
    currency: '₹',
    startingPrice: 1000,
    currentPrice: 1000,
    volatility: 0.001,
    riskLevel: 'Low',
    dividendYield: 0.0003,
    trendBias: 0.0003,
    minInvestment: 1000,
    icon: '📜',
    description: 'Sovereign-backed sovereign bonds issued by the Government of India. Safest long-term play.',
    priceHistory: Array(30).fill(1000)
  },
  {
    id: 'safe_mutual',
    name: 'Liquid Mutual Fund',
    symbol: 'MUTF_LQ',
    category: 'safe_investments',
    market: 'Indian Mutual Funds',
    currency: '₹',
    startingPrice: 150,
    currentPrice: 150,
    volatility: 0.004,
    riskLevel: 'Low',
    dividendYield: 0,
    trendBias: 0.0004,
    minInvestment: 500,
    icon: '📈',
    description: 'Debt mutual fund investing in highly rated short-term instruments. High liquidity and minimal volatility.',
    priceHistory: Array(30).fill(150)
  },
  {
    id: 'safe_index_fund',
    name: 'Nifty 50 Index Fund',
    symbol: 'IDX_NIFT',
    category: 'safe_investments',
    market: 'NSE Passive Funds',
    currency: '₹',
    startingPrice: 220,
    currentPrice: 220,
    volatility: 0.008,
    riskLevel: 'Medium',
    dividendYield: 0,
    trendBias: 0.0007,
    minInvestment: 500,
    icon: '📊',
    description: 'Exposed to India under-growth index. Low-cost passive compounding tracking the top 50 corporate giants.',
    priceHistory: Array(30).fill(220)
  },
  {
    id: 'safe_gold_etf',
    name: 'Gold ETF',
    symbol: 'GOLDBEES',
    category: 'safe_investments',
    market: 'Commodity Exchange',
    currency: '₹',
    startingPrice: 70,
    currentPrice: 70,
    volatility: 0.006,
    riskLevel: 'Low',
    dividendYield: 0,
    trendBias: 0.0005,
    minInvestment: 500,
    icon: '👑',
    description: 'Paper gold fund. Safely buy or sell fractional fractions of 24k gold units on the stock market without locker risk.',
    priceHistory: Array(30).fill(70)
  },

  // Indian Stocks & Indices
  {
    id: 'ind_nifty',
    name: 'Nifty 50 Index',
    symbol: 'NIFTY50',
    category: 'indian_market',
    market: 'National Stock Exchange',
    currency: '₹',
    startingPrice: 22000,
    currentPrice: 22000,
    volatility: 0.012,
    riskLevel: 'Medium',
    dividendYield: 0.0001,
    trendBias: 0.0008,
    minInvestment: 1000,
    icon: '🇮🇳',
    description: 'The benchmark index of the Indian stock market representing the weighted performance of top 50 companies.',
    priceHistory: Array(30).fill(22000)
  },
  {
    id: 'ind_sensex',
    name: 'Sensex Index',
    symbol: 'SENSEX',
    category: 'indian_market',
    market: 'Bombay Stock Exchange',
    currency: '₹',
    startingPrice: 73000,
    currentPrice: 73000,
    volatility: 0.011,
    riskLevel: 'Medium',
    dividendYield: 0.0001,
    trendBias: 0.0008,
    minInvestment: 1000,
    icon: '🏛️',
    description: 'Oldest benchmark index of Asiatic exchange tracker, tracking top 30 established blue-chip companies directly.',
    priceHistory: Array(30).fill(73000)
  },
  {
    id: 'ind_banknifty',
    name: 'Bank Nifty',
    symbol: 'BANKNIFTY',
    category: 'indian_market',
    market: 'NSE Banking Sector',
    currency: '₹',
    startingPrice: 48000,
    currentPrice: 48000,
    volatility: 0.016,
    riskLevel: 'Medium',
    dividendYield: 0,
    trendBias: 0.0009,
    minInvestment: 1000,
    icon: '🏦',
    description: 'Aggregates major private and public sector banking corporations, highly reactive to RBI fiscal announcements.',
    priceHistory: Array(30).fill(48000)
  },
  {
    id: 'ind_reliant',
    name: 'Reliant Industries',
    symbol: 'RELIANT',
    category: 'indian_market',
    market: 'NSE Stocks',
    currency: '₹',
    startingPrice: 2500,
    currentPrice: 2500,
    volatility: 0.018,
    riskLevel: 'Medium',
    dividendYield: 0.0002,
    trendBias: 0.001,
    minInvestment: 500,
    icon: '⛽',
    description: 'Energy, cellular network digital service and retail mega-conglomerate resembling Reliance Industries.',
    priceHistory: Array(30).fill(2500)
  },
  {
    id: 'ind_tatan',
    name: 'Tatan Mills & Motors',
    symbol: 'TATAN',
    category: 'indian_market',
    market: 'NSE Stocks',
    currency: '₹',
    startingPrice: 3000,
    currentPrice: 3000,
    volatility: 0.017,
    riskLevel: 'Medium',
    dividendYield: 0.0003,
    trendBias: 0.0011,
    minInvestment: 500,
    icon: '🚜',
    description: 'Steels, motors, electrical grids, and services giant. Trusted with generations of rural and urban wealth alike.',
    priceHistory: Array(30).fill(3000)
  },
  {
    id: 'ind_infotech',
    name: 'Infotech IT Solutions',
    symbol: 'INFOTECH',
    category: 'indian_market',
    market: 'NSE Stocks',
    currency: '₹',
    startingPrice: 1500,
    currentPrice: 1500,
    volatility: 0.02,
    riskLevel: 'Medium',
    dividendYield: 0.0004,
    trendBias: 0.0009,
    minInvestment: 500,
    icon: '💻',
    description: 'Global IT supplier and consultant software group built by original Indian tech visionaries.',
    priceHistory: Array(30).fill(1500)
  },
  {
    id: 'ind_hfdc',
    name: 'HFDC Trust Bank',
    symbol: 'HFDC',
    category: 'indian_market',
    market: 'NSE Stocks',
    currency: '₹',
    startingPrice: 1600,
    currentPrice: 1600,
    volatility: 0.015,
    riskLevel: 'Medium',
    dividendYield: 0.0002,
    trendBias: 0.0008,
    minInvestment: 500,
    icon: '🏢',
    description: 'India’s largest private commercial mortgage banking ledger, a titan of conservative risk-assessed lending.',
    priceHistory: Array(30).fill(1600)
  },
  {
    id: 'ind_adan',
    name: 'Adan Green Energy',
    symbol: 'ADAN',
    category: 'indian_market',
    market: 'NSE Stocks',
    currency: '₹',
    startingPrice: 2000,
    currentPrice: 2000,
    volatility: 0.045, // very volatile
    riskLevel: 'High',
    dividendYield: 0,
    trendBias: 0.0015,
    minInvestment: 1000,
    icon: '🔋',
    description: 'Furious investment in green power, gas pipelines and port harbors. Highly reactive to political news.',
    priceHistory: Array(30).fill(2000)
  },
  {
    id: 'ind_itc',
    name: 'Indian Tobacco & Hotels',
    symbol: 'ITC',
    category: 'indian_market',
    market: 'NSE Stocks',
    currency: '₹',
    startingPrice: 400,
    currentPrice: 400,
    volatility: 0.01,
    riskLevel: 'Low',
    dividendYield: 0.0005, // Great dividends
    trendBias: 0.0006,
    minInvestment: 100,
    icon: '🚬',
    description: 'Consumer agricultural crops, paper bags, hotels and cigarette monopoly. Generous compounding dividend machine.',
    priceHistory: Array(30).fill(400)
  },

  // Global Indices
  {
    id: 'glob_sp500',
    name: 'S&P 500 Index',
    symbol: 'SPX',
    category: 'global_indices',
    market: 'US Stock Market',
    currency: '$',
    startingPrice: 5200,
    currentPrice: 5200,
    volatility: 0.008,
    riskLevel: 'Medium',
    dividendYield: 0.0001,
    trendBias: 0.0007,
    minInvestment: 1000,
    icon: '🇺🇸',
    description: 'Standard & Poor’s Index tracking 500 of the largest listed US companies. The backbone of global passive wealth.',
    priceHistory: Array(30).fill(5200)
  },
  {
    id: 'glob_nasdaq',
    name: 'Nasdaq 100',
    symbol: 'IXIC',
    category: 'global_indices',
    market: 'US Tech Market',
    currency: '$',
    startingPrice: 18000,
    currentPrice: 18000,
    volatility: 0.014,
    riskLevel: 'High',
    dividendYield: 0,
    trendBias: 0.001,
    minInvestment: 1000,
    icon: '🤖',
    description: 'Heavily weighted towards technology titans, silicon labs, artificial intelligence development and software groups.',
    priceHistory: Array(30).fill(18000)
  },
  {
    id: 'glob_dow',
    name: 'Dow Jones Index',
    symbol: 'DJI',
    category: 'global_indices',
    market: 'US Blue Chip Exchange',
    currency: '$',
    startingPrice: 39000,
    currentPrice: 39000,
    volatility: 0.007,
    riskLevel: 'Medium',
    dividendYield: 0.0001,
    trendBias: 0.0006,
    minInvestment: 1000,
    icon: '🦾',
    description: 'Tracks 30 key legacy corporate players representing major industrial grids and manufacturing networks throughout America.',
    priceHistory: Array(30).fill(39000)
  },
  {
    id: 'glob_ftse',
    name: 'FTSE 100',
    symbol: 'FTSE',
    category: 'global_indices',
    market: 'London Stock Exchange',
    currency: '£',
    startingPrice: 8000,
    currentPrice: 8000,
    volatility: 0.009,
    riskLevel: 'Medium',
    dividendYield: 0.0002,
    trendBias: 0.0005,
    minInvestment: 1000,
    icon: '🇬🇧',
    description: 'The top 100 blue chips listed in the UK, heavily exposed to global minerals, petroleum, and finance nodes.',
    priceHistory: Array(30).fill(8000)
  },
  {
    id: 'glob_dax',
    name: 'DAX Performance Index',
    symbol: 'DAX',
    category: 'global_indices',
    market: 'Frankfurt Bourse',
    currency: '€',
    startingPrice: 18000,
    currentPrice: 18000,
    volatility: 0.011,
    riskLevel: 'Medium',
    dividendYield: 0.0001,
    trendBias: 0.0006,
    minInvestment: 1000,
    icon: '🇩🇪',
    description: 'Germany’s top 40 industrial companies, heavily exposing the holder to manufacturing engineering and chemical giants.',
    priceHistory: Array(30).fill(18000)
  },
  {
    id: 'glob_nikkei',
    name: 'Nikkei 225',
    symbol: 'N225',
    category: 'global_indices',
    market: 'Tokyo Stock Exchange',
    currency: '¥',
    startingPrice: 39000,
    currentPrice: 39000,
    volatility: 0.013,
    riskLevel: 'Medium',
    dividendYield: 0.0001,
    trendBias: 0.0007,
    minInvestment: 1000,
    icon: '🇯🇵',
    description: 'Japan benchmark tracker containing robotic fabs, automotive hubs, microelectronics hardware labs and steel foundries.',
    priceHistory: Array(30).fill(39000)
  },
  {
    id: 'glob_hangseng',
    name: 'Hang Seng Index',
    symbol: 'HSI',
    category: 'global_indices',
    market: 'Hong Kong Exchange',
    currency: 'HK$',
    startingPrice: 17000,
    currentPrice: 17000,
    volatility: 0.018,
    riskLevel: 'High',
    dividendYield: 0.0002,
    trendBias: 0.0004,
    minInvestment: 1000,
    icon: '🇭🇰',
    description: 'Tracks major banks, technology conglomerates and real estate trusts listed on the prestigious Hong Kong exchange.',
    priceHistory: Array(30).fill(17000)
  },

  // Crypto Category
  {
    id: 'cry_btc',
    name: 'Bitcoin',
    symbol: 'BTC',
    category: 'crypto',
    market: 'Global Crypto',
    currency: '₹',
    startingPrice: 5500000,
    currentPrice: 5500000,
    volatility: 0.06, // heavy crypto swing
    riskLevel: 'Very High',
    dividendYield: 0,
    trendBias: 0.002, // high average upward hype
    minInvestment: 500,
    icon: '₿',
    description: 'The sovereign decentralized coin ledger. Digital gold, highly volatile but historically rewarding.',
    priceHistory: Array(30).fill(5500000)
  },
  {
    id: 'cry_eth',
    name: 'Ethereum',
    symbol: 'ETH',
    category: 'crypto',
    market: 'Global Crypto',
    currency: '₹',
    startingPrice: 280000,
    currentPrice: 280000,
    volatility: 0.07,
    riskLevel: 'Very High',
    dividendYield: 0,
    trendBias: 0.0018,
    minInvestment: 500,
    icon: '♦️',
    description: 'The default platform hosting global execution smart contracts, financial apps and NFTs.',
    priceHistory: Array(30).fill(280000)
  },
  {
    id: 'cry_sol',
    name: 'Solana',
    symbol: 'SOL',
    category: 'crypto',
    market: 'Global Crypto',
    currency: '₹',
    startingPrice: 12000,
    currentPrice: 12000,
    volatility: 0.09,
    riskLevel: 'Very High',
    dividendYield: 0,
    trendBias: 0.0025,
    minInvestment: 500,
    icon: '☀️',
    description: 'Ultra high frequency network hosting decentralized exchanges, webapps and highly liquid speculative meme tokens.',
    priceHistory: Array(30).fill(12000)
  },
  {
    id: 'cry_binance',
    name: 'Binance Coin-like Asset',
    symbol: 'BNB',
    category: 'crypto',
    market: 'Global Crypto',
    currency: '₹',
    startingPrice: 48000,
    currentPrice: 48000,
    volatility: 0.05,
    riskLevel: 'Very High',
    dividendYield: 0,
    trendBias: 0.0015,
    minInvestment: 500,
    icon: '🔶',
    description: 'Native fuel token of major network nodes and exchanges. Backed by transactional velocity of trade volumes.',
    priceHistory: Array(30).fill(48000)
  },
  {
    id: 'cry_doge',
    name: 'Dogecoin-like Asset',
    symbol: 'DOGE',
    category: 'crypto',
    market: 'Global Crypto',
    currency: '₹',
    startingPrice: 15,
    currentPrice: 15,
    volatility: 0.15, // insane volatility
    riskLevel: 'Very High',
    dividendYield: 0,
    trendBias: 0.001,
    minInvestment: 100,
    icon: '🐕',
    description: 'A dog-themed humorous community token. Swings wildly based on billionaire tweets and social chatter.',
    priceHistory: Array(30).fill(15)
  },
  {
    id: 'cry_polygon',
    name: 'Polygon-like Asset',
    symbol: 'MATIC',
    category: 'crypto',
    market: 'Global Crypto',
    currency: '₹',
    startingPrice: 80,
    currentPrice: 80,
    volatility: 0.08,
    riskLevel: 'Very High',
    dividendYield: 0,
    trendBias: 0.0012,
    minInvestment: 200,
    icon: '💜',
    description: 'An Indian-origin scaling network sidechain that improves standard transaction fees and speed of processing databases.',
    priceHistory: Array(30).fill(80)
  },

  // Commodities Category
  {
    id: 'com_gold',
    name: 'Physical Gold',
    symbol: 'GOLD24K',
    category: 'commodities',
    market: 'Bullion Spot Market',
    currency: '₹',
    startingPrice: 7000,
    currentPrice: 7000,
    volatility: 0.008,
    riskLevel: 'Low',
    dividendYield: 0,
    trendBias: 0.0005,
    minInvestment: 1000,
    icon: '⚜️',
    description: 'Gold spot per gram. Traditional safety hedge trusted by generations, protecting cash value from fiat inflation.',
    priceHistory: Array(30).fill(7000)
  },
  {
    id: 'com_silver',
    name: 'Physical Silver',
    symbol: 'SILVER',
    category: 'commodities',
    market: 'Bullion Spot Market',
    currency: '₹',
    startingPrice: 90,
    currentPrice: 90,
    volatility: 0.015,
    riskLevel: 'Medium',
    dividendYield: 0,
    trendBias: 0.0006,
    minInvestment: 500,
    icon: '🛡️',
    description: 'Silver spot per gram. Important both for jewelry and high electrical circuit industrial consumption demand.',
    priceHistory: Array(30).fill(90)
  },
  {
    id: 'com_crude',
    name: 'Crude Oil Brent',
    symbol: 'CRUDEOIL',
    category: 'commodities',
    market: 'MCX Commodities',
    currency: '₹',
    startingPrice: 7000,
    currentPrice: 7000,
    volatility: 0.02,
    riskLevel: 'High',
    dividendYield: 0,
    trendBias: 0.0004,
    minInvestment: 2000,
    icon: '🛢️',
    description: 'Black liquid crude. Strongly reactive to geopolitics, refinery capacity, and shipping delays.',
    priceHistory: Array(30).fill(7000)
  },
  {
    id: 'com_gas',
    name: 'Natural Gas Henry Hub',
    symbol: 'NATGAS',
    category: 'commodities',
    market: 'MCX Commodities',
    currency: '₹',
    startingPrice: 200,
    currentPrice: 200,
    volatility: 0.035,
    riskLevel: 'High',
    dividendYield: 0,
    trendBias: 0.0005,
    minInvestment: 1000,
    icon: '💨',
    description: 'Clean combustible fuel used in heating grids and urea fertilizer manufacturing plants.',
    priceHistory: Array(30).fill(200)
  }
];

export interface MarketEvent {
  id: string;
  title: string;
  description: string;
  categoryImpact: Record<string, number>; // maps category to impact multiplier, e.g. 'crypto': -0.3
  durationDays: number;
  severity: 'minor' | 'medium' | 'major';
}

export const MARKET_EVENTS: MarketEvent[] = [
  // Good Events
  {
    id: 'bull_rally',
    title: '🐂 Bull Market Rally!',
    description: 'Heavy foreign institutional buyers are dumping cash into equities and crypto, triggering an overall upward stampede.',
    categoryImpact: { indian_market: 0.08, global_indices: 0.06, crypto: 0.15, safe_investments: 0.01 },
    durationDays: 8,
    severity: 'major'
  },
  {
    id: 'budget_boost',
    title: '📄 Government Budget Boost',
    description: 'Local tax reductions and infrastructure subsidies trigger immediate investment confidence in domestic blue-chip companies.',
    categoryImpact: { indian_market: 0.05, commodities: 0.02, safe_investments: 0.015 },
    durationDays: 5,
    severity: 'medium'
  },
  {
    id: 'rbi_cut',
    title: '💸 RBI Interest Rate Cut',
    description: 'Reserve Bank lowers lending rates, freeing cheap capital for enterprises to hire and expand. Stocks go up!',
    categoryImpact: { indian_market: 0.04, commodities: 0.01 },
    durationDays: 6,
    severity: 'medium'
  },
  {
    id: 'halving_hype',
    title: '🚀 Crypto Halving Hype',
    description: 'Bitcoin supply issuance cuts in half, generating an absolute feeding frenzy among global digital asset buyers.',
    categoryImpact: { crypto: 0.25 },
    durationDays: 10,
    severity: 'major'
  },
  {
    id: 'gold_demand',
    title: '💍 Festival Gold Surge',
    description: 'Dhanteras and wedding season spark massive demand. Households crowd physical shops to lock down gold.',
    categoryImpact: { commodities: 0.06, safe_investments: 0.04 },
    durationDays: 4,
    severity: 'minor'
  },

  // Bad Events
  {
    id: 'market_crash',
    title: '🐻 Bear Market Crash!',
    description: 'Global banking alarms and massive retail margin liquidations trigger panic selling across all speculative sectors.',
    categoryImpact: { indian_market: -0.12, global_indices: -0.1, crypto: -0.25, safe_investments: -0.01 },
    durationDays: 7,
    severity: 'major'
  },
  {
    id: 'recession_fear',
    title: '⚠️ Recession Warnings',
    description: 'Industrial assembly outputs shrink as economic fear rises. Safe bonds hold steady while equities drop.',
    categoryImpact: { indian_market: -0.05, global_indices: -0.06, crypto: -0.12, commodities: -0.02, safe_investments: 0.01 },
    durationDays: 8,
    severity: 'medium'
  },
  {
    id: 'crypto_ban_rumor',
    title: '❌ Crypto Ban Rumors',
    description: 'Government committees debate closing local banking transfer channels for crypto platforms. Mass selling ensues.',
    categoryImpact: { crypto: -0.3 },
    durationDays: 5,
    severity: 'major'
  },
  {
    id: 'war_tension',
    title: '💥 Global Border Conflict',
    description: 'Geopolitical skirmishes block sea shipping routes. Safe-haven commodity assets rise sharply while stock indices panic.',
    categoryImpact: { indian_market: -0.05, global_indices: -0.06, commodities: 0.08, safe_investments: 0.03, crypto: -0.1 },
    durationDays: 6,
    severity: 'major'
  },
  {
    id: 'oil_shock',
    title: '🛢️ Brent Oil Price Shock',
    description: 'OPEC+ restricts supply pipelines, pushing crude values up. High fuel imports cause standard equity values to squeeze.',
    categoryImpact: { commodities: 0.12, indian_market: -0.04, global_indices: -0.03 },
    durationDays: 5,
    severity: 'medium'
  }
];
