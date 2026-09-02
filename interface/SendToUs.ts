export interface SendUsPackage {
  id: number;
  name: string;
  min_items: number;
  max_items: number;
  price: string;
  is_active: boolean;
}

export interface SendUsSession {
  id: number;
  order_id: number;
  status: SendUsSessionStatus;
  created_at: string;
  user: number;
  user_email: string;
  package: number;
  package_name: string;
  line_id: string;
  phone: string;
  pickup_date: string;
  pickup_time_slot: string;
  pickup_assigned_courier: number | null;
  pickup_assigned_courier_email: string | null;
  pickup_courier_assigned_at: string | null;
  address: string;
  photos: SendUsPhoto[];
}

export interface SendUsPhoto {
  id: number;
  image: string;
  uploaded_at: string;
}

export type SendUsSessionStatus =
  | "draft"
  | "scheduled"
  | "out_for_pickup"
  | "picked_up"
  | "cancelled";

export interface PickupSchedule {
  id: number;
  user: number;
  user_email: string;
  session: number;
  session_order_id: number;
  pickup_date: string;
  pickup_time_slot: string;
  phone: string;
  address: string;
  created_at: string;
}
