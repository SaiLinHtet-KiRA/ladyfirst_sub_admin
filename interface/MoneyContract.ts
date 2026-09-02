export interface MoneyContractPayment {
  id: number;
  payment_source: string;
  webhook_log: Record<string, unknown>;
  user: number;
  user_email: string;
  product: number;
  product_title: string;
  amount: string;
  slip: string | null;
  slip_url: string | null;
  ref1: string;
  is_auto: boolean;
  confirmed_at: string | null;
  status: MoneyContractStatus;
  created_at: string;
  approved_at: string | null;
  meta: Record<string, unknown>;
  qr_payload: string | null;
}

export type MoneyContractStatus = "pending" | "paid" | "approved" | "cancelled";
