import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { Sparkles, Heart, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const Index = () => {
  const features = [
    {
      icon: Sparkles,
      title: "Premium Treatments",
      description: "Experience luxury spa services with our expert therapists",
    },
    {
      icon: Heart,
      title: "Holistic Wellness",
      description: "Rejuvenate your body, mind, and soul in our serene environment",
    },
    {
      icon: Users,
      title: "Training Programs",
      description: "Empowering youth through professional spa training courses",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/20">
      <Header />
      <Hero />
      
      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="text-center hover:shadow-xl transition-all animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-bold text-secondary mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">
            Ready to Experience the Heavenly Touch?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Book your appointment today and give your body the care it deserves
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="/booking"
              className="bg-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all"
            >
              Book Now
            </a>
            <a
              href="/services"
              className="bg-secondary text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-xl transition-all"
            >
              View Services
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
