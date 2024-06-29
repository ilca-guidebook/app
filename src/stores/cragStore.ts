import { makeAutoObservable, runInAction } from 'mobx';
import * as FileSystem from 'expo-file-system';

import { getCrags } from '@/lib/api/crags';
import globalStore from './globalStore';

export interface IClimbingRoute {
  // TODO
}

export interface IBoulderProblems {
  // TODO
}

export enum EArea {
  NORTH = 'North',
  CENTER = 'Center',
  SOUTH = 'South',
}

export enum ERoutesType {
  BOULDER = 'Boulder',
  TRAD = 'Trad',
  SPORT = 'Sport',
  MULTIPITCH = 'MultiPitch',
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
  area?: EArea;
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
  routesTypes: ERoutesType[];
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
    const ORDERED_AREAS = [EArea.NORTH, EArea.CENTER, EArea.SOUTH];

    const _cragsByArea = this.getCrags().reduce((acc, crag) => {
      if (acc[crag.area]) {
        acc[crag.area].push(crag);
      } else {
        acc[crag.area] = [crag];
      }

      return acc;
    }, {});

    return ORDERED_AREAS.map((location) => ({
      location,
      crags: _cragsByArea[location],
    }));
  }

  get isCragDownloaded() {
    return this.offlineCrags.find(({ id }) => id === this.selectedCragId);
  }

  fetchCrags = async () => {
    const data = await getCrags();

    this.crags = data;
  };

  loadCragsFromStorage = async () => {
    try {
      const cragsFiles = (await FileSystem.readDirectoryAsync(`${FileSystem.documentDirectory}`)).filter((value) =>
        value.startsWith('crag.')
      );

      const cragsPromises = cragsFiles.map(async (fileUri) => {
        return JSON.parse(await FileSystem.readAsStringAsync(`${FileSystem.documentDirectory}${fileUri}`));
      });

      const crags = await Promise.all(cragsPromises);

      runInAction(() => {
        this.offlineCrags = crags;
      });
    } catch (e) {
      console.log('nitzanDev loadCragsFromStorage', e);
    }
  };
}

const cragStore = new ObservableCragStore();
export default cragStore;
