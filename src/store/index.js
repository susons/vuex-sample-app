import { createStore } from 'vuex';
import mutations from './mutations';
import actions from './actions';
import getters from './getters';
import counter from './counter';

export const store = createStore({
  modules: {
    counter,
  },
  state() {
    return {
      isLoggedIn: false,
    };
  },
  mutations,
  getters,
  actions,
});
