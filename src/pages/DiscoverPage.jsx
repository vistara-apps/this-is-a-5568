import React, { useState } from 'react';
import { TrendingUp, ExternalLink, Calendar, DollarSign, BarChart3 } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import SearchBar from '../components/SearchBar';
import UtilityTag from '../components/UtilityTag';
import { trendingNFTs } from '../data/mockData';

const DiscoverPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBlockchain, setSelectedBlockchain] = useState('All');
  const [timeFilter, setTimeFilter] = useState('24h');

  const blockchains = ['All', 'Ethereum', 'Polygon', 'Solana'];
  const timeFilters = ['1h', '24h', '7d', '30d'];

  const filteredNFTs = trendingNFTs.filter(nft =>
    nft.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (selectedBlockchain === 'All' || nft.blockchain === selectedBlockchain)
  );

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-dark-text-primary">
            <TrendingUp className="inline-block w-8 h-8 mr-3 text-accent" />
            Discover Trending NFTs
          </h1>
          <p className="text-xl text-dark-text-secondary">
            AI-powered insights to find the next big NFT collections
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <SearchBar
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search NFT collections..."
          />
          
          <div className="flex flex-wrap gap-4">
            {/* Blockchain Filter */}
            <div>
              <label className="block text-sm font-medium text-dark-text-secondary mb-2">
                Blockchain
              </label>
              <select
                value={selectedBlockchain}
                onChange={(e) => setSelectedBlockchain(e.target.value)}
                className="px-3 py-2 border border-white/20 rounded-lg bg-dark-surface text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
              >
                {blockchains.map(blockchain => (
                  <option key={blockchain} value={blockchain}>
                    {blockchain}
                  </option>
                ))}
              </select>
            </div>

            {/* Time Filter */}
            <div>
              <label className="block text-sm font-medium text-dark-text-secondary mb-2">
                Time Period
              </label>
              <select
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="px-3 py-2 border border-white/20 rounded-lg bg-dark-surface text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-accent"
              >
                {timeFilters.map(filter => (
                  <option key={filter} value={filter}>
                    {filter}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Trending NFTs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNFTs.map((nft) => (
            <Card key={nft.id} variant="project" className="overflow-hidden">
              <div className="aspect-square bg-gradient-to-br from-accent/20 to-primary/20 relative overflow-hidden">
                <img
                  src={nft.imageUrl}
                  alt={nft.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <div className="bg-dark-bg/80 backdrop-blur-sm rounded-full px-3 py-1">
                    <span className="text-sm font-medium text-accent">
                      Score: {nft.trendingScore}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold text-dark-text-primary">
                    {nft.name}
                  </h3>
                  <span className="text-xs px-2 py-1 bg-accent/20 text-accent rounded-full">
                    {nft.blockchain}
                  </span>
                </div>
                
                <p className="text-dark-text-secondary mb-4 line-clamp-2">
                  {nft.description}
                </p>
                
                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="flex items-center text-sm text-dark-text-secondary mb-1">
                      <DollarSign className="w-4 h-4 mr-1" />
                      Floor Price
                    </div>
                    <div className="font-semibold text-dark-text-primary">
                      {nft.floorPrice}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center text-sm text-dark-text-secondary mb-1">
                      <BarChart3 className="w-4 h-4 mr-1" />
                      24h Volume
                    </div>
                    <div className="font-semibold text-dark-text-primary">
                      {nft.volume24h}
                    </div>
                  </div>
                </div>
                
                {/* Growth Indicator */}
                <div className="mb-4">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-sm font-medium ${
                    nft.growth.startsWith('+') 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-red-500/20 text-red-400'
                  }`}>
                    <TrendingUp className="w-3 h-3 mr-1" />
                    {nft.growth}
                  </span>
                </div>
                
                {/* Utilities */}
                <div className="mb-4">
                  <div className="text-sm text-dark-text-secondary mb-2">Utilities:</div>
                  <div className="flex flex-wrap gap-1">
                    {nft.utilities.map((utility, index) => (
                      <UtilityTag
                        key={index}
                        variant={utility.verified ? 'verified' : 'unverified'}
                      >
                        {utility.type}
                      </UtilityTag>
                    ))}
                  </div>
                </div>
                
                {/* Actions */}
                <div className="flex gap-2">
                  <Button variant="secondary" size="sm" className="flex-1">
                    View Details
                  </Button>
                  <Button variant="icon" size="sm">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredNFTs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-dark-text-secondary text-lg">
              No NFT collections found matching your criteria.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiscoverPage;