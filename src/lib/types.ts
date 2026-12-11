export type Certification = { id: string; name: string; issuer: "NREMT" | "IBSC"; rank: number; sort_order: number };
export type Domain = { id: string; cert_id: string; name: string; weight_min: number | null; weight_max: number | null; sort_order: number };
export type Visibility = "public" | "friends" | "private";
export type Profile = {
  id: string;
  username: string | null;
  display_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  agency: string | null;
  current_cert_id: string | null;
  target_cert_id: string | null;
  exam_date: string | null;
  visibility: Visibility;
  is_admin: boolean;
};
export type DomainProgress = { domain_id: string | null; domain_name: string | null; cert_id: string; answered: number; correct: number };
export type Verification = { cert_id: string; status: "pending" | "verified" | "rejected"; registry_number: string };
