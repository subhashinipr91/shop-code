import { Layout } from '@/components/layout/Layout';
import { Leaf, Heart, Globe, Shield, Award, Users } from 'lucide-react';

export default function About() {
  return (
    <Layout>
      {/* Hero */}
      <section className="relative py-24 bg-secondary/20">
        <div className="luxury-container text-center">
          <h1 className="luxury-heading mb-6">About Crescent Siddha Pharma</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A dedicated herbal healthcare company committed to delivering authentic Siddha 
            and natural wellness products rooted in traditional knowledge and refined through modern practices.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20">
        <div className="luxury-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=800&h=600&fit=crop"
                alt="Traditional herbal medicine"
                className="w-full h-[400px] object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="luxury-subheading">Our Approach</h2>
              <p className="text-muted-foreground leading-relaxed">
                Our goal is to make natural healing accessible, reliable, and effective for today's lifestyle. 
                We carefully source high-quality herbs and natural ingredients, ensuring every formulation 
                is prepared under hygienic and controlled conditions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Each product reflects our commitment to purity, safety, and consistency. At Crescent Siddha Pharma, we believe 
                true wellness comes from harmony between body, mind, and nature. Our approach focuses on 
                long-term health rather than temporary relief, guided by the principles of Siddha medicine.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="luxury-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="space-y-6">
              <h2 className="luxury-subheading">Our Mission</h2>
              <p className="text-primary-foreground/90 leading-relaxed text-lg">
                To provide safe, effective, and affordable Siddha and herbal medicines that support 
                holistic health while maintaining the highest standards of quality, ethics, and customer trust.
              </p>
            </div>
            <div className="space-y-6">
              <h2 className="luxury-subheading">Our Vision</h2>
              <p className="text-primary-foreground/90 leading-relaxed text-lg">
                To become a trusted herbal healthcare brand recognized for quality, authenticity, 
                and innovation, bringing the benefits of Siddha medicine to households across India 
                and global markets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-background">
        <div className="luxury-container">
          <h2 className="luxury-subheading text-center mb-16">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                <Leaf className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-serif text-lg">Natural Healing</h3>
              <p className="text-muted-foreground text-sm">
                Commitment to natural healing methods
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-serif text-lg">Traditional Science</h3>
              <p className="text-muted-foreground text-sm">
                Respect for traditional Siddha science
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-serif text-lg">Quality First</h3>
              <p className="text-muted-foreground text-sm">
                Quality and consistency in every product
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                <Award className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-serif text-lg">Ethical Practices</h3>
              <p className="text-muted-foreground text-sm">
                Transparent and ethical in all practices
              </p>
            </div>
            <div className="text-center space-y-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-serif text-lg">Customer Focus</h3>
              <p className="text-muted-foreground text-sm">
                Customer-centric approach always
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-20 bg-background">
        <div className="luxury-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="luxury-subheading">Quality Assurance</h2>
              <p className="text-muted-foreground leading-relaxed">
                Quality is at the heart of everything we do. From raw material selection to final 
                packaging, each step is closely monitored to ensure excellence.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-primary" />
                  Pure and natural ingredients
                </li>
                <li className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-primary" />
                  Hygienic manufacturing processes
                </li>
                <li className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-primary" />
                  Consistent formulation standards
                </li>
                <li className="flex items-center gap-3">
                  <Shield className="h-5 w-5 text-primary" />
                  Safe and reliable products
                </li>
              </ul>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1576602976047-174e57a47881?w=800&h=600&fit=crop"
                alt="Quality manufacturing"
                className="w-full h-[400px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="luxury-container">
          <h2 className="luxury-subheading text-center mb-16">Why Choose Crescent Siddha Pharma</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            <div className="text-center space-y-3">
              <Globe className="h-8 w-8 mx-auto" />
              <p className="text-primary-foreground/90">Authentic Siddha formulations</p>
            </div>
            <div className="text-center space-y-3">
              <Leaf className="h-8 w-8 mx-auto" />
              <p className="text-primary-foreground/90">High-quality herbal ingredients</p>
            </div>
            <div className="text-center space-y-3">
              <Heart className="h-8 w-8 mx-auto" />
              <p className="text-primary-foreground/90">Trusted wellness solutions</p>
            </div>
            <div className="text-center space-y-3">
              <Award className="h-8 w-8 mx-auto" />
              <p className="text-primary-foreground/90">Transparent & ethical practices</p>
            </div>
            <div className="text-center space-y-3">
              <Shield className="h-8 w-8 mx-auto" />
              <p className="text-primary-foreground/90">Focus on long-term health</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Commitment */}
      <section className="py-20">
        <div className="luxury-container">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="luxury-subheading">Customer Commitment</h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              At Crescent Siddha Pharma, customer satisfaction is our priority. We strive to build lasting relationships 
              by delivering reliable products, responsive support, and continuous improvement in 
              everything we offer.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}