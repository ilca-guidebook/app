import UserStore from './userStore'
import CragStore from './cragStore'

export default class RootStore {
    constructor() {
        this.userStore = new UserStore(this);
        this.cragStore = new CragStore(this);
    }
}