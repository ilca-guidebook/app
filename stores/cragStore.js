import { observable, computed } from "mobx";

export default class ObservableCragStore {
  @observable crags = ["Beit Arieh", "Hamatzok Haneelam", "Ein Fara"];
  
  constructor(rootStore) {
    this.rootStore = rootStore
}

  @computed get report() {
    if (this.crags.length === 0) return "<none>";
    const nextcrag = this.crags.find((crag) => crag.completed === false);
    return (
      `Next crag: "${nextcrag ? nextcrag.task : "<none>"}". ` +
      `Progress: ${this.completedcragsCount}/${this.crags.length}`
    );
  }

  addcrag(cragName) {
    this.crags.push(cragName);
  }
}
