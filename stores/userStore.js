import { makeAutoObservable } from 'mobx';

class ObservableUserStore {
    user = {};

    constructor() {
        makeAutoObservable(this);
    }

    setUser = (data) => {
        this.user = data;
    };
}

const userStore = new ObservableUserStore();
export default userStore;
