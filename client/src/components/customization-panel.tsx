import { useState, useRef } from "react";
import { Palette, Upload, X, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useToast } from "@/hooks/use-toast";
import { QRCustomization } from "@/types/wifi-config";
import { QRGenerator } from "@/lib/qr-generator";

interface CustomizationPanelProps {
  customization: QRCustomization;
  onCustomizationChange: (customization: QRCustomization) => void;
  onLogoChange: (dataUrl: string | undefined) => void;
}

export function CustomizationPanel({
  customization,
  onCustomizationChange,
  onLogoChange,
}: CustomizationPanelProps) {
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  const [logoPreview, setLogoPreview] = useState<string>();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const updateCustomization = (updates: Partial<QRCustomization>) => {
    onCustomizationChange({ ...customization, ...updates });
  };

  const handleLogoUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid File",
        description: "Please select an image file (PNG, JPG, SVG).",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File Too Large",
        description: "Please select an image smaller than 5MB.",
        variant: "destructive",
      });
      return;
    }

    try {
      const dataUrl = await QRGenerator.fileToDataUrl(file);
      setLogoPreview(dataUrl);
      onLogoChange(dataUrl);
      updateCustomization({ logoFile: file });
      
      toast({
        title: "Logo Uploaded",
        description: "Logo has been added to your QR code.",
      });
    } catch (error) {
      toast({
        title: "Upload Failed",
        description: "Failed to upload logo. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleLogoRemove = () => {
    setLogoPreview(undefined);
    onLogoChange(undefined);
    updateCustomization({ logoFile: undefined });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleColorChange = (field: 'foregroundColor' | 'backgroundColor', value: string) => {
    updateCustomization({ [field]: value });
  };

  return (
    <div className="glow-border rounded-lg p-6">
      <div className="flex items-center mb-6">
        <Palette className="text-primary text-2xl mr-3" />
        <h3 className="text-2xl font-semibold">Customization Options</h3>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* QR Code Colors */}
        <div>
          <Label className="block text-sm font-medium mb-3">QR Code Colors</Label>
          <div className="space-y-3">
            <div>
              <Label htmlFor="fg-color" className="block text-xs text-muted-foreground mb-1">
                Foreground
              </Label>
              <div className="flex items-center space-x-2">
                <input
                  type="color"
                  id="fg-color"
                  value={customization.foregroundColor}
                  onChange={(e) => handleColorChange('foregroundColor', e.target.value)}
                  className="w-8 h-8 rounded border border-border cursor-pointer"
                  data-testid="input-fg-color"
                />
                <Input
                  type="text"
                  value={customization.foregroundColor}
                  onChange={(e) => handleColorChange('foregroundColor', e.target.value)}
                  className="tech-input flex-1 px-2 py-1 text-sm"
                  data-testid="input-fg-color-hex"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="bg-color" className="block text-xs text-muted-foreground mb-1">
                Background
              </Label>
              <div className="flex items-center space-x-2">
                <input
                  type="color"
                  id="bg-color"
                  value={customization.backgroundColor}
                  onChange={(e) => handleColorChange('backgroundColor', e.target.value)}
                  className="w-8 h-8 rounded border border-border cursor-pointer"
                  data-testid="input-bg-color"
                />
                <Input
                  type="text"
                  value={customization.backgroundColor}
                  onChange={(e) => handleColorChange('backgroundColor', e.target.value)}
                  className="tech-input flex-1 px-2 py-1 text-sm"
                  data-testid="input-bg-color-hex"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Logo Upload */}
        <div>
          <Label className="block text-sm font-medium mb-3">Center Logo</Label>
          <div className="space-y-3">
            <div
              className="border-2 border-dashed border-border rounded-lg p-4 text-center hover:border-primary transition-colors cursor-pointer relative"
              onClick={() => fileInputRef.current?.click()}
              data-testid="logo-upload-area"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="hidden"
                data-testid="input-logo-upload"
              />
              {logoPreview ? (
                <div className="relative">
                  <img
                    src={logoPreview}
                    alt="Logo preview"
                    className="w-12 h-12 mx-auto object-contain rounded"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute -top-2 -right-2 h-6 w-6 rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/80"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleLogoRemove();
                    }}
                    data-testid="button-remove-logo"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              ) : (
                <>
                  <Upload className="w-6 h-6 text-muted-foreground mx-auto mb-2" />
                  <p className="text-xs text-muted-foreground">Click or drag logo</p>
                  <p className="text-xs text-muted-foreground">PNG, JPG, SVG</p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Logo Size */}
        <div>
          <Label htmlFor="logo-size" className="block text-sm font-medium mb-3">
            Logo Size <span className="text-xs text-muted-foreground">({customization.logoSize}%)</span>
          </Label>
          <div className="space-y-3">
            <Slider
              id="logo-size"
              min={10}
              max={30}
              step={1}
              value={[customization.logoSize]}
              onValueChange={([value]) => updateCustomization({ logoSize: value })}
              className="w-full"
              data-testid="slider-logo-size"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>10%</span>
              <span>20%</span>
              <span>30%</span>
            </div>
          </div>
        </div>

        {/* QR Code Size */}
        <div>
          <Label htmlFor="qr-size" className="block text-sm font-medium mb-3">
            Export Size
          </Label>
          <Select
            value={customization.size.toString()}
            onValueChange={(value) => updateCustomization({ size: parseInt(value) })}
          >
            <SelectTrigger className="tech-input w-full" data-testid="select-qr-size">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="256">256x256 (Small)</SelectItem>
              <SelectItem value="512">512x512 (Medium)</SelectItem>
              <SelectItem value="1024">1024x1024 (Large)</SelectItem>
              <SelectItem value="2048">2048x2048 (Extra Large)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Advanced Options */}
      <div className="mt-6 pt-6 border-t border-border">
        <Collapsible open={isAdvancedOpen} onOpenChange={setIsAdvancedOpen}>
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center w-full justify-start text-sm font-medium text-muted-foreground hover:text-primary p-0"
              data-testid="button-advanced-options"
            >
              <Settings className="mr-2 h-4 w-4" />
              Advanced Options
              <div className="ml-auto">
                <svg
                  className={`w-4 h-4 transition-transform ${isAdvancedOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-4">
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="error-correction" className="block text-xs text-muted-foreground mb-1">
                  Error Correction
                </Label>
                <Select
                  value={customization.errorCorrection}
                  onValueChange={(value: 'L' | 'M' | 'Q' | 'H') => updateCustomization({ errorCorrection: value })}
                >
                  <SelectTrigger className="tech-input w-full" data-testid="select-error-correction">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="L">Low (7%)</SelectItem>
                    <SelectItem value="M">Medium (15%)</SelectItem>
                    <SelectItem value="Q">Quartile (25%)</SelectItem>
                    <SelectItem value="H">High (30%)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="margin" className="block text-xs text-muted-foreground mb-1">
                  Margin
                </Label>
                <Input
                  type="number"
                  id="margin"
                  min={0}
                  max={10}
                  value={customization.margin}
                  onChange={(e) => updateCustomization({ margin: parseInt(e.target.value) || 0 })}
                  className="tech-input w-full px-2 py-1 text-xs"
                  data-testid="input-margin"
                />
              </div>
              <div>
                <Label htmlFor="format" className="block text-xs text-muted-foreground mb-1">
                  Export Format
                </Label>
                <Select
                  value={customization.format}
                  onValueChange={(value: 'png' | 'jpg' | 'svg') => updateCustomization({ format: value })}
                >
                  <SelectTrigger className="tech-input w-full" data-testid="select-format">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="png">PNG</SelectItem>
                    <SelectItem value="jpg">JPG</SelectItem>
                    <SelectItem value="svg">SVG</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  );
}
