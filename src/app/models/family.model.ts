import { FamilyMemberResponse, FamilyGroupDetailsResponse } from './api-responses.model';
import { SteamPlayer } from './player.model';

export interface Family {
  familyGroupId: string;
  name: string;
  members: FamilyMember[];
  freeSpots: number;
  country: string;
}

export interface FamilyMember {
  steamId: string;
  role: FamilyRole;
  timeJoined: Date;
  cooldownSecondsRemaining: number;
  player?: SteamPlayer;
}

export type FamilyRole = 'owner' | 'adult' | 'child' | 'unknown';

export function mapRoleFromNumber(role: number): FamilyRole {
  switch (role) {
    case 1:
      return 'owner';
    case 2:
      return 'adult';
    case 3:
      return 'child';
    default:
      return 'unknown';
  }
}

export function getRoleLabel(role: FamilyRole): string {
  const labels: Record<FamilyRole, string> = {
    owner: 'Owner',
    adult: 'Adult',
    child: 'Child',
    unknown: 'Unknown'
  };
  return labels[role];
}

export function mapFamilyMemberFromResponse(response: FamilyMemberResponse): FamilyMember {
  return {
    steamId: response.steamid,
    role: mapRoleFromNumber(response.role),
    timeJoined: new Date(response.time_joined * 1000),
    cooldownSecondsRemaining: response.cooldown_seconds_remaining
  };
}

export function mapFamilyFromResponse(
  familyGroupId: string,
  response: FamilyGroupDetailsResponse
): Family {
  return {
    familyGroupId,
    name: response.name,
    members: response.members.map(mapFamilyMemberFromResponse),
    freeSpots: response.free_spots,
    country: response.country
  };
}
