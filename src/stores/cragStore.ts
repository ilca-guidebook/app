import { makeAutoObservable } from 'mobx';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { getCrags } from '@/lib/api/crags';
import globalStore from './globalStore';

export interface IClimbingRoute {
  // TODO
}

export interface IBoulderProblems {
  // TODO
}

export interface ISector {
  name: string;
  shadeHours?: string;
  facingDirection?: string;
  description?: string;
  image?: string;
  routesData: { [key: string]: any };
  climbingRoutes: IClimbingRoute[];
  boulderProblems: IBoulderProblems[];
}

export interface ICrag {
  sectors: ISector[];
  name: string;
  location: {
    wazeLink?: string;
    lat?: string;
    lon?: string;
  };
  approach: string;
  cragFeatures: {
    rockType?: string;
    routesLength?: string;
    season?: string;
    shade?: string;
    cellularCoverage?: string;
  };
  coverImage: string;
  galleryImages: string[];
}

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

  loadCragsFromStorage = async () => {
    const keys = await AsyncStorage.getAllKeys();

    const cragsKeys = keys.filter((value) => value.startsWith('crag.'));

    const crags = (await AsyncStorage.multiGet(cragsKeys)).flatMap(([key, value]) => JSON.parse(value));

    this.setCrags(crags);
  };
}

const cragStore = new ObservableCragStore();
export default cragStore;
