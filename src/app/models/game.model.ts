import { GameResponse } from './api-responses.model';

export interface Game {
  appId: number;
  name: string;
  playtimeForever: number;
  playtime2Weeks?: number;
  iconUrl: string;
  headerImageUrl: string;
  lastPlayed?: Date;
  playtimeWindows: number;
  playtimeMac: number;
  playtimeLinux: number;
  playtimeDeck: number;
}

export function mapGameFromResponse(response: GameResponse): Game {
  return {
    appId: response.appid,
    name: response.name,
    playtimeForever: response.playtime_forever,
    playtime2Weeks: response.playtime_2weeks,
    iconUrl: response.img_icon_url
      ? `https://media.steampowered.com/steamcommunity/public/images/apps/${response.appid}/${response.img_icon_url}.jpg`
      : '',
    headerImageUrl: `https://cdn.cloudflare.steamstatic.com/steam/apps/${response.appid}/header.jpg`,
    lastPlayed: response.rtime_last_played
      ? new Date(response.rtime_last_played * 1000)
      : undefined,
    playtimeWindows: response.playtime_windows_forever,
    playtimeMac: response.playtime_mac_forever,
    playtimeLinux: response.playtime_linux_forever,
    playtimeDeck: response.playtime_deck_forever
  };
}
