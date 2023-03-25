import { makeAutoObservable } from 'mobx';

interface IUser {
  id?: string;
}

class ObservableUserStore {
  user: IUser = {};

  constructor() {
    makeAutoObservable(this);
  }

  setUser = (data) => {
    this.user = data;
  };
}

const userStore = new ObservableUserStore();
export default userStore;
