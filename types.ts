
export interface DogAnalysis {
  breed: string;
  condition: string;
  mood: string;
}

export interface Report {
  id: string;
  location: {
    lat: number;
    lng: number;
  };
  image: string; // base64 encoded image
  description: string;
  analysis: DogAnalysis;
  timestamp: string;
}

export enum View {
  REPORT = 'REPORT',
  MAP = 'MAP',
  RESOURCES = 'RESOURCES',
}
