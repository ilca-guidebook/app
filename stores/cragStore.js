import { observable, computed } from 'mobx';
import { getCrags } from '../screens/Crags/api';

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
export default class ObservableCragStore {
    @observable crags = [];

    constructor(rootStore) {
        this.rootStore = rootStore;
        this.getData();
    }

    async getData() {
        const data = await getCrags();
        const locations = {};
        data.forEach((crag) => {
            if (locations[crag.location.area]) {
                locations[crag.location.area].push(crag);
            } else {
                locations[crag.location.area] = [crag];
            }
        });

        const crags = Object.entries(locations).map(([location, crags]) => ({
            location,
            crags,
        }));

        this.crags = crags;
    }

    @computed get report() {
        if (this.crags.length === 0) return '<none>';
        const nextcrag = this.crags.find((crag) => crag.completed === false);
        return (
            `Next crag: "${nextcrag ? nextcrag.task : '<none>'}". ` +
            `Progress: ${this.completedcragsCount}/${this.crags.length}`
        );
    }

    addcrag(cragName) {
        this.crags.push(cragName);
    }
}
