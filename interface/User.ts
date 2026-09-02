export default interface User {
  access: string;
  refresh: string;
  user: {
    id: number;
    username: string;
    email: string;
    is_courier: boolean;
    profile_picture: string;
    sold_count: number;
    active_count: number;
    sold_count_human: string;
    active_count_human: string;
    phone_number: string;
    country: string;
    province: string;
    district: string;
    postal_code: string;
    is_setup_complete: boolean;
    chest_bust: number;
    waist: number;
    hip: number;
    inseam: number;
    foot_size_us: number;
    full_address: string;
  };
}
