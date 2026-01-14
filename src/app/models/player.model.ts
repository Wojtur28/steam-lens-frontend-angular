import { SteamPlayerResponse } from './api-responses.model';

export interface SteamPlayer {
  steamId: string;
  personaName: string;
  profileUrl: string;
  avatar: string;
  avatarMedium: string;
  avatarFull: string;
  personaState: PersonaState;
  realName?: string;
  countryCode?: string;
  lastLogoff?: Date;
  timeCreated?: Date;
}

export enum PersonaState {
  Offline = 0,
  Online = 1,
  Busy = 2,
  Away = 3,
  Snooze = 4,
  LookingToTrade = 5,
  LookingToPlay = 6
}

export function getPersonaStateLabel(state: PersonaState): string {
  const labels: Record<PersonaState, string> = {
    [PersonaState.Offline]: 'Offline',
    [PersonaState.Online]: 'Online',
    [PersonaState.Busy]: 'Busy',
    [PersonaState.Away]: 'Away',
    [PersonaState.Snooze]: 'Snooze',
    [PersonaState.LookingToTrade]: 'Looking to Trade',
    [PersonaState.LookingToPlay]: 'Looking to Play'
  };
  return labels[state] ?? 'Unknown';
}

export function mapPlayerFromResponse(response: SteamPlayerResponse): SteamPlayer {
  return {
    steamId: response.steamid,
    personaName: response.personaname,
    profileUrl: response.profileurl,
    avatar: response.avatar,
    avatarMedium: response.avatarmedium,
    avatarFull: response.avatarfull,
    personaState: response.personastate as PersonaState,
    realName: response.realname,
    countryCode: response.loccountrycode,
    lastLogoff: response.lastlogoff
      ? new Date(response.lastlogoff * 1000)
      : undefined,
    timeCreated: response.timecreated
      ? new Date(response.timecreated * 1000)
      : undefined
  };
}
