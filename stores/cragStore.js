import { observable, computed } from "mobx";

export default class ObservableCragStore {
  @observable crags = [
    {
      name: "Beit Arieh",
      description: `Beit Aryeh-Ofarim (Hebrew: בֵּית אַרְיֵה-עֳפָרִים‎) is an Israeli settlement and local council in the northern West Bank. It is located 32 kilometers (20 mi) north of Jerusalem and 25 kilometers (16 mi) east of Tel Aviv near the Palestinian village al-Lubban al-Gharbi, 3.8 km kilometers east of the Green line. It is situated inside the Israeli West Bank barrier[2] on 8,500 dunams of land. In 2019 it had a population of 5,253.
      Israeli settlements in the West Bank are considered illegal under international law, but the Israeli government disputes this`
    }, 
    {
      name: "Hamatzok Haneelam",
      description: 'some description'
    },
    {
      name: "Ein Fara",
      description: 'some description'
    }
  ];
  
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
