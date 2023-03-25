import { makeAutoObservable, runInAction } from 'mobx';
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
  id: string;
  name: string;
  shadeHours?: string;
  facingDirection?: string;
  description?: string;
  sectorImage?: string;
  routesData: { [key: string]: any };
  climbingRoutes: IClimbingRoute[];
  boulderProblems: IBoulderProblems[];
}

export interface ICrag {
  id: string;
  sectors: ISector[];
  name: string;
  location: {
    wazeLink?: string;
    lat?: string;
    lon?: string;
  };
  area?: string;
  approach: string;
  cragFeatures: {
    rockType?: string;
    routesLength?: string;
    season?: string;
    shade?: string;
    cellularCoverage?: string;
  };
  coverImage: string;
  galleryImages: Array<{ thumbnail: string; fullSize: string }>;
}

class ObservableCragStore {
  crags: ICrag[] = [];

  offlineCrags: ICrag[] = [];

  selectedCragId = null;

  selectedSectorId = null;

  constructor() {
    makeAutoObservable(this);
  }

  init = async () => {
    await this.fetchCrags();
    await this.loadCragsFromStorage();
  };

  setSelectedCragId = (id: string) => {
    this.selectedCragId = id;
  };

  setSelectedSectorId = (id: string) => {
    this.selectedSectorId = id;
  };

  getCrags() {
    return globalStore.isOfflineMode ? this.offlineCrags : this.crags;
  }

  get currentCrag() {
    return this.getCrags().find(({ id }) => id === this.selectedCragId);
  }

  get cragSectors() {
    return this.currentCrag.sectors;
  }

  get currentSector() {
    return this.currentCrag.sectors.find(({ id }) => id === this.selectedSectorId);
  }

  get cragsByLocation() {
    const locations = {};

    this.getCrags().forEach((crag) => {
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

  get isCragDownloaded() {
    return this.offlineCrags.find(({ id }) => id === this.selectedCragId);
  }

  fetchCrags = async () => {
    const data = await getCrags();

    this.crags = data;
  };

  loadCragsFromStorage = async () => {
    const keys = await AsyncStorage.getAllKeys();

    const cragsKeys = keys.filter((value) => value.startsWith('crag.'));

    const crags = (await AsyncStorage.multiGet(cragsKeys)).flatMap(([key, value]) => JSON.parse(value));

    runInAction(() => {
      this.offlineCrags = crags;
    });
  };
}

const cragStore = new ObservableCragStore();
export default cragStore;
