import { makeAutoObservable } from 'mobx';

class ObservableGlobalStore {
  hasUpdateAvailable = false;

  updateUrl: string | null = null;

  isOfflineMode = false;

  constructor() {
    makeAutoObservable(this);
  }

  setHasUpdateAvailable = (newValue) => {
    this.hasUpdateAvailable = newValue;
  };

  setUpdateUrl = (url) => {
    this.updateUrl = url;
  };

  setIsOfflineMode = (status: boolean) => {
    this.isOfflineMode = status;
  };
}

const globalStore = new ObservableGlobalStore();
export default globalStore;
