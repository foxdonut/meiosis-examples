import { meiosisSetup } from 'meiosis-setup';
import { render } from 'preact';
import { State } from './types';
import { app } from './app';

const cells = meiosisSetup<State>({ app });

// vv Only for using Meiosis Tracer in development.
import meiosisTracer from 'meiosis-tracer';
meiosisTracer({ selector: '#tracer', rows: 25, streams: [cells] });
// ^^ Only for using Meiosis Tracer in development.

const element = document.getElementById('app') as HTMLElement;
cells.map((cell) => {
  render(app.view(cell), element);
});
