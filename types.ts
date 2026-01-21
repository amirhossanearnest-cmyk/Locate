
export enum Screen {
  HOME = 'HOME',
  RESULTS = 'RESULTS',
  DETAILS = 'DETAILS',
  CONTRIBUTE = 'CONTRIBUTE',
  PROFILE = 'PROFILE',
  SAVED = 'SAVED'
}

export type TransportType = 'bus' | 'train' | 'rickshaw' | 'leguna' | 'auto';

export interface GroundingLink {
  uri: string;
  title: string;
}

export interface RouteOption {
  id: string;
  vehicleType: TransportType;
  vehicleName: string;
  vehicleNameBn: string;
  pickupPoint: string;
  pickupPointBn: string;
  fare: number;
  estimatedTime: string;
  estimatedTimeBn: string;
  steps: string[];
  stepsBn: string[];
  groundingLinks?: GroundingLink[];
}

export interface SearchHistoryItem {
  from: string;
  to: string;
  timestamp: number;
}
