export interface Coupon {
  id: number;
  user: number;
  user_email: string;
  code: string;
  amount: string;
  valid_until: string;
  is_active: boolean;
  created_at: string;
}

export interface CouponUsage {
  id: number;
  coupon: number;
  coupon_code: string;
  coupon_amount: string;
  user: number;
  user_email: string;
  used_at: string;
}
