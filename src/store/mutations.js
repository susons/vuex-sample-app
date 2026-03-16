export default {
  logIn(state) {
    console.log('click?');
    state.isLoggedIn = true;
  },
  logOut(state) {
    state.isLoggedIn = false;
  },
};
