import { MeiosisCell } from 'meiosis-setup/types';
import { State } from '../types';

export const actions = {
  increment: (cell: MeiosisCell<State>, amount: number) =>
    cell.update({ value: (x) => x + amount }),

  onLogin: (cell: MeiosisCell<State>, loggedInUser: string): void => {
    cell.update({ loggedInUser, page: 'data1' });
  }
};
