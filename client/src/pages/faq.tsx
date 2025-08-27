import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card } from "@/components/ui/card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";

export default function FAQ() {
  const faqs = [
    {
      question: "Are my WiFi credentials stored on your servers?",
      answer: "No, absolutely not. All QR code generation happens directly in your browser. Your WiFi credentials never leave your device, ensuring complete privacy and security."
    },
    {
      question: "What devices can scan these QR codes?",
      answer: "Any modern smartphone with a camera can scan WiFi QR codes. iPhones (iOS 11+) and Android phones (Android 10+) have built-in QR code scanning in their camera apps."
    },
    {
      question: "Can I use my company logo in the QR code?",
      answer: "Yes! You can upload your company logo and it will be embedded in the center of the QR code. We recommend using a square logo with a transparent background for best results."
    },
    {
      question: "What's the maximum file size for logos?",
      answer: "Logo files can be up to 5MB in size. We support PNG, JPG, and SVG formats. PNG is recommended for logos with transparency."
    },
    {
      question: "Will large logos affect QR code scanning?",
      answer: "QR codes have built-in error correction that allows for logos. We recommend keeping logo size between 10-20% of the QR code size. You can adjust the error correction level for larger logos."
    },
    {
      question: "Can I customize the colors of my QR code?",
      answer: "Yes, you can customize both the foreground (pattern) and background colors. Make sure to maintain good contrast for reliable scanning."
    },
    {
      question: "What export formats are available?",
      answer: "You can export QR codes in PNG, JPG, and SVG formats. PNG is best for digital use, JPG for smaller file sizes, and SVG for print materials that need to scale."
    },
    {
      question: "Do QR codes work with hidden networks?",
      answer: "Yes, you can check the 'Hidden Network' option when creating your QR code. This will allow devices to connect to networks that don't broadcast their SSID."
    },
    {
      question: "How do I test if my QR code works?",
      answer: "Simply scan the QR code with your phone's camera app. It should prompt you to join the WiFi network. Test with multiple devices to ensure compatibility."
    },
    {
      question: "Is there a limit to how many QR codes I can create?",
      answer: "No, there's no limit. You can create as many WiFi QR codes as you need, and they're all generated locally in your browser."
    },
    {
      question: "Can I edit a QR code after creating it?",
      answer: "Each QR code is generated fresh based on your current settings. To make changes, simply update the WiFi details or customization options and a new QR code will be generated automatically."
    },
    {
      question: "What security types are supported?",
      answer: "We support WPA/WPA2 (recommended for modern networks), WEP (legacy networks), and open networks (no password). WPA/WPA2 is the most secure option."
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground circuit-pattern">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Frequently Asked Questions
          </h1>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="p-6">
                <Collapsible>
                  <CollapsibleTrigger className="flex items-center justify-between w-full text-left">
                    <h3 className="text-lg font-semibold">{faq.question}</h3>
                    <ChevronDown className="h-5 w-5 text-muted-foreground" />
                  </CollapsibleTrigger>
                  <CollapsibleContent className="mt-4">
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            ))}
          </div>
          
          <Card className="p-6 mt-8">
            <h2 className="text-2xl font-semibold mb-4">Still have questions?</h2>
            <p className="text-muted-foreground mb-4">
              Can't find the answer you're looking for? We're here to help.
            </p>
            <a 
              href="#contact" 
              className="inline-flex items-center text-primary hover:text-primary/80 font-medium"
            >
              Contact our support team →
            </a>
          </Card>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}