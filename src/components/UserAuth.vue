<template lang="html">
  <div>
    <button @click="logIn" v-if="!loggedIn">Log in</button>
    <button @click="logOut" v-if="loggedIn">Log out</button>
  </div>
</template>
<script>
import { mapActions, mapGetters } from 'vuex';

export default {
  methods: {
    ...mapActions(['logIn', 'logOut']),
  },
  computed: {
    ...mapGetters(['loggedIn']),
  },
};
</script>
<style lang=""></style>
