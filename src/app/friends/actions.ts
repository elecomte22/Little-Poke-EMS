"use server";

import { revalidatePath } from "next/cache";
import { requireProfile } from "@/lib/session";

// Send, accept, or remove a friendship. RLS enforces who may do what.
export async function friendAction(formData: FormData) {
  const { supabase, userId } = await requireProfile();
  const other = String(formData.get("user_id") ?? "");
  const action = String(formData.get("action") ?? "");
  if (!other || other === userId) return;
  if (action === "request") {
    await supabase.from("friendships").insert({ requester_id: userId, addressee_id: other });
  } else if (action === "accept") {
    await supabase.from("friendships").update({ status: "accepted" }).eq("requester_id", other).eq("addressee_id", userId);
  } else if (action === "remove") {
    await supabase.from("friendships").delete().eq("requester_id", userId).eq("addressee_id", other);
    await supabase.from("friendships").delete().eq("requester_id", other).eq("addressee_id", userId);
  }
  revalidatePath("/friends");
  revalidatePath("/u/[username]", "page");
  revalidatePath("/leaderboard");
}
