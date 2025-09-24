import React, { useState } from 'react';
import { Users, Star, ExternalLink } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import { curatedCollections } from '../data/mockData';
import { usePaymentContext } from '../hooks/usePaymentContext';

const CollectionsPage = () => {
  const [paidCollections, setPaidCollections] = useState(new Set());
  const { createSession } = usePaymentContext();

  const handlePremiumAccess = async (collectionId) => {
    try {
      await createSession();
      setPaidCollections(prev => new Set([...prev, collectionId]));
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-dark-text-primary">
            <Users className="inline-block w-8 h-8 mr-3 text-accent" />
            Expert Curated Collections
          </h1>
          <p className="text-xl text-dark-text-secondary">
            Hand-picked NFT collections from industry experts and renowned collectors
          </p>
        </div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {curatedCollections.map((collection) => {
            const hasPaidAccess = paidCollections.has(collection.id);
            
            return (
              <Card key={collection.id} variant="collection" className="overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-accent/20 to-primary/20 relative overflow-hidden">
                  <img
                    src={collection.imageUrl}
                    alt={collection.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-dark-bg/80 backdrop-blur-sm rounded-full px-3 py-1 text-sm font-medium text-accent">
                      Curated Collection
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-dark-text-primary">
                    {collection.name}
                  </h3>
                  
                  <p className="text-dark-text-secondary mb-4">
                    {collection.description}
                  </p>
                  
                  {/* Expert Info */}
                  <div className="bg-dark-bg/50 rounded-lg p-4 mb-6">
                    <div className="flex items-center mb-2">
                      <Star className="w-5 h-5 text-accent mr-2" />
                      <span className="font-semibold text-dark-text-primary">
                        Curated by {collection.expertName}
                      </span>
                    </div>
                    <p className="text-sm text-dark-text-secondary">
                      {collection.expertBio}
                    </p>
                  </div>
                  
                  {/* Collection Preview */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold mb-3 text-dark-text-primary">
                      Featured Projects ({collection.projects.length})
                    </h4>
                    
                    {hasPaidAccess ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {collection.projects.map((project) => (
                          <div key={project.id} className="bg-dark-surface border border-white/10 rounded-lg p-4">
                            <div className="flex items-center space-x-3">
                              <img
                                src={project.imageUrl}
                                alt={project.name}
                                className="w-12 h-12 rounded-lg object-cover"
                              />
                              <div className="flex-1">
                                <h5 className="font-medium text-dark-text-primary">
                                  {project.name}
                                </h5>
                                <div className="text-sm text-accent">
                                  {project.floorPrice}
                                </div>
                              </div>
                            </div>
                            <div className="mt-3 text-sm text-dark-text-secondary">
                              Score: {project.trendingScore} • {project.growth}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="bg-dark-bg/30 rounded-lg p-8 text-center border border-white/10">
                        <div className="text-4xl mb-4">🔒</div>
                        <h5 className="text-lg font-semibold mb-2 text-dark-text-primary">
                          Premium Content
                        </h5>
                        <p className="text-dark-text-secondary mb-4">
                          Unlock expert insights and detailed project analysis
                        </p>
                        <Button 
                          onClick={() => handlePremiumAccess(collection.id)}
                          className="w-full sm:w-auto"
                        >
                          Unlock for $0.001
                        </Button>
                      </div>
                    )}
                  </div>
                  
                  {/* Actions */}
                  <div className="flex gap-2">
                    <Button variant="secondary" size="sm" className="flex-1">
                      View Full Collection
                    </Button>
                    <Button variant="icon" size="sm">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CollectionsPage;