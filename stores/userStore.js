export default class UserStore {
  constructor(rootStore) {
      this.rootStore = rootStore;
  }

  getCrags(user) {
      // access cragstore through the root store
      return this.rootStore.cragtore.crags.filter((crag) => crag);
  }
}
