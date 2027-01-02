import { meiosisSetup } from 'meiosis-setup';
import { render } from 'preact';
import { State } from './types';
import { app } from './app';

const cells = meiosisSetup<State>({ app });

const element = document.getElementById('app') as HTMLElement;
cells.map((cell) => {
  render(app.view(cell), element);
});
