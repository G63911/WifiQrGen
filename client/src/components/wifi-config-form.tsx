import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { WiFiConfig } from "@/types/wifi-config";

const wifiConfigSchema = z.object({
  ssid: z.string().min(1, "Network name is required").max(32, "Network name too long"),
  password: z.string().max(63, "Password too long"),
  security: z.enum(["WPA", "WEP", "nopass"]),
  hidden: z.boolean().default(false),
});

interface WiFiConfigFormProps {
  onConfigChange: (config: WiFiConfig) => void;
  initialConfig?: Partial<WiFiConfig>;
}

export function WiFiConfigForm({ onConfigChange, initialConfig }: WiFiConfigFormProps) {
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<WiFiConfig>({
    resolver: zodResolver(wifiConfigSchema),
    defaultValues: {
      ssid: initialConfig?.ssid || "",
      password: initialConfig?.password || "",
      security: initialConfig?.security || "WPA",
      hidden: initialConfig?.hidden || false,
    },
  });

  const watchedValues = form.watch();

  // Trigger config change whenever form values change
  React.useEffect(() => {
    const subscription = form.watch((value) => {
      if (value.ssid) {
        onConfigChange(value as WiFiConfig);
      }
    });
    return () => subscription.unsubscribe();
  }, [form, onConfigChange]);

  return (
    <div className="glow-border rounded-lg p-6">
      <div className="flex items-center mb-6">
        <Wifi className="text-primary text-2xl mr-3" />
        <h3 className="text-2xl font-semibold">WiFi Configuration</h3>
      </div>

      <form className="space-y-6">
        <div>
          <Label htmlFor="ssid" className="block text-sm font-medium mb-2">
            Network Name (SSID) <span className="text-red-400">*</span>
          </Label>
          <Input
            id="ssid"
            type="text"
            placeholder="Enter your WiFi network name"
            className="tech-input"
            data-testid="input-ssid"
            {...form.register("ssid")}
          />
          <p className="text-xs text-muted-foreground mt-1">
            The name your WiFi network broadcasts
          </p>
          {form.formState.errors.ssid && (
            <p className="text-xs text-red-400 mt-1" data-testid="error-ssid">
              {form.formState.errors.ssid.message}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="password" className="block text-sm font-medium mb-2">
            Password
          </Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter WiFi password"
              className="tech-input pr-12"
              data-testid="input-password"
              {...form.register("password")}
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute right-1 top-1 h-8 w-8 text-muted-foreground hover:text-primary"
              onClick={() => setShowPassword(!showPassword)}
              data-testid="button-toggle-password"
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Leave empty for open networks
          </p>
          {form.formState.errors.password && (
            <p className="text-xs text-red-400 mt-1" data-testid="error-password">
              {form.formState.errors.password.message}
            </p>
          )}
        </div>

        <div>
          <Label htmlFor="security" className="block text-sm font-medium mb-2">
            Security Type
          </Label>
          <Select
            value={watchedValues.security}
            onValueChange={(value: "WPA" | "WEP" | "nopass") => form.setValue("security", value)}
            data-testid="select-security"
          >
            <SelectTrigger className="tech-input">
              <SelectValue placeholder="Select security type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="WPA">WPA/WPA2 (Recommended)</SelectItem>
              <SelectItem value="WEP">WEP (Legacy)</SelectItem>
              <SelectItem value="nopass">None (Open Network)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center space-x-3">
          <Checkbox
            id="hidden"
            checked={watchedValues.hidden}
            onCheckedChange={(checked) => form.setValue("hidden", !!checked)}
            data-testid="checkbox-hidden"
          />
          <Label htmlFor="hidden" className="text-sm font-medium">
            Hidden Network
          </Label>
        </div>
      </form>
    </div>
  );
}
