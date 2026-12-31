import { meiosisSetup } from 'meiosis-setup';
import m from 'mithril';

import { app } from './app';

const cells = meiosisSetup({ app });

// vv Only for using Meiosis Tracer in development.
// Only for using Meiosis Tracer in development.
import meiosisTracer from 'meiosis-tracer';
meiosisTracer({ selector: '#tracer', rows: 25, streams: [cells] });
// ^^ Only for using Meiosis Tracer in development.

m.mount(document.getElementById('app'), {
  view: () => app.view(cells())
});

cells.map(() => m.redraw());
