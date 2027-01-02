import { MeiosisCell } from 'meiosis-setup/types';
import { PageKey, State } from '../types';
import { actions } from './actions';

const views: Record<PageKey, (cell: MeiosisCell<State>) => any> = {
  home: (cell) => cell.nested.home.view(cell),
  login: (cell) => cell.nested.login.view(cell,
    (loggedInUser: string) => actions.onLogin(cell, loggedInUser)),
  data1: (cell) => cell.nested.data1.view(cell, cell.state.loggedInUser),
  data2: (cell) => cell.nested.data2.view(cell, cell.state.loggedInUser)
};

export const view = (cell: MeiosisCell<State>) => (
  <div>
    <div style={{ marginTop: '0.8rem' }}>Temperature: {cell.state.value}&deg;C</div>
    <div>
      <button className="btn btn-primary me-1" onClick={() => actions.increment(cell, 1)}>
        Increment
      </button>
      <button className="btn btn-primary me-1" onClick={() => actions.increment(cell, -1)}>
        Decrement
      </button>
    </div>
    <div className="mt-2 mb-2">
      <a href="#" onClick={(evt) => {
        evt.preventDefault();
        cell.update({ page: 'home' });
      }}>Home</a>
      <span> | </span>
      <a href="#" onClick={(evt) => {
        evt.preventDefault();
        cell.update({ page: 'login' });
      }}>Login</a>
      <span> | </span>
      <a href="#" onClick={(evt) => {
        evt.preventDefault();
        cell.update({ page: 'data1' });
      }}>Data 1</a>
      <span> | </span>
      <a href="#" onClick={(evt) => {
        evt.preventDefault();
        cell.update({ page: 'data2' });
      }}>Data 2</a>
    </div>
    {views[cell.state.page](cell)}
    <pre className="mt-2">{JSON.stringify(cell.state, null, 2)}</pre>
  </div>
);
