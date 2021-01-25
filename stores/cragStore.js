import { observable, computed } from "mobx";

import beitArya from '../data/beitArye.json'
import beitOren from '../data/beitOren.json'
import gita from '../data/gitaEast.json'
import nahalTamar from '../data/NahalTamar.json'
import yonim from '../data/yonim.json'
import zanuah from '../data/Zanuah.json'

export default class ObservableCragStore {
  @observable crags = [{
    location: 'North',
    crags: [
      gita,
      yonim,
      beitOren
    ]
  }, {
    location: 'Center',
    crags: [beitArya]
  }, {
    location: 'South',
    crags: [
      nahalTamar,
      zanuah
    ]
  }]

  constructor(rootStore) {
    this.rootStore = rootStore;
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
