import { makeAutoObservable } from 'mobx';

class ObservableGlobalStore {
    hasUpdateAvailable = false;

    updateUrl = null;

    constructor() {
        makeAutoObservable(this);
    }

    setHasUpdateAvailable = (newValue) => {
        this.hasUpdateAvailable = newValue;
    };
    
    setUpdateUrl = (url) => {
        this.updateUrl = url;
    };
}

const globalStore = new ObservableGlobalStore();
export default globalStore;
