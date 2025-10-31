import { Award, Users, Building, Heart } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import trainingImage from "@/assets/training-program.jpg";
import spaImage from "@/assets/spa-massage.jpg";

const About = () => {
  const stats = [
    { icon: Users, number: "88", label: "Students Trained in 2024" },
    { icon: Building, number: "25", label: "New Spas Opened" },
    { icon: Award, number: "19", label: "Currently Employed" },
  ];

  const reasons = [
    "Highly trained and experienced therapists",
    "A peaceful and luxurious spa environment",
    "High-quality skincare and beauty products",
    "Customized treatments tailored to individual needs",
    "Commitment to excellent customer service",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/20">
      <Header />
      
      <main className="pt-32 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-4">About Us</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Creating wellness and job opportunities in Namibia
            </p>
          </div>

          {/* Main About Section */}
          <div className="grid md:grid-cols-2 gap-12 mb-16 items-center">
            <div className="animate-fade-in">
              <img
                src={spaImage}
                alt="Spa Treatment"
                className="rounded-2xl shadow-2xl w-full"
              />
            </div>
            <div className="space-y-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <h2 className="text-3xl font-bold text-secondary">
                Lui Heavenly Touch Spa
              </h2>
              <p className="text-lg text-foreground leading-relaxed">
                Lui Heavenly Touch Spa is a wellness and beauty spa dedicated to providing relaxation 
                and rejuvenation treatments. With a commitment to holistic well-being, we create a 
                serene environment where clients can escape the pressures of everyday life and 
                experience self-care services.
              </p>
              <p className="text-lg text-foreground leading-relaxed">
                Our spa blends expert techniques with high-quality products to ensure every client 
                leaves feeling refreshed, revitalized, and beautiful.
              </p>
            </div>
          </div>

          {/* Why Choose Us */}
          <Card className="mb-16 animate-fade-in">
            <CardContent className="p-8">
              <div className="flex items-center gap-3 mb-6">
                <Heart className="w-8 h-8 text-primary" />
                <h2 className="text-3xl font-bold text-secondary">Why Choose Us?</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {reasons.map((reason, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-accent/20 rounded-lg">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                    <p className="text-foreground">{reason}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Training Program */}
          <div className="bg-primary/5 rounded-3xl p-8 md:p-12 mb-16 animate-fade-in">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-secondary">
                  We Offer Training Programs
                </h2>
                <p className="text-lg text-foreground leading-relaxed">
                  The main reason why we give this training is to try and create job opportunities 
                  for the youth, not only male but female as well, where some can try and open up 
                  their own businesses if not seek employment from existing spas in the country.
                </p>
                <p className="text-lg text-foreground leading-relaxed">
                  The beauty about our training program is that we just do not focus on one area. 
                  We focus on different parts of the country and sometimes offer free trainings to 
                  some of the youth that are unable to afford the fees.
                </p>
              </div>
              <div>
                <img
                  src={trainingImage}
                  alt="Training Program"
                  className="rounded-2xl shadow-2xl w-full"
                />
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-secondary mb-4">2024 Impact</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Making a difference in our community
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Card key={index} className="text-center hover:shadow-xl transition-shadow animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <p className="text-5xl font-bold text-secondary mb-2">{stat.number}</p>
                    <p className="text-muted-foreground">{stat.label}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Location */}
          <Card className="bg-secondary text-white animate-fade-in">
            <CardContent className="p-8 text-center">
              <h2 className="text-2xl font-bold mb-4">Visit Us</h2>
              <p className="text-lg mb-2">3553, Nangolo Mbumba Drive</p>
              <p className="text-lg">Walvis Bay, Namibia</p>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <a
                  href="tel:0857523688"
                  className="bg-white text-secondary px-6 py-3 rounded-full font-semibold hover:bg-primary hover:text-white transition-all"
                >
                  Call: 0857523688
                </a>
                <a
                  href="tel:0816969778"
                  className="bg-white text-secondary px-6 py-3 rounded-full font-semibold hover:bg-primary hover:text-white transition-all"
                >
                  Call: 081 696 9778
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;