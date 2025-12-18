import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Shield, Heart, Award } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { ProductCard } from '@/components/products/ProductCard';
import { Button } from '@/components/ui/button';
import { getFeaturedProducts } from '@/data/products';

const categories = [
  {
    name: 'Capsules',
    slug: 'food-pantry',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&h=400&fit=crop',
  },
  {
    name: 'Thailam (Oils)',
    slug: 'skincare',
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&h=400&fit=crop',
  },
  {
    name: 'Tablets & Powders',
    slug: 'wellness',
    image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=600&h=400&fit=crop',
  },
];

const values = [
  {
    icon: Leaf,
    title: 'Natural Healing',
    description: 'Authentic Siddha formulations using pure, high-quality herbal ingredients.',
  },
  {
    icon: Shield,
    title: 'Quality Assured',
    description: 'Hygienic manufacturing with consistent formulation standards.',
  },
  {
    icon: Heart,
    title: 'Traditional Wisdom',
    description: 'Time-tested Siddha principles refined for modern wellness needs.',
  },
  {
    icon: Award,
    title: 'Ethical Practices',
    description: 'Transparent, customer-centric approach with a focus on trust.',
  },
];

export default function Index() {
  const featuredProducts = getFeaturedProducts();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center">
        <div className="absolute inset-0">
          <img 
            src="/Gemini_Generated_Image_8yr1hv8yr1hv8yr1.png" 
            alt="Crescent Siddha Pharma Banner" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-foreground/50" />
        </div>
              
        <div className="relative luxury-container">
          <div className="max-w-2xl space-y-6 animate-fade-in">
            <span className="inline-block text-xs uppercase tracking-[0.3em] text-primary-foreground/80">
              Siddha • Herbal • Natural
            </span>
            <h1 className="luxury-heading text-primary-foreground">
              Ancient Wisdom,
              <br />
              Modern Wellness
            </h1>
            <p className="text-lg text-primary-foreground/90 max-w-md">
              Discover authentic Siddha and herbal formulations rooted in traditional knowledge,
              refined through modern practices for holistic health.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link to="/shop">
                <Button className="luxury-button">
                  Explore Products
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" className="px-8 py-3 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                  About Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      {/* Featured Products */}
      <section className="py-20 bg-secondary/20">
        <div className="luxury-container">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
            <div>
              <h2 className="luxury-subheading mb-2">Featured Products</h2>
              <p className="text-muted-foreground">Our most trusted herbal formulations</p>
            </div>
            <Link to="/shop" className="mt-4 md:mt-0">
              <Button variant="link" className="text-primary p-0">
                View All Products <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            </Link>
          </div>
      
          {featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  images={product.images}
                  category={product.category}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <p>Featured products coming soon. Check out our shop!</p>
              <Link to="/shop" className="inline-block mt-4">
                <Button>Browse All Products</Button>
              </Link>
            </div>
          )}
        </div>
      </section>
      
      {/* Values Section */}
      <section className="py-20 bg-background">
        <div className="luxury-container">
          <div className="text-center mb-16">
            <h2 className="luxury-subheading mb-4">Why Choose Crescent Siddha Pharma</h2>
            <p className="text-muted-foreground max-w-md mx-auto">
              Authentic Siddha formulations with a commitment to quality and tradition
            </p>
          </div>
      
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {values.map((value) => (
              <div key={value.title} className="text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                  <value.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-serif text-xl">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="luxury-container text-center">
          <h2 className="font-serif text-3xl md:text-4xl text-primary-foreground mb-4">
            Begin Your Wellness Journey
          </h2>
          <p className="text-primary-foreground/80 max-w-md mx-auto mb-8">
            Subscribe to receive wellness tips, exclusive offers, and updates on our latest herbal formulations.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 bg-primary-foreground/10 border border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-1 focus:ring-primary-foreground/30"
            />
            <Button className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 px-8">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </Layout>
  );
}
