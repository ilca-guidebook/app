import { makeAutoObservable } from 'mobx';

class ObservableGlobalStore {
  isOfflineMode: boolean = false;

  constructor() {
    makeAutoObservable(this);
  }

  setIsOfflineMode = (status: boolean) => {
    this.isOfflineMode = status;
  };
}

const globalStore = new ObservableGlobalStore();
export default globalStore;
