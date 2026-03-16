<template lang="">
  <div>
    <button @click="inc">Add 1</button>
  </div>
</template>
<script>
import { mapActions } from 'vuex';

export default {
  methods: {
    // ...mapActions(['increment']),
    ...mapActions('counter', { inc: 'increment' }),
  },
};
</script>
<style lang=""></style>
