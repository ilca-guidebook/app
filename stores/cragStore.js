import { makeAutoObservable } from 'mobx';

import { getCrags } from '../lib/api/crags';

class ObservableCragStore {
    crags = [];

    selectedCragId = null;

    selectedSectorId = null;

    constructor() {
        makeAutoObservable(this);
    }

    setCrags = (data) => {
        this.crags = data;
    };

    setSelectedCragId = (id) => {
        this.selectedCragId = id;
    };

    setSelectedSectorId = (id) => {
        this.selectedSectorId = id;
    };

    get currentCrag() {
        return this.crags.find(({ id }) => id === this.selectedCragId);
    }

    get cragSectors() {
        return this.currentCrag.sectors;
    }

    get currentSector() {
        return this.currentCrag.sectors.find(({ id }) => id === this.selectedSectorId);
    }

    get cragsByLocation() {
        const locations = {};

        this.crags.forEach((crag) => {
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

        return crags;
    }

    fetchCrags = async () => {
        const data = await getCrags();

        this.setCrags(data);
    };
}

const cragStore = new ObservableCragStore();
export default cragStore;
