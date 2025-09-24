import React from 'react';
import { PieChart, TrendingUp, TrendingDown, ExternalLink, Wallet } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import UtilityTag from '../components/UtilityTag';
import { portfolioNFTs, portfolioStats } from '../data/mockData';

const PortfolioPage = () => {
  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-dark-text-primary">
            <PieChart className="inline-block w-8 h-8 mr-3 text-accent" />
            Portfolio Dashboard
          </h1>
          <p className="text-xl text-dark-text-secondary">
            Track your NFT investments across all wallets and marketplaces
          </p>
        </div>

        {/* Portfolio Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-dark-text-secondary mb-1">Total Value</p>
                <p className="text-2xl font-bold text-dark-text-primary">
                  {portfolioStats.totalValue}
                </p>
                <p className="text-sm text-dark-text-secondary">
                  {portfolioStats.totalValueUSD}
                </p>
              </div>
              <Wallet className="w-8 h-8 text-accent" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-dark-text-secondary mb-1">Total Items</p>
                <p className="text-2xl font-bold text-dark-text-primary">
                  {portfolioStats.totalItems}
                </p>
              </div>
              <PieChart className="w-8 h-8 text-accent" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-dark-text-secondary mb-1">P&L</p>
                <p className={`text-2xl font-bold ${portfolioStats.isProfit ? 'text-green-400' : 'text-red-400'}`}>
                  {portfolioStats.profitLoss}
                </p>
                <p className={`text-sm ${portfolioStats.isProfit ? 'text-green-400' : 'text-red-400'}`}>
                  {portfolioStats.profitLossPercent}
                </p>
              </div>
              {portfolioStats.isProfit ? (
                <TrendingUp className="w-8 h-8 text-green-400" />
              ) : (
                <TrendingDown className="w-8 h-8 text-red-400" />
              )}
            </div>
          </Card>

          <Card className="p-6">
            <div className="text-center">
              <Button variant="secondary" className="w-full">
                Connect Wallet
              </Button>
              <p className="text-xs text-dark-text-secondary mt-2">
                Add more wallets to track
              </p>
            </div>
          </Card>
        </div>

        {/* NFT Portfolio */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6 text-dark-text-primary">Your NFTs</h2>
          
          {portfolioNFTs.length === 0 ? (
            <Card className="p-12 text-center">
              <div className="text-6xl mb-4">🖼️</div>
              <h3 className="text-xl font-semibold mb-2 text-dark-text-primary">
                No NFTs Found
              </h3>
              <p className="text-dark-text-secondary mb-6">
                Connect your wallet or add NFTs manually to start tracking your portfolio.
              </p>
              <Button>Connect Wallet</Button>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {portfolioNFTs.map((nft) => (
                <Card key={nft.id} variant="portfolioItem" className="overflow-hidden">
                  <div className="aspect-square bg-gradient-to-br from-accent/20 to-primary/20 relative overflow-hidden">
                    <img
                      src={nft.imageUrl}
                      alt={nft.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        nft.isProfit 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-red-500/20 text-red-400'
                      }`}>
                        {nft.profitLossPercent}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-lg font-semibold mb-1 text-dark-text-primary">
                      {nft.name}
                    </h3>
                    <p className="text-sm text-dark-text-secondary mb-4">
                      {nft.projectName}
                    </p>
                    
                    {/* Price Info */}
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-dark-text-secondary mb-1">Current Price</p>
                        <p className="font-semibold text-dark-text-primary">
                          {nft.currentPrice}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-dark-text-secondary mb-1">Purchase Price</p>
                        <p className="font-semibold text-dark-text-primary">
                          {nft.purchasePrice}
                        </p>
                      </div>
                    </div>
                    
                    {/* P&L */}
                    <div className="mb-4">
                      <p className="text-xs text-dark-text-secondary mb-1">Profit/Loss</p>
                      <div className="flex items-center">
                        {nft.isProfit ? (
                          <TrendingUp className="w-4 h-4 text-green-400 mr-1" />
                        ) : (
                          <TrendingDown className="w-4 h-4 text-red-400 mr-1" />
                        )}
                        <span className={`font-semibold ${
                          nft.isProfit ? 'text-green-400' : 'text-red-400'
                        }`}>
                          {nft.profitLoss}
                        </span>
                      </div>
                    </div>
                    
                    {/* Utilities */}
                    <div className="mb-4">
                      <p className="text-xs text-dark-text-secondary mb-2">Utilities:</p>
                      <div className="flex flex-wrap gap-1">
                        {nft.utilities.map((utility, index) => (
                          <UtilityTag key={index} variant="verified">
                            {utility}
                          </UtilityTag>
                        ))}
                      </div>
                    </div>
                    
                    {/* Marketplace Info */}
                    <div className="flex items-center justify-between text-xs text-dark-text-secondary mb-4">
                      <span>Purchased on {nft.marketplace}</span>
                      <span>{nft.purchaseDate}</span>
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
          )}
        </div>
      </div>
    </div>
  );
};

export default PortfolioPage;