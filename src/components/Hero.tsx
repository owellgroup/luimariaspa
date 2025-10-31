import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Sparkles, Award, Gift } from "lucide-react";
import landingImage from "@/assets/landingpage.png";
import medicalAidBanner from "@/assets/medical-aid-banner.jpg";
import trainingImage from "@/assets/training-program.jpg";
import facialImage from "@/assets/facial-treatment.jpg";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const banners = [
    {
      image: medicalAidBanner,
      title: "Medical Aid Discount",
      description: "NMH and Psemas medical aid holders receive 20% off from all treatments",
      note: "Please present proof of medical aid",
      icon: Gift,
    },
    {
      image: facialImage,
      title: "Wednesday Special",
      description: "Enjoy 20% off on all treatments every Wednesday",
      note: "Vouchers are available",
      icon: Sparkles,
    },
    {
      image: trainingImage,
      title: "Training Programs",
      description: "88 students trained in 2024 • 25 opened their own spas • 19 currently employed",
      note: "Create job opportunities for youth",
      icon: Award,
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % banners.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);

  return (
    <section className="relative min-h-screen pt-28 md:pt-32">
      {/* Main Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(211, 162, 173, 0.3), rgba(211, 162, 173, 0.4)), url(${landingImage})`,
        }}
      />
      
      {/* Overlay Content */}
      <div className="relative z-10 container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-4xl mx-auto text-center mb-12 animate-fade-in-up">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            Heavenly Touch Spa
          </h1>
          <p className="text-xl md:text-2xl text-white mb-4 drop-shadow-md italic">
            "Give Your Body The Touch It Deserves"
          </p>
          <p className="text-lg md:text-xl text-white/90 drop-shadow-md">
            Experience relaxation and rejuvenation in Walvis Bay's premier wellness spa
          </p>
        </div>

        {/* Promotional Banners Slider */}
        <div className="max-w-5xl mx-auto">
          <div className="relative bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden">
            <div className="relative h-72 md:h-80">
              {banners.map((banner, index) => {
                const Icon = banner.icon;
                return (
                  <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-700 ${
                      index === currentSlide
                        ? "opacity-100 translate-x-0"
                        : index < currentSlide
                        ? "opacity-0 -translate-x-full"
                        : "opacity-0 translate-x-full"
                    }`}
                  >
                    <div className="grid md:grid-cols-2 gap-6 h-full p-6 md:p-8">
                      <div className="flex flex-col justify-center space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                            <Icon className="w-6 h-6 text-primary" />
                          </div>
                          <h3 className="text-2xl md:text-3xl font-bold text-secondary">{banner.title}</h3>
                        </div>
                        <p className="text-lg text-foreground leading-relaxed">{banner.description}</p>
                        {banner.note && (
                          <p className="text-sm text-muted-foreground italic bg-accent/30 p-3 rounded-lg">
                            * {banner.note}
                          </p>
                        )}
                      </div>
                      <div className="hidden md:block">
                        <img
                          src={banner.image}
                          alt={banner.title}
                          className="w-full h-full object-cover rounded-xl"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Slider Controls */}
            <button
              onClick={prevSlide}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5 text-secondary" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5 text-secondary" />
            </button>

            {/* Dots Indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {banners.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentSlide ? "bg-primary w-8" : "bg-gray-300"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;