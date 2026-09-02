export interface Order {
  id: number;
  buyer: number;
  buyer_email: string;
  total_amount: string;
  status: OrderStatus;
  payment_status: string;
  payment_intent_id: string;
  created_at: string;
  updated_at: string;
  shipping_address: string;
  shipping_address_summary: string;
  assigned_courier: number | null;
  assigned_courier_email: string | null;
  courier_assigned_at: string | null;
  delivery_proof_uploaded_at: string | null;
  delivery_proof_image_url: string | null;
  issue_reports: IssueReport[];
  latest_issue_report: IssueReport | null;
  item_count: number;
  items: OrderItem[];
  receipt_image_url: string | null;
}

export interface OrderItem {
  id: number;
  product: number;
  product_title: string;
  seller_email: string;
  quantity: number;
  price_at_purchase: string;
  is_out_for_delivery: boolean;
  is_delivered: boolean;
  is_no_complaints: boolean;
  is_money_ready: boolean;
}

export interface IssueReport {
  id: number;
  reason: string;
  description: string;
  created_at: string;
}

export type OrderStatus =
  | "pending"
  | "out_for_delivery"
  | "delivered"
  | "no_complaints"
  | "money_ready"
  | "completed"
  | "cancelled";
