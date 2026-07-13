import type { DrinkConfig, DrinkType } from './types';

export const DRINKS: Record<DrinkType, DrinkConfig> = {
  espresso: { id: 'espresso', name: 'Espresso shot', caffeineMg: 63 },
  drip: { id: 'drip', name: 'Drip coffee (12 oz)', caffeineMg: 120 },
  energy_drink: { id: 'energy_drink', name: 'Energy drink (8 oz)', caffeineMg: 80 },
  black_tea: { id: 'black_tea', name: 'Black tea (8 oz)', caffeineMg: 47 },
  soda: { id: 'soda', name: 'Soda (12 oz cola)', caffeineMg: 34 },
};

export const DRINK_LIST = Object.values(DRINKS);
