// Generic API Response wrappers
export interface SuccessResponse<T> {
  success: boolean;
  data: T;
}

export interface PagedResponse<T> {
  success: boolean;
  data: T;
  meta: PaginationMeta;
}

export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalPages: number;
  totalItems: number;
}

export interface ErrorResponse {
  success: false;
  error: ApiError;
}

export interface ApiError {
  status: string;
  message: string;
  details?: Record<string, string[]>;
}

// Dashboard Statistics Response
export interface DashboardStatisticResponse {
  total_last_2weeks_playtime: TotalLastTwoWeeksPlaytime;
  number_of_recent_played_games: number;
  recent_played_games: RecentPlayedGame[];
}

export interface TotalLastTwoWeeksPlaytime {
  total_last_2weeks_playtime_hours: number;
  total_last_2weeks_playtime_minutes: number;
}

export interface RecentPlayedGame {
  name: string;
  imgIconUrl: string;
  playtimeForeverHours: number;
  playtimeForeverMinutes: number;
  playtime2WeeksHours: number;
  playtime2WeeksMinutes: number;
}

// Game Response
export interface GameResponse {
  appid: number;
  name: string;
  playtime_forever: number;
  img_icon_url: string;
  has_community_visible_stats: boolean;
  playtime_windows_forever: number;
  playtime_mac_forever: number;
  playtime_linux_forever: number;
  playtime_deck_forever: number;
  rtime_last_played: number;
  capsule_filename: string;
  has_workshop: boolean;
  has_market: boolean;
  has_dlc: boolean;
  playtime_disconnected: number;
  playtime_2weeks?: number;
}

// Player Summaries Response
export interface SteamPlayerSummariesResponse {
  response: {
    players: SteamPlayerResponse[];
  };
}

export interface SteamPlayerResponse {
  steamid: string;
  communityvisibilitystate: number;
  profilestate: number;
  personaname: string;
  profileurl: string;
  avatar: string;
  avatarmedium: string;
  avatarfull: string;
  avatarhash: string;
  lastlogoff?: number;
  personastate: number;
  realname?: string;
  primaryclanid?: string;
  timecreated?: number;
  personastateflags?: number;
  loccountrycode?: string;
}

// Family Group Response
export interface FamilyGroupForUserResponse {
  family_groupid: string;
}

export interface FamilyGroupDetailsResponse {
  name: string;
  members: FamilyMemberResponse[];
  free_spots: number;
  country: string;
  slot_cooldown_remaining_seconds: number;
  slot_cooldown_overrides: number;
}

export interface FamilyMemberResponse {
  steamid: string;
  role: number;
  time_joined: number;
  cooldown_seconds_remaining: number;
}

// Async Request Responses
export interface AsyncRequestAcceptedResponse {
  requestId: string;
  message: string;
  statusUrl: string;
}

export type RequestStatus = 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';

export interface AsyncRequestStatusResponse {
  requestId: string;
  status: RequestStatus;
  result?: SharedLibraryPriceResponse;
  errorMessage?: string;
  createdAt: string;
  updatedAt: string;
}

// Shared Library Response
export interface SharedLibraryPriceResponse {
  games: PagedResponse<GamePriceInfo[]>;
  owners: OwnerGameValue[];
  totalValue: number;
  totalGames: number;
}

export interface GamePriceInfo {
  appId: number;
  name: string;
  headerImage: string;
  price: number;
  ownerSteamIds: string[];
}

export interface OwnerGameValue {
  steamId: string;
  name: string;
  avatarUrl: string;
  totalValue: number;
  gameCount: number;
}
