export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  charity_id: string | null;
  charity_percent: number;
  subscription_status: 'inactive' | 'active' | 'lapsed';
  role: 'user' | 'admin';
  stripe_customer_id?: string;
  created_at: string;
};

export type Charity = {
  id: string;
  name: string;
  description: string;
  image_url: string;
  website_url: string;
  is_featured: boolean;
  created_at: string;
};

export type Score = {
  id: string;
  user_id: string;
  score: number;
  date: string;
  created_at: string;
};

export type Draw = {
  id: string;
  draw_date: string;
  winning_numbers: number[];
  status: 'simulated' | 'published';
  total_pool: number;
  jackpot_carried_over: number;
  created_at: string;
};

export type Winner = {
  id: string;
  draw_id: string;
  user_id: string;
  match_tier: 3 | 4 | 5;
  prize_amount: number;
  proof_url: string | null;
  status: 'pending' | 'verified' | 'paid';
  created_at: string;
};
