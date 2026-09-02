export interface DonationPayment {
  id: number;
  user: number;
  user_email: string;
  product_ids: number[];
  product_count: number;
  fee_total: string;
  wallet_deduction: string;
  qr_amount: string;
  status: string;
  receipt_image_url: string | null;
  review_status: string | null;
  reviewed_by: number | null;
  reviewed_at: string | null;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface RelistPayment {
  id: number;
  user: number;
  user_email: string;
  product_ids: number[];
  product_count: number;
  fee_total: string;
  wallet_deduction: string;
  qr_amount: string;
  status: string;
  receipt_image_url: string | null;
  review_status: string | null;
  reviewed_by: number | null;
  reviewed_at: string | null;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface ReturnPayment {
  id: number;
  user: number;
  user_email: string;
  product_ids: number[];
  product_count: number;
  fee_total: string;
  wallet_deduction: string;
  qr_amount: string;
  status: string;
  receipt_image_url: string | null;
  review_status: string | null;
  reviewed_by: number | null;
  reviewed_at: string | null;
  notes: string;
  address_summary: string;
  shipping_method_name: string;
  delivery_fee: string;
  coupon_used: string | null;
  remaining_amount: string;
  created_at: string;
  updated_at: string;
}
