import { meiosisSetup } from 'meiosis-setup';
import { MeiosisCell, MeiosisViewComponent } from 'meiosis-setup/types';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { State } from './types';
import { app } from './app';

const cells = meiosisSetup<State>({ app });

// vv Only for using Meiosis Tracer in development.
import meiosisTracer from 'meiosis-tracer';
meiosisTracer({ selector: '#tracer', rows: 25, streams: [cells] });
// ^^ Only for using Meiosis Tracer in development.

const root = createRoot(document.getElementById('app') as HTMLElement);
cells.map((cell) => {
  root.render(app.view(cell));
});
