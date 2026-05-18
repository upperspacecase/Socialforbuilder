import db, { FeedPost, UserRow } from "./db";

export type PublicUser = Omit<UserRow, "password_hash">;

export function findUserByUsername(username: string): PublicUser | null {
  const row = db
    .prepare(
      `SELECT id, username, display_name, bio, website, created_at
       FROM users WHERE username = ?`,
    )
    .get(username) as PublicUser | undefined;
  return row ?? null;
}

export function feedForUser(userId: number, limit = 50): FeedPost[] {
  return db
    .prepare(
      `SELECT p.*, u.username as author_username, u.display_name as author_display_name
       FROM posts p
       JOIN users u ON u.id = p.user_id
       WHERE p.user_id = ?
          OR p.user_id IN (SELECT followee_id FROM follows WHERE follower_id = ?)
       ORDER BY p.created_at DESC
       LIMIT ?`,
    )
    .all(userId, userId, limit) as FeedPost[];
}

export function globalFeed(limit = 50): FeedPost[] {
  return db
    .prepare(
      `SELECT p.*, u.username as author_username, u.display_name as author_display_name
       FROM posts p
       JOIN users u ON u.id = p.user_id
       ORDER BY p.created_at DESC
       LIMIT ?`,
    )
    .all(limit) as FeedPost[];
}

export function postsByUser(userId: number, limit = 100): FeedPost[] {
  return db
    .prepare(
      `SELECT p.*, u.username as author_username, u.display_name as author_display_name
       FROM posts p JOIN users u ON u.id = p.user_id
       WHERE p.user_id = ?
       ORDER BY p.created_at DESC
       LIMIT ?`,
    )
    .all(userId, limit) as FeedPost[];
}

export function followerCount(userId: number): number {
  const row = db
    .prepare("SELECT COUNT(*) AS c FROM follows WHERE followee_id = ?")
    .get(userId) as { c: number };
  return row.c;
}

export function followingCount(userId: number): number {
  const row = db
    .prepare("SELECT COUNT(*) AS c FROM follows WHERE follower_id = ?")
    .get(userId) as { c: number };
  return row.c;
}

export function isFollowing(followerId: number, followeeId: number): boolean {
  const row = db
    .prepare(
      "SELECT 1 FROM follows WHERE follower_id = ? AND followee_id = ?",
    )
    .get(followerId, followeeId);
  return !!row;
}

export type BuilderListItem = PublicUser & {
  post_count: number;
  follower_count: number;
};

export function listBuilders(excludeUserId?: number): BuilderListItem[] {
  const rows = db
    .prepare(
      `SELECT u.id, u.username, u.display_name, u.bio, u.website, u.created_at,
              (SELECT COUNT(*) FROM posts p WHERE p.user_id = u.id) AS post_count,
              (SELECT COUNT(*) FROM follows f WHERE f.followee_id = u.id) AS follower_count
       FROM users u
       ${excludeUserId ? "WHERE u.id != ?" : ""}
       ORDER BY post_count DESC, u.created_at DESC`,
    )
    .all(...(excludeUserId ? [excludeUserId] : [])) as BuilderListItem[];
  return rows;
}

export function followingIdsOf(userId: number): Set<number> {
  const rows = db
    .prepare("SELECT followee_id FROM follows WHERE follower_id = ?")
    .all(userId) as { followee_id: number }[];
  return new Set(rows.map((r) => r.followee_id));
}
