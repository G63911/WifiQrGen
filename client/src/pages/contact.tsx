import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MessageCircle, Clock, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background text-foreground circuit-pattern">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold mb-6 text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Contact Us
          </h1>
          <p className="text-xl text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            Have questions about WiFi Generator? We're here to help you create the perfect QR codes for your needs.
          </p>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <Card className="p-8">
                <h2 className="text-2xl font-semibold mb-6">Send us a message</h2>
                
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name</Label>
                      <Input id="firstName" placeholder="John" className="mt-1" />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input id="lastName" placeholder="Doe" className="mt-1" />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="john@company.com" className="mt-1" />
                  </div>
                  
                  <div>
                    <Label htmlFor="company">Company (Optional)</Label>
                    <Input id="company" placeholder="Your Company Name" className="mt-1" />
                  </div>
                  
                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Input id="subject" placeholder="How can we help you?" className="mt-1" />
                  </div>
                  
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell us more about your question or how we can help..."
                      className="mt-1 min-h-[120px]"
                    />
                  </div>
                  
                  <Button className="w-full tech-button">
                    <Mail className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              </Card>
            </div>
            
            <div className="space-y-8">
              <Card className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                    <MessageCircle className="text-xl text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">General Support</h3>
                    <p className="text-muted-foreground mb-3">
                      Questions about using WiFi Generator, troubleshooting, or feature requests.
                    </p>
                    <a href="mailto:support@wifigenerator.com" className="text-primary hover:text-primary/80">
                      support@wifigenerator.com
                    </a>
                  </div>
                </div>
              </Card>
              
              <Card className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center">
                    <Mail className="text-xl text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Business Inquiries</h3>
                    <p className="text-muted-foreground mb-3">
                      Enterprise solutions, partnerships, or custom development requests.
                    </p>
                    <a href="mailto:business@wifigenerator.com" className="text-primary hover:text-primary/80">
                      business@wifigenerator.com
                    </a>
                  </div>
                </div>
              </Card>
              
              <Card className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center">
                    <Clock className="text-xl text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Response Time</h3>
                    <p className="text-muted-foreground">
                      We typically respond to all inquiries within 24 hours during business days.
                    </p>
                  </div>
                </div>
              </Card>
              
              <Card className="p-6">
                <h3 className="text-xl font-semibold mb-4">Frequently Asked</h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium">Is my WiFi data secure?</h4>
                    <p className="text-sm text-muted-foreground">Yes, all processing happens in your browser. No data is sent to our servers.</p>
                  </div>
                  <div>
                    <h4 className="font-medium">Can I use custom logos?</h4>
                    <p className="text-sm text-muted-foreground">Yes, you can upload and embed your company logo in QR codes.</p>
                  </div>
                  <div>
                    <h4 className="font-medium">What devices can scan the codes?</h4>
                    <p className="text-sm text-muted-foreground">Any modern smartphone with a camera can scan WiFi QR codes.</p>
                  </div>
                </div>
                <a href="/faq" className="inline-flex items-center text-primary hover:text-primary/80 font-medium mt-4">
                  View all FAQs →
                </a>
              </Card>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}