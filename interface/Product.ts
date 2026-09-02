export interface ProductsResponse {
  current_page: number;
  total_pages: number;
  found_products: number;
  limit: number;
  has_next_page: boolean;
  products: Product[];
}

export interface Product {
  id: number;
  seller: number;
  seller_details: SellerDetails;

  images: ProductImage[];

  title: string;
  product_slug: string;
  status:
    | "active"
    | "sold"
    | "pending"
    | "expired"
    | "destroyed"
    | "donated"
    | "returned"
    | "bidding";
  description: string;

  original_price: string;
  second_hand_price: string;
  current_bid_price: string;

  highest_bidder: HighestBidder | null;

  time_remaining_seconds: number | null;
  next_price_if_rebid: string | null;
  bid_end_time: string | null;

  bid_history: BidHistory[];

  escrow_seller_bonus: string;
  escrow_system_bonus: string;

  is_seller_product: boolean;

  size: string;
  condition: condition;
  color: string;

  authenticity_document: string | null;

  created_at: string;
  human_time_ago: string;

  category: number;
  category_name: string;

  view_count: number;
  human_view_count: string;

  wishlisted_count: number;
  wishlisted_count_human: string;
  is_wishlisted: boolean;

  quantity: number;

  tags: Tag[];

  width_cm: number | null;
  height_cm: number | null;
  depth_cm: number | null;
  start_drop_cm: number | null;

  chest_bust: number;
  waist: number;
  hip: number;
  inseam: number;
  foot_size_us: number;

  use_seller_measurements: boolean;

  top_length: number | null;
  bottom_length: number | null;
  shoulder: number | null;
  sleeve: number | null;

  measurements: Measurement[];

  orders: Order[];

  warehouse_zone: string;
  warehouse_location_code: string;
  warehouse_barcode: string;
  warehouse_assigned_at: string;

  warehouse_display: WarehouseDisplay;
}

export interface SellerDetails {
  id: number;
  username: string;
  email: string;
  is_courier: boolean;
  profile_picture: string | null;

  sold_count: number;
  active_count: number;

  sold_count_human: string;
  active_count_human: string;

  phone_number: string;

  country: string;
  province: string;
  district: string;
  postal_code: string;
  full_address: string;

  is_setup_complete: boolean;

  chest_bust: number;
  waist: number;
  hip: number;
  inseam: number;
  foot_size_us: number;
}

export interface ProductImage {
  id: number;
  image: string;
}

export interface HighestBidder {
  id: number;
  username: string;
  profile_picture: string | null;
}

export interface BidHistory {
  t: string;
  inc: string;
  paid: string;
  user: number;
  loser_bonus: string;
}

export interface Tag {
  id: number;
  name: string;
}

export interface Measurement {
  id: number;
  name: string;
  slug: string;
  value: number;
}

export interface Order {
  order_id: number;
  status: string;
  status_display: string;

  is_out_for_delivery: boolean;
  is_delivered: boolean;
  is_no_complaints: boolean;
  is_money_ready: boolean;
}

export interface WarehouseDisplay {
  zone: string;
  zone_category: string;
  bin_type: string;
  location_code: string;

  aisle: number;
  rack: number;
  level: number;
  bin: number;
}
export interface Measurement {
  width_cm: number;
  height_cm: number;
  depth_cm: number;
  start_drop_cm: number;
  chest_bust: number;
  waist: number;
  hip: number;
  shoulder: number;
  sleeve: number;
  inseam: number;
  foot_size_us: number;
  top_length: number;
  bottom_length: number;
}
export interface ProductForm extends Measurement {
  seller_id: number;
  title: string;
  description: string;
  size: "S" | "M" | "L" | "XL" | "XLL" | "Custom";
  color: string;
  condition: condition;
  category: number;
  second_hand_price: string;
  original_price: string;
  use_seller_measurements: boolean;
  tag_names: number[];
  uploaded_images: File[];
  delete_image_ids: number[];
}

export type condition =
  | "new_with_tags"
  | "like_new"
  | "gently_used"
  | "good"
  | "fair"
  | "worn_vintage";
