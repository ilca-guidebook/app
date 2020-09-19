import UserStore from './userStore'
import TodoStore from './todoStore'

export default class RootStore {
  constructor() {
      this.userStore = new UserStore(this)
      this.todoStore = new TodoStore(this)
  }
}