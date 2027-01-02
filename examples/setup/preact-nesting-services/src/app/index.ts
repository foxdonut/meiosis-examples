import { MeiosisViewComponent } from 'meiosis-setup/types';
import { State } from '../types';
import { data } from './data';
import { home } from './home';
import { login } from './login';
import { pageService } from './services';
import { view } from './view';

export const app: MeiosisViewComponent<State> = {
  initial: {
    page: 'home',
    value: 22
  },
  services: [pageService],
  nested: {
    home,
    login,
    data1: data,
    data2: data
  },
  view
};
