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
export type Module = {
  id: string; slug: string; cert_id: string; domain_id: string | null;
  title: string; summary: string | null; body: string; sort_order: number;
};
export type Choice = { id: string; label: string; is_correct: boolean; rationale: string | null; sort_order: number };
export type Question = {
  id: string; cert_id: string; domain_id: string | null; module_id: string | null;
  stem: string; explanation: string | null; difficulty: number | null; question_choices: Choice[];
};
export type MatchingSet = {
  id: string; slug: string; cert_id: string; domain_id: string | null; module_id: string | null;
  title: string; description: string | null; sort_order: number;
};
export type MatchingPair = { id: string; term: string; match: string };
export type MediaTopic = { id: string; slug: string | null; name: string; parent_id: string | null; sort_order: number };
export type MediaItem = {
  id: string; kind: string; item_type: "video" | "channel" | "playlist" | "search"; title: string; url: string;
  channel: string | null; description: string | null; topic_id: string | null; approved: boolean;
};
