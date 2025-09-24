import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Users, PieChart, Shield } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';

const HomePage = () => {
  const features = [
    {
      icon: TrendingUp,
      title: "AI-Powered Trend Spotting",
      description: "Discover emerging NFT trends before they go mainstream using advanced AI analysis.",
    },
    {
      icon: Users,
      title: "Expert Curated Collections",
      description: "Access hand-picked NFT collections from industry insiders and renowned collectors.",
    },
    {
      icon: PieChart,
      title: "Unified Portfolio Dashboard",
      description: "Track all your NFTs across multiple wallets and marketplaces in one place.",
    },
    {
      icon: Shield,
      title: "NFT Utility Connector",
      description: "Understand the real value and exclusive benefits locked within your NFTs.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 via-transparent to-primary/10"></div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="gradient-text">Uncover Hidden</span>
              <br />
              <span className="text-dark-text-primary">NFT Gems</span>
            </h1>
            <p className="text-xl sm:text-2xl text-dark-text-secondary mb-8 max-w-3xl mx-auto">
              Discover trending NFTs, curated collections, and understand their true value with AI-powered insights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/discover">
                <Button size="lg" className="w-full sm:w-auto">
                  Start Exploring
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/collections">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  View Collections
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-dark-surface/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-dark-text-primary">
              Everything You Need to Navigate NFTs
            </h2>
            <p className="text-xl text-dark-text-secondary max-w-2xl mx-auto">
              Comprehensive tools and insights to make informed NFT investment decisions.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="p-6 text-center">
                  <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-dark-text-primary">
                    {feature.title}
                  </h3>
                  <p className="text-dark-text-secondary">
                    {feature.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Card className="p-8 sm:p-12 glass-effect">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-dark-text-primary">
              Ready to Discover Your Next NFT Gem?
            </h2>
            <p className="text-xl text-dark-text-secondary mb-8">
              Join thousands of collectors who trust NFT Discoverr for their investment decisions.
            </p>
            <Link to="/discover">
              <Button size="lg">
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default HomePage;