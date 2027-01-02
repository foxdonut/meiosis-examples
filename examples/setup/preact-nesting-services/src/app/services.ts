import { Service } from 'meiosis-setup/types';
import { Page, State } from '../types';

const pages = ['home', 'login', 'data1', 'data2'];

export const pageService: Service<State> = {
  onchange: (state) => state.page,
  run: (cell) => {
    const pagePatch = pages.reduce((result, page) => {
      result[page] = { active: cell.state.page === page };
      return result;
    }, {} as Record<string, Page>);
    cell.update(pagePatch);
  }
};
