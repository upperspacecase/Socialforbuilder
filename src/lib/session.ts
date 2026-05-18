import { findMockUser } from "./mock";
import { getPersona, getState } from "./state";

export type CurrentUser = {
  username: string;
  display_name: string | null;
  bio: string | null;
  website: string | null;
  isCustom: boolean;
};

export function getCurrentUser(): CurrentUser | null {
  const persona = getPersona();
  if (!persona) return null;
  const mock = findMockUser(persona);
  const profile = getState().profile;
  if (mock) {
    return {
      username: mock.username,
      display_name: profile?.display_name ?? mock.display_name,
      bio: profile?.bio ?? mock.bio,
      website: profile?.website ?? mock.website,
      isCustom: false,
    };
  }
  return {
    username: persona,
    display_name: profile?.display_name ?? null,
    bio: profile?.bio ?? null,
    website: profile?.website ?? null,
    isCustom: true,
  };
}
