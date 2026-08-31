export default interface User {
  access: string;
  refresh: string;
  user: {
    id: number;
    username: string;
    email: string;
    phone_number?: string;
    is_setup_complete: boolean;
    is_courier: boolean;
  };
}
