import { MeiosisCell } from 'meiosis-setup/types';
import { State } from '../types';
import { actions } from './actions';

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
    <div className="mb-2">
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
  </div>
);
