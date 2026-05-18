import { followAction, unfollowAction } from "@/lib/actions";

type Props = {
  username: string;
  isFollowing: boolean;
  size?: "sm" | "md";
};

export default function FollowButton({
  username,
  isFollowing,
  size = "sm",
}: Props) {
  const className = isFollowing
    ? size === "md"
      ? "btn-success"
      : "btn-success-sm"
    : size === "md"
      ? "btn-secondary"
      : "btn-secondary-sm";
  return (
    <form action={isFollowing ? unfollowAction : followAction}>
      <input type="hidden" name="username" value={username} />
      <button type="submit" className={className}>
        {isFollowing ? "Following" : "Follow"}
      </button>
    </form>
  );
}
