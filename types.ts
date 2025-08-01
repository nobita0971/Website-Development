
export interface Service {
  title: string;
  description: string;
  cost: string;
  audience: string;
  icon: React.ReactNode;
}

export interface CostFactor {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface EstimateRequest {
  websiteType: string;
  pageCount: string;
  designStyle: string;
  features: string[];
}

export interface EstimateResponse {
  estimatedCost: number;
  breakdown: string;
  currency: string;
}
