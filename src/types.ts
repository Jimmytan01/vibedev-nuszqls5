export type DrinkType = 'espresso' | 'drip' | 'energy_drink' | 'black_tea' | 'soda';

export interface DrinkConfig {
  id: DrinkType;
  name: string;
  caffeineMg: number;
}

export interface DrinkLogEntry {
  id: string; // unique ID for deletion
  type: DrinkType;
  quantity: number;
  consumedAt: number; // timestamp in milliseconds
}
