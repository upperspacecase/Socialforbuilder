import { followAction, unfollowAction } from "@/lib/actions";

type Props = {
  username: string;
  isFollowing: boolean;
};

export default function FollowButton({ username, isFollowing }: Props) {
  return (
    <form action={isFollowing ? unfollowAction : followAction}>
      <input type="hidden" name="username" value={username} />
      <button
        type="submit"
        className={isFollowing ? "btn-secondary" : "btn-primary"}
      >
        {isFollowing ? "Following" : "Follow"}
      </button>
    </form>
  );
}
