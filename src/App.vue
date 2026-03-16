<template>
  <base-container title="Vuex" v-if="loggedIn">
    <Counter />
    <ChangeCounter></ChangeCounter>
    <button @click="AddTen">Add 10</button>
    <FavoriteValue />
  </base-container>

  <base-container title="Auth"> <UserAuth></UserAuth></base-container>
</template>

<script>
import { mapGetters } from 'vuex/dist/vuex.cjs.js';
import BaseContainer from './components/BaseContainer.vue';
import ChangeCounter from './components/ChangeCounter.vue';
import Counter from './components/Counter.vue';
import FavoriteValue from './components/FavoriteValue.vue';
import UserAuth from './components/UserAuth.vue';

export default {
  components: {
    BaseContainer,
    ChangeCounter,
    FavoriteValue,
    UserAuth,
    Counter,
  },
  methods: {
    AddTen() {
      // this.$store.commit('increase', { value: 10 });
      this.$store.dispatch({
        type: 'counter/increment',
        value: 10,
      });
    },
  },
  computed: {
    ...mapGetters(['loggedIn']),
  },
};
</script>

<style>
* {
  box-sizing: border-box;
}

html {
  font-family: sans-serif;
}

body {
  margin: 0;
}
</style>
