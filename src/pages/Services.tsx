import { Sparkles, Clock, Tag } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Services = () => {
  const services = [
    {
      category: "Facials",
      note: "All facials come with a lip scrub",
      treatments: [
        { name: "Deep Cleansing", duration: "45min", price: "N$300.00" },
        { name: "Soothing & Hydrating", duration: "60min", price: "N$450.00" },
        { name: "Light Therapy Signature", duration: "90min", price: "N$450.00" },
        { name: "Skin Tag Removal", duration: "-", price: "N$450.00" },
      ],
    },
    {
      category: "Waxing",
      treatments: [
        { name: "Eyebrows", duration: "10min", price: "N$70.00" },
        { name: "Lip Wax", duration: "5min", price: "N$50.00" },
        { name: "Chin Wax", duration: "10min", price: "N$70.00" },
        { name: "Hollywood Wax", duration: "15min", price: "N$280.00" },
        { name: "Bikini Wax", duration: "10min", price: "N$180.00" },
        { name: "Underarm Wax", duration: "5min", price: "N$120.00" },
        { name: "Full Leg Wax", duration: "45min", price: "N$280.00" },
        { name: "Half Leg Wax", duration: "30min", price: "N$200.00" },
      ],
    },
    {
      category: "Massages",
      treatments: [
        { name: "Aroma", duration: "60min", price: "N$450.00" },
        { name: "Hot Stones", duration: "60min", price: "N$550.00" },
        { name: "Hot Stones", duration: "90min", price: "N$750.00" },
        { name: "Sport / Deep Tissue", duration: "70min", price: "N$500.00" },
        { name: "Milk Bath", duration: "45min", price: "N$200.00" },
        { name: "Beach Massage (Couple)", duration: "70min", price: "N$1700.00" },
      ],
    },
    {
      category: "Back & Neck Massages",
      treatments: [
        { name: "Aroma", duration: "30min", price: "N$250.00" },
        { name: "Hot Stones", duration: "30min", price: "N$300.00" },
        { name: "Sport / Deep Tissue", duration: "45min", price: "N$350.00" },
        { name: "Cupping", duration: "30min", price: "N$300.00" },
      ],
    },
    {
      category: "Feet & Hand Pampers",
      treatments: [
        { name: "Feet Exfoliation", duration: "45min", price: "N$200.00" },
        { name: "Parrafin Exfoliation", duration: "60min", price: "N$300.00" },
        { name: "Hand Scrubbing", duration: "60min", price: "N$150.00" },
        { name: "Nail Care", duration: "-", price: "-" },
        { name: "Parrafin Hand Exfoliation", duration: "60min", price: "N$190.00" },
      ],
    },
    {
      category: "Home Calls",
      treatments: [
        { name: "Walvis Bay", duration: "-", price: "N$200.00" },
        { name: "Swakopmund", duration: "-", price: "N$300.00" },
      ],
    },
  ];

  const packages = [
    {
      name: "Bestie",
      description: "Back & Neck + Feet Exfoliation",
      duration: "70min",
      price: "N$450.00",
    },
    {
      name: "Ocean",
      description: "Milk + Fullbody Aroma + Deep Cleansing Facial + Feet Exfoliation",
      duration: "80min",
      price: "N$800.00",
    },
    {
      name: "Forest",
      description: "Fullbody Scrub + Fullbody Massage + Light Therapy Signature Facial + Feet Exfoliation",
      duration: "200min",
      price: "N$900.00",
    },
    {
      name: "Pamper Me",
      description: "Waxing Combo Fullbody + Facial",
      duration: "90min",
      price: "N$700.00",
    },
  ];

  const additionalServices = [
    "Skin Tag Removal",
    "SPA Construction",
    "Equipment Supply",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/20">
      <Header />
      
      <main className="pt-32 pb-16">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12 animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-4">Our Services</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our range of luxurious spa treatments designed to rejuvenate your body and soul
            </p>
          </div>

          {/* Special Offers Banner */}
          <div className="bg-primary text-white rounded-2xl p-6 mb-12 text-center shadow-lg animate-fade-in">
            <Sparkles className="w-8 h-8 mx-auto mb-3" />
            <h2 className="text-2xl font-bold mb-2">Special Offers</h2>
            <p className="text-lg">20% Off Every Wednesday</p>
            <p className="text-sm mt-2 opacity-90">Vouchers Are Available</p>
          </div>

          {/* Medical Aid Notice */}
          <Card className="mb-12 border-2 border-primary/30 shadow-lg animate-fade-in">
            <CardContent className="p-6 text-center">
              <Tag className="w-6 h-6 text-primary mx-auto mb-3" />
              <p className="text-lg font-semibold text-secondary mb-2">
                Medical Aid Discount Available
              </p>
              <p className="text-muted-foreground">
                NMH and Psemas medical aid holders receive <span className="font-bold text-primary">20% off</span> from all treatments
              </p>
              <p className="text-sm text-muted-foreground mt-2 italic">
                * Please present proof of medical aid
              </p>
            </CardContent>
          </Card>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-xl transition-shadow animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardHeader className="bg-accent/30">
                  <CardTitle className="text-2xl text-secondary">{service.category}</CardTitle>
                  {service.note && (
                    <CardDescription className="text-sm italic">{service.note}</CardDescription>
                  )}
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-3">
                    {service.treatments.map((treatment, idx) => (
                      <div key={idx} className="flex justify-between items-center py-2 border-b border-border/50 last:border-0">
                        <div className="flex-1">
                          <p className="font-medium text-foreground">{treatment.name}</p>
                          {treatment.duration !== "-" && (
                            <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                              <Clock className="w-3 h-3" />
                              {treatment.duration}
                            </p>
                          )}
                        </div>
                        {treatment.price !== "-" && (
                          <Badge variant="secondary" className="text-base font-semibold">
                            {treatment.price}
                          </Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Packages Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-secondary mb-8 text-center">Spa Packages</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {packages.map((pkg, index) => (
                <Card key={index} className="bg-gradient-to-br from-primary/5 to-accent/30 border-primary/20 hover:shadow-xl transition-all animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardHeader>
                    <CardTitle className="text-2xl text-primary">{pkg.name}</CardTitle>
                    <CardDescription className="text-base">{pkg.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>{pkg.duration}</span>
                      </div>
                      <Badge className="text-lg px-4 py-2 bg-primary">{pkg.price}</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Additional Services */}
          <Card className="bg-secondary text-white animate-fade-in">
            <CardHeader>
              <CardTitle className="text-2xl">We Also Offer</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3">
                {additionalServices.map((service, index) => (
                  <Badge key={index} variant="secondary" className="text-base px-4 py-2 bg-white text-secondary">
                    {service}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Services;