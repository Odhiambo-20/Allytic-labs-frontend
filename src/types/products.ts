export interface DroneCatalogueItem {
  id: string | number;
  name: string;
  application?: string;
  type?: string;
  description?: string;
  image?: string;
  features?: string;
  capabilities?: string[];
  price?: string;
  rating?: number;
  reviews?: number;
  [key: string]: unknown;
}

export interface RobotCatalogueItem {
  id: string | number;
  name: string;
  type?: string;
  description?: string;
  image?: string;
  capabilities?: string[];
  price?: string;
  rating?: number;
  reviews?: number;
  [key: string]: unknown;
}

export interface SolarPanelCatalogueItem {
  id: string | number;
  name: string;
  type?: string;
  description?: string;
  image?: string;
  capacity?: string;
  efficiency?: string;
  price?: string;
  rating?: number;
  reviews?: number;
  [key: string]: unknown;
}
