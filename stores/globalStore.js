import { makeAutoObservable } from 'mobx';

class ObservableGlobalStore {
    hasUpdateAvailable = false;

    constructor() {
        makeAutoObservable(this);
    }

    setHasUpdateAvailable = (newValue) => {
        this.hasUpdateAvailable = newValue;
    };
}

const globalStore = new ObservableGlobalStore();
export default globalStore;
