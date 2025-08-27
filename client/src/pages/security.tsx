import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Lock, Eye, Server, Smartphone, Globe } from "lucide-react";

export default function Security() {
  return (
    <div className="min-h-screen bg-background text-foreground circuit-pattern">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Security
          </h1>
          <p className="text-xl text-muted-foreground mb-12 max-w-2xl">
            Your privacy and security are our top priorities. Learn how we protect your data and ensure safe QR code generation.
          </p>
          
          <div className="space-y-8">
            <Card className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mr-4">
                  <Shield className="text-xl text-primary-foreground" />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold">Client-Side Processing</h2>
                  <Badge className="mt-1">Zero Server Transmission</Badge>
                </div>
              </div>
              
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  All QR code generation happens entirely in your browser using JavaScript. Your WiFi credentials, logos, and generated QR codes never leave your device.
                </p>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-muted/30 p-4 rounded-lg">
                    <h3 className="font-medium text-green-400 mb-2">✓ What stays on your device</h3>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• WiFi network names and passwords</li>
                      <li>• Uploaded logo files</li>
                      <li>• Generated QR code images</li>
                      <li>• Customization settings</li>
                    </ul>
                  </div>
                  
                  <div className="bg-muted/30 p-4 rounded-lg">
                    <h3 className="font-medium text-red-400 mb-2">✗ What we never see</h3>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Your WiFi credentials</li>
                      <li>• Your company logos</li>
                      <li>• QR code content</li>
                      <li>• Personal information</li>
                    </ul>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center mr-4">
                  <Lock className="text-xl text-primary-foreground" />
                </div>
                <h2 className="text-2xl font-semibold">HTTPS Encryption</h2>
              </div>
              
              <p className="text-muted-foreground mb-4">
                Our website uses industry-standard HTTPS encryption to protect all communication between your browser and our servers.
              </p>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-sm">TLS 1.3 encryption for all connections</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-sm">Valid SSL certificate from trusted authority</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <span className="text-sm">Perfect Forward Secrecy enabled</span>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-secondary to-accent rounded-lg flex items-center justify-center mr-4">
                  <Eye className="text-xl text-primary-foreground" />
                </div>
                <h2 className="text-2xl font-semibold">No Tracking or Analytics</h2>
              </div>
              
              <p className="text-muted-foreground mb-4">
                We don't use invasive tracking scripts, third-party analytics, or advertising networks that could compromise your privacy.
              </p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-medium mb-2">What we don't use:</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Google Analytics or similar services</li>
                    <li>• Social media tracking pixels</li>
                    <li>• Advertising networks</li>
                    <li>• Cross-site tracking cookies</li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="font-medium mb-2">Privacy-focused approach:</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Minimal essential cookies only</li>
                    <li>• No fingerprinting techniques</li>
                    <li>• No user profiling</li>
                    <li>• Respect for Do Not Track signals</li>
                  </ul>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mr-4">
                  <Server className="text-xl text-primary-foreground" />
                </div>
                <h2 className="text-2xl font-semibold">Secure Infrastructure</h2>
              </div>
              
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Our hosting infrastructure is designed with security best practices to protect the service itself.
                </p>
                
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Shield className="text-primary" />
                    </div>
                    <h3 className="font-medium mb-1">DDoS Protection</h3>
                    <p className="text-xs text-muted-foreground">Advanced protection against attacks</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Lock className="text-primary" />
                    </div>
                    <h3 className="font-medium mb-1">Secure Hosting</h3>
                    <p className="text-xs text-muted-foreground">Enterprise-grade cloud infrastructure</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Globe className="text-primary" />
                    </div>
                    <h3 className="font-medium mb-1">CDN Delivery</h3>
                    <p className="text-xs text-muted-foreground">Fast, secure content delivery</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-accent to-primary rounded-lg flex items-center justify-center mr-4">
                  <Smartphone className="text-xl text-primary-foreground" />
                </div>
                <h2 className="text-2xl font-semibold">QR Code Security Best Practices</h2>
              </div>
              
              <div className="space-y-4">
                <p className="text-muted-foreground">
                  Follow these guidelines to ensure your WiFi QR codes are secure and properly used.
                </p>
                
                <div className="space-y-3">
                  <div>
                    <h3 className="font-medium mb-1">Use Strong WiFi Passwords</h3>
                    <p className="text-sm text-muted-foreground">
                      Ensure your WiFi network uses WPA2/WPA3 encryption with a strong, unique password before creating QR codes.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-1">Control QR Code Distribution</h3>
                    <p className="text-sm text-muted-foreground">
                      Only share QR codes with trusted individuals. Consider creating guest networks for broader sharing.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-1">Regular Password Rotation</h3>
                    <p className="text-sm text-muted-foreground">
                      Change your WiFi password periodically and generate new QR codes to maintain security.
                    </p>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-1">Test Before Distributing</h3>
                    <p className="text-sm text-muted-foreground">
                      Always test QR codes with multiple devices before sharing to ensure they work correctly.
                    </p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Security Reporting</h2>
              <p className="text-muted-foreground mb-4">
                If you discover a security vulnerability in our service, please report it responsibly.
              </p>
              
              <div className="bg-muted/30 p-4 rounded-lg">
                <h3 className="font-medium mb-2">Report Security Issues</h3>
                <p className="text-sm text-muted-foreground mb-2">
                  Email us at <strong>security@wifigenerator.com</strong> with:
                </p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Detailed description of the vulnerability</li>
                  <li>• Steps to reproduce the issue</li>
                  <li>• Potential impact assessment</li>
                  <li>• Your contact information for follow-up</li>
                </ul>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Open Source Security</h2>
              <p className="text-muted-foreground mb-4">
                We believe in transparency and may open-source our client-side code for security auditing.
              </p>
              
              <div className="flex items-center space-x-4">
                <Badge variant="outline">Coming Soon</Badge>
                <span className="text-sm text-muted-foreground">
                  Public code repository for community security review
                </span>
              </div>
            </Card>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}