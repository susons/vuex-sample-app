import { createStore } from 'vuex';

const counterModule = {
  namespaced: true,
  state() {
    return {
      counter: 0,
    };
  },
  mutations: {
    increment(state) {
      state.counter = state.counter + 1;
    },
    increase(state, payload) {
      console.log('state: ', state);
      state.counter = state.counter + payload.value;
    },
  },
  actions: {
    async increment(context) {
      setTimeout(() => {
        context.commit('increase', { value: 10 });
      }, 2000);
    },
    async increase(context) {
      setTimeout(() => {
        context.commit('increment', 10);
      }, 1000);
    },
    login() {},
  },
  getters: {
    testAuth(state, getters, rootState, rootGetters) {
      console.log(state, getters, rootState, rootGetters);
    },
    finalCounter(state) {
      return state.counter * 2;
    },
    normalizedCounter(_, getters) {
      if (getters.finalCounter < 0) return 0;
      if (getters.finalCounter > 100) return 100;

      return getters.finalCounter;
    },
  },
};

export const store = createStore({
  modules: {
    counter: counterModule,
  },
  state() {
    return {
      isLoggedIn: false,
    };
  },
  mutations: {
    logIn(state) {
      console.log('click?');
      state.isLoggedIn = true;
    },
    logOut(state) {
      state.isLoggedIn = false;
    },
  },
  getters: {
    loggedIn(state) {
      return state.isLoggedIn;
    },
  },
  actions: {
    logIn(context) {
      context.commit('logIn');
    },
    logOut(context) {
      context.commit('logOut');
    },
  },
});
