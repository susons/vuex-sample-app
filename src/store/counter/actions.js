export default {
  async increment(context) {
    setTimeout(() => {
      context.commit('increase', { value: 10 });
    }, 200);
  },
  async increase(context) {
    context.commit('increment', 10);
  },
};
