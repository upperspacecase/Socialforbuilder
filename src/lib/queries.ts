import {
  findMockUser,
  mockPostCount,
  mockPostsByUser,
  MockPost,
  MOCK_POSTS,
  MOCK_USERS,
} from "./mock";
import { getPersona, getState, SessionPost } from "./state";

export type PublicUser = {
  username: string;
  display_name: string | null;
  bio: string | null;
  website: string | null;
};

export type FeedPost = {
  id: number;
  author_username: string;
  author_display_name: string | null;
  kind: "idea" | "update";
  body: string;
  project: string | null;
  link: string | null;
  created_at: number;
  is_session_post: boolean;
};

export type BuilderListItem = PublicUser & {
  post_count: number;
  follower_count: number;
};

function authorDisplay(username: string): string | null {
  const mock = findMockUser(username);
  if (mock) return mock.display_name;
  const persona = getPersona();
  if (persona === username) {
    return getState().profile?.display_name ?? null;
  }
  return null;
}

function mockToFeed(p: MockPost): FeedPost {
  return {
    id: p.id,
    author_username: p.username,
    author_display_name: authorDisplay(p.username),
    kind: p.kind,
    body: p.body,
    project: p.project,
    link: p.link,
    created_at: p.created_at,
    is_session_post: false,
  };
}

function sessionToFeed(p: SessionPost, username: string): FeedPost {
  return {
    id: p.id,
    author_username: username,
    author_display_name: authorDisplay(username),
    kind: p.kind,
    body: p.body,
    project: p.project,
    link: p.link,
    created_at: p.created_at,
    is_session_post: true,
  };
}

export function getUser(username: string): PublicUser | null {
  const mock = findMockUser(username);
  const persona = getPersona();
  if (mock) {
    if (persona === username) {
      const profile = getState().profile;
      return {
        username: mock.username,
        display_name: profile?.display_name ?? mock.display_name,
        bio: profile?.bio ?? mock.bio,
        website: profile?.website ?? mock.website,
      };
    }
    return {
      username: mock.username,
      display_name: mock.display_name,
      bio: mock.bio,
      website: mock.website,
    };
  }
  if (persona === username) {
    const profile = getState().profile;
    return {
      username,
      display_name: profile?.display_name ?? null,
      bio: profile?.bio ?? null,
      website: profile?.website ?? null,
    };
  }
  return null;
}

export function followerCount(username: string): number {
  const mock = findMockUser(username);
  const state = getState();
  const meFollows = state.follows.includes(username);
  if (mock) {
    const base = mock.base_followers;
    return base + (meFollows ? 1 : 0);
  }
  // Custom persona
  const persona = getPersona();
  if (persona === username) return 0;
  return meFollows ? 1 : 0;
}

export function followingCount(username: string): number {
  const persona = getPersona();
  if (persona === username) {
    // The viewer themselves: count session follows
    return getState().follows.length;
  }
  const mock = findMockUser(username);
  return mock ? mock.base_following : 0;
}

export function isFollowing(username: string): boolean {
  return getState().follows.includes(username);
}

export function postsByUsername(username: string): FeedPost[] {
  const mock = mockPostsByUser(username).map(mockToFeed);
  const persona = getPersona();
  const session: FeedPost[] =
    persona === username
      ? getState().posts.map((p) => sessionToFeed(p, username))
      : [];
  return [...session, ...mock].sort((a, b) => b.created_at - a.created_at);
}

export function feedFor(persona: string, follows: string[]): FeedPost[] {
  const visibleUsers = new Set<string>([persona, ...follows]);
  const fromMock = MOCK_POSTS.filter((p) => visibleUsers.has(p.username)).map(
    mockToFeed,
  );
  const fromSession = getState().posts.map((p) => sessionToFeed(p, persona));
  return [...fromSession, ...fromMock].sort(
    (a, b) => b.created_at - a.created_at,
  );
}

export function globalFeed(limit = 10): FeedPost[] {
  return [...MOCK_POSTS]
    .sort((a, b) => b.created_at - a.created_at)
    .slice(0, limit)
    .map(mockToFeed);
}

export function listBuilders(excludeUsername?: string): BuilderListItem[] {
  const persona = getPersona();
  const state = getState();
  const followsSet = new Set(state.follows);

  const items: BuilderListItem[] = MOCK_USERS.filter(
    (u) => u.username !== excludeUsername,
  ).map((u) => {
    // If current persona has customized their own mock profile, show that
    const profile =
      persona === u.username ? state.profile : undefined;
    const followers =
      u.base_followers + (followsSet.has(u.username) ? 1 : 0);
    return {
      username: u.username,
      display_name: profile?.display_name ?? u.display_name,
      bio: profile?.bio ?? u.bio,
      website: profile?.website ?? u.website,
      post_count: mockPostCount(u.username),
      follower_count: followers,
    };
  });

  // Include custom persona in the list if present and not excluded
  if (
    persona &&
    !findMockUser(persona) &&
    persona !== excludeUsername
  ) {
    const profile = state.profile;
    items.unshift({
      username: persona,
      display_name: profile?.display_name ?? null,
      bio: profile?.bio ?? null,
      website: profile?.website ?? null,
      post_count: state.posts.length,
      follower_count: 0,
    });
  }

  return items.sort((a, b) => b.follower_count - a.follower_count);
}
