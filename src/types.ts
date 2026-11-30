export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: 'planxes' | 'rissadors' | 'raspalls' | 'assecadors' | 'accessoris';
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  badge?: 'Nou' | 'Més venut' | 'Favorit' | 'Pro Choice' | 'Edició Lleopard' | 'Artesanal';
  hasLeopardAccent?: boolean;
  features: string[];
  techSpecs: {
    potencia?: string;
    temperatura?: string;
    tecnologia: string;
    garantia: string;
    material?: string;
  };
  b2bLogistics?: {
    reference: string;
    taricCode: string;
    packaging: string;
    commercialTerms: string;
  };
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CategoryCard {
  id: 'planxes' | 'rissadors' | 'raspalls' | 'assecadors' | 'accessoris' | 'leopard-tools';
  title: string;
  subtitle: string;
  image: string;
  count: number;
  isLeopardExclusive?: boolean;
}

export interface ContactForm {
  inquiryType: 'general' | 'quote';
  name: string;
  email: string;
  company: string;
  productRef: string;
  units: string;
  subject: string;
  message: string;
}

export interface QuotePrefill {
  productRef: string;
  productName: string;
  timestamp: number;
}
