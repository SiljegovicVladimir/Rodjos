export type GameStage = 'intro' | 'minecraft' | 'bicycle' | 'brawl' | 'invite';

export interface RSVP {
  id: string;
  name: string;
  coming: boolean;
  favoriteMotif: 'minecraft' | 'brawl' | 'chess' | 'bicycle';
  comment: string;
  timestamp: string;
}
