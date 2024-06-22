import { makeAutoObservable } from 'mobx';

interface IUser {
  id?: string;
}

class ObservableUserStore {
  user: IUser = {};

  pushToken: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  setUser = (data) => {
    this.user = data;
  };

  setPushToken = (pushToken: string) => {
    this.pushToken = pushToken;
  };
}

const userStore = new ObservableUserStore();
export default userStore;
