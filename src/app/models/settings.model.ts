export interface UserSettings {
  steamId: string;
  accessToken: string;
  apiKey: string;
}

export const EMPTY_SETTINGS: UserSettings = {
  steamId: '',
  accessToken: '',
  apiKey: ''
};
