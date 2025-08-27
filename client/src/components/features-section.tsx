import { Shield, Palette, Download, Smartphone, Zap, Users } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Secure Generation",
    description: "Client-side processing ensures your WiFi credentials never leave your device. Complete privacy guaranteed.",
  },
  {
    icon: Palette,
    title: "Full Customization",
    description: "Custom colors, logo embedding, size options, and advanced settings for professional results.",
  },
  {
    icon: Download,
    title: "Multiple Formats",
    description: "Export in PNG, JPG, or SVG formats with various sizes for any use case or printing needs.",
  },
  {
    icon: Smartphone,
    title: "Mobile Optimized",
    description: "Responsive design works perfectly on any device. Generate QR codes on the go.",
  },
  {
    icon: Zap,
    title: "Instant Generation",
    description: "Real-time preview with instant QR code generation as you type. No waiting, no delays.",
  },
  {
    icon: Users,
    title: "Universal Compatible",
    description: "Works with all modern smartphones and QR code readers. Standard WiFi QR format guaranteed.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-12">
      <div className="text-center mb-12">
        <h3 className="text-3xl font-bold mb-4">Powerful Features</h3>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Everything you need to create professional WiFi QR codes with advanced customization options.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className="glow-border rounded-lg p-6 hover:scale-105 transition-transform duration-300"
            data-testid={`feature-card-${index}`}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mb-4">
              <feature.icon className="text-xl text-primary-foreground" />
            </div>
            <h4 className="text-xl font-semibold mb-3">{feature.title}</h4>
            <p className="text-muted-foreground">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
