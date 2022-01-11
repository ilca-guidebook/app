import { makeAutoObservable } from 'mobx';

import { getCrags } from '../lib/api/crags';

class ObservableCragStore {
    crags = [];

    constructor() {
        makeAutoObservable(this);
    }

    setCrags = (data) => {
        this.crags = data;
    };

    fetchCrags = async () => {
        const data = await getCrags();

        const locations = {};
        data.forEach((crag) => {
            if (locations[crag.area]) {
                locations[crag.area].push(crag);
            } else {
                locations[crag.area] = [crag];
            }
        });
    
        const crags = Object.entries(locations).map(([location, cragsList]) => ({
            location,
            crags: cragsList,
        }));
    
        this.setCrags(crags);
    };
}

const cragStore = new ObservableCragStore();
export default cragStore;
