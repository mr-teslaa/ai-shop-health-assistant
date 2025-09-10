
export interface Product {
  barcode: string | null;
  name: string | null;
  brand: string | null;
  product_source: string | null;
}

export type IngredientCategory = "allergen" | "additive" | "sweetener" | "preservative" | "filler" | "spice" | "ingredient" | "unknown";

export interface ParsedIngredient {
  original: string;
  normalized: string;
  category: IngredientCategory;
  is_allergen: boolean;
  is_added_sugar: boolean;
  e_number: string | null;
  confidence: number;
  text_span: string | null;
}

export interface Flags {
  allergens: string[];
  high_sugar: boolean;
  high_salt: boolean;
  additives_present: string[];
}

export type BadgeColor = "green" | "yellow" | "red";

export interface ScanResult {
  scan_id: string;
  product: Product;
  raw_ocr_text: string | null;
  parsed_ingredients: ParsedIngredient[];
  flags: Flags;
  risk_score: number;
  confidence: number;
  confidence_low: boolean;
  human_summary: string;
  badge: BadgeColor;
  suggestions: string[];
}
