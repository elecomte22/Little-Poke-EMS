import { friendAction } from "@/app/friends/actions";

type Status = "none" | "outgoing" | "incoming" | "friends";

// One button that moves a friendship forward (or removes it).
export function FriendButton({ userId, status }: { userId: string; status: Status }) {
  const [action, label, style] = {
    none: ["request", "Add friend", "btn"],
    outgoing: ["remove", "Cancel request", "btn-ghost"],
    incoming: ["accept", "Accept friend request", "btn"],
    friends: ["remove", "Remove friend", "btn-ghost"],
  }[status];
  return (
    <form action={friendAction} className="inline">
      <input type="hidden" name="user_id" value={userId} />
      <button name="action" value={action} className={`${style} py-1 text-sm`}>{label}</button>
    </form>
  );
}
