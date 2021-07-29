import { makeAutoObservable } from 'mobx';

// in case we'd want to work locally with no server the local crags data can be used instead of the api request:

// import beitArya from "../data/beitArye.json";
// import beitOren from "../data/beitOren.json";
// import gita from "../data/gitaEast.json";
// import nahalTamar from "../data/NahalTamar.json";
// import yonim from "../data/yonim.json";
// import zanuah from "../data/Zanuah.json";

// const localCragsData = [
//   {
//     location: "North",
//     crags: [gita, yonim, beitOren]
//   },
//   {
//     location: "Center",
//     crags: [beitArya]
//   },
//   {
//     location: "South",
//     crags: [nahalTamar, zanuah]
//   }
// ];
class ObservableCragStore {
    crags = [];

    constructor() {
        makeAutoObservable(this);
    }

    setCrags = (data) => {
        this.crags = data;
    };
}

const cragStore = new ObservableCragStore();
export default cragStore;
