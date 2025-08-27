export interface WiFiConfig {
  ssid: string;
  password: string;
  security: 'WPA' | 'WEP' | 'nopass';
  hidden: boolean;
}

export interface QRCustomization {
  foregroundColor: string;
  backgroundColor: string;
  size: number;
  logoSize: number;
  errorCorrection: 'L' | 'M' | 'Q' | 'H';
  margin: number;
  format: 'png' | 'jpg' | 'svg';
  logoFile?: File;
}

export interface QRGenerateRequest {
  wifiConfig: WiFiConfig;
  customization: QRCustomization;
}
