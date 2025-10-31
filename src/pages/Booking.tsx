import { useState } from "react";
import { Send } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import emailjs from "emailjs-com";

const Booking = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Using EmailJS to send emails from frontend
      // You'll need to sign up at emailjs.com and get your credentials
      await emailjs.send(
        "YOUR_SERVICE_ID", // Replace with your EmailJS service ID
        "YOUR_TEMPLATE_ID", // Replace with your EmailJS template ID
        {
          to_email: "inoluiseianna@gmail.com",
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          service: formData.service,
          preferred_date: formData.date,
          preferred_time: formData.time,
          message: formData.message,
        },
        "YOUR_PUBLIC_KEY" // Replace with your EmailJS public key
      );

      toast.success("Booking request sent successfully! We'll contact you soon.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        service: "",
        date: "",
        time: "",
        message: "",
      });
    } catch (error) {
      console.error("Error sending email:", error);
      toast.error("Failed to send booking request. Please call us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-accent/20">
      <Header />
      
      <main className="pt-32 pb-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12 animate-fade-in-up">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-4">Book Your Treatment</h1>
            <p className="text-lg text-muted-foreground">
              Fill out the form below and we'll get back to you to confirm your appointment
            </p>
          </div>

          <Card className="shadow-2xl animate-fade-in">
            <CardHeader className="bg-accent/30">
              <CardTitle className="text-2xl">Appointment Request</CardTitle>
              <CardDescription>
                Please provide your details and preferred date/time. We'll confirm your booking shortly.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="mt-2"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="e.g., 0857523688"
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label htmlFor="service">Preferred Service *</Label>
                  <Input
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    placeholder="e.g., Deep Cleansing Facial, Hot Stones Massage"
                    className="mt-2"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="date">Preferred Date *</Label>
                    <Input
                      id="date"
                      name="date"
                      type="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="time">Preferred Time *</Label>
                    <Input
                      id="time"
                      name="time"
                      type="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="mt-2"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="message">Additional Notes</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Any special requests or questions?"
                    rows={4}
                    className="mt-2"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary/90 text-white text-lg py-6"
                >
                  {loading ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" />
                      Submit Booking Request
                    </>
                  )}
                </Button>
              </form>

              <div className="mt-8 p-4 bg-accent/30 rounded-lg">
                <p className="text-sm text-muted-foreground text-center">
                  <strong>Note:</strong> This is a booking request. We'll contact you to confirm your appointment.
                  For immediate assistance, please call us at{" "}
                  <a href="tel:0857523688" className="text-primary font-semibold hover:underline">
                    0857523688
                  </a>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Contact Cards */}
          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-2">Walvis Bay</h3>
                <p className="text-muted-foreground mb-3">Home Call Service</p>
                <p className="text-2xl font-bold text-primary">N$200.00</p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <h3 className="font-bold text-lg mb-2">Swakopmund</h3>
                <p className="text-muted-foreground mb-3">Home Call Service</p>
                <p className="text-2xl font-bold text-primary">N$300.00</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Booking;