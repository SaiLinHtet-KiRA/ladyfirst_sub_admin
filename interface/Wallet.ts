export interface Wallet {
  id: number;
  is_system: boolean;
  name: string;
  balance: string;
  owner_email: string;
}

export interface WalletTransaction {
  id: number;
  wallet_id: number;
  wallet_name: string;
  wallet_owner_email: string;
  tx_type: string;
  status: TransactionStatus;
  amount: string;
  sign: string;
  running_balance: string;
  reference: string;
  note: string;
  meta: Record<string, unknown>;
  idempotency_key: string;
  created_at: string;
}

export type TransactionStatus = "pending" | "approved" | "rejected" | "completed";
