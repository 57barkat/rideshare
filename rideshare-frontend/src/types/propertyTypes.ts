export interface PropertyImage {
  id: number;
  image_url: string;
  public_id: string;
  is_primary: boolean;
  created_at: string;
}

export interface Property {
  id: number;
  title: string;
  description?: string;
  property_type: "house" | "apartment" | "shop" | "office" | "land";
  purpose: "rent" | "sale";
  price: number;
  currency?: string;
  address_line?: string;
  city?: string;
  state?: string;
  country?: string;
  postal_code?: string;
  latitude?: number | null;
  longitude?: number | null;
  bedrooms?: number;
  bathrooms?: number;
  area_sqft?: number;
  furnished?: boolean;
  available_from?: string;
  images?: PropertyImage[];
  created_at?: string;
  updated_at?: string;
}
