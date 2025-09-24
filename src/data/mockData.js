export const trendingNFTs = [
  {
    id: 1,
    name: "Cosmic Voyagers",
    description: "Interstellar NFT collection exploring the cosmos",
    imageUrl: "https://images.unsplash.com/photo-1634973357973-f2ed2657db3c?w=400&h=400&fit=crop&crop=center",
    blockchain: "Ethereum",
    smartContractAddress: "0x1234...5678",
    twitterUrl: "https://twitter.com/cosmicvoyagers",
    discordUrl: "https://discord.gg/cosmicvoyagers",
    websiteUrl: "https://cosmicvoyagers.io",
    trendingScore: 95,
    floorPrice: "2.5 ETH",
    volume24h: "145 ETH",
    growth: "+25%",
    utilities: [
      { type: "Gaming", description: "In-game avatar access", verified: true },
      { type: "Community", description: "Exclusive Discord access", verified: true },
      { type: "Events", description: "VIP event tickets", verified: false },
    ]
  },
  {
    id: 2,
    name: "Digital Artifacts",
    description: "Historical digital art pieces from renowned artists",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop&crop=center",
    blockchain: "Polygon",
    smartContractAddress: "0x8765...4321",
    twitterUrl: "https://twitter.com/digitalartifacts",
    discordUrl: "https://discord.gg/digitalartifacts",
    websiteUrl: "https://digitalartifacts.com",
    trendingScore: 88,
    floorPrice: "0.8 ETH",
    volume24h: "67 ETH",
    growth: "+18%",
    utilities: [
      { type: "Art", description: "Physical print access", verified: true },
      { type: "Staking", description: "Token rewards", verified: true },
    ]
  },
  {
    id: 3,
    name: "Meta Builders",
    description: "Virtual world construction NFTs",
    imageUrl: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=400&fit=crop&crop=center",
    blockchain: "Solana",
    smartContractAddress: "meta...builders",
    twitterUrl: "https://twitter.com/metabuilders",
    discordUrl: "https://discord.gg/metabuilders",
    websiteUrl: "https://metabuilders.world",
    trendingScore: 82,
    floorPrice: "15 SOL",
    volume24h: "234 SOL",
    growth: "+32%",
    utilities: [
      { type: "Metaverse", description: "Land building rights", verified: true },
      { type: "Governance", description: "DAO voting power", verified: true },
      { type: "Airdrops", description: "Token distributions", verified: false },
    ]
  },
];

export const curatedCollections = [
  {
    id: 1,
    name: "Blue Chip Essentials",
    description: "Hand-picked NFTs from the most established projects",
    expertName: "Alex Chen",
    expertBio: "Former OpenSea executive with 5+ years in NFTs",
    projects: trendingNFTs.slice(0, 2),
    imageUrl: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=400&fit=crop&crop=center",
  },
  {
    id: 2,
    name: "Emerging Artists",
    description: "Rising stars in the digital art space",
    expertName: "Sarah Williams",
    expertBio: "Art curator and NFT collector since 2020",
    projects: [trendingNFTs[2]],
    imageUrl: "https://images.unsplash.com/photo-1618172193763-c511deb635ca?w=400&h=400&fit=crop&crop=center",
  },
];

export const portfolioNFTs = [
  {
    id: 1,
    name: "Cosmic Voyager #1234",
    projectName: "Cosmic Voyagers",
    imageUrl: "https://images.unsplash.com/photo-1634973357973-f2ed2657db3c?w=200&h=200&fit=crop&crop=center",
    currentPrice: "3.2 ETH",
    purchasePrice: "2.5 ETH",
    profitLoss: "+0.7 ETH",
    profitLossPercent: "+28%",
    isProfit: true,
    marketplace: "OpenSea",
    purchaseDate: "2024-01-15",
    utilities: ["Gaming", "Community"],
  },
  {
    id: 2,
    name: "Digital Artifact #567",
    projectName: "Digital Artifacts",
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&h=200&fit=crop&crop=center",
    currentPrice: "0.6 ETH",
    purchasePrice: "0.8 ETH",
    profitLoss: "-0.2 ETH",
    profitLossPercent: "-25%",
    isProfit: false,
    marketplace: "OpenSea",
    purchaseDate: "2024-02-20",
    utilities: ["Art", "Staking"],
  },
];

export const portfolioStats = {
  totalValue: "3.8 ETH",
  totalValueUSD: "$8,436",
  totalItems: 2,
  profitLoss: "+0.5 ETH",
  profitLossPercent: "+15.1%",
  isProfit: true,
};