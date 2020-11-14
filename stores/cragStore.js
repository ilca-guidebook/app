import { observable, computed } from "mobx";

export default class ObservableCragStore {
  @observable crags = [{
    location: 'North',
    crags: [
      {
        name: "Beit Arieh",
        description: `Beit Aryeh-Ofarim (Hebrew: בֵּית אַרְיֵה-עֳפָרִים‎) is an Israeli settlement and local council in the northern West Bank. It is located 32 kilometers (20 mi) north of Jerusalem and 25 kilometers (16 mi) east of Tel Aviv near the Palestinian village al-Lubban al-Gharbi, 3.8 km kilometers east of the Green line. It is situated inside the Israeli West Bank barrier[2] on 8,500 dunams of land. In 2019 it had a population of 5,253.
      Israeli settlements in the West Bank are considered illegal under international law, but the Israeli government disputes this`,
        howToArrive: 'Beit Arye is an Israeli settlement in the occupied West Bank. As the crag (main wall) is within the fenced-off area of the settlement, you have to enter the settlement gates in order to reach it. If you leave a passport with the security guard he will give you a key to pass through the fence.',
        subCrags: [
          {
            name: "Main wall",
            description: 'Mostly Sport climbing',
            howToArrive: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam',
            Sectors: [
              {
                name: 'The Cave',
                description: 'all sport climbing',
                routes: [
                  {
                    name: 'Super Daddy',
                    grade: '6a',
                    length: '23',
                    bolts: 9,
                    history: 'Ran Shadmi & Nimrod Nachmias, 2010',
                    description: ''
                  },
                  {
                    name: 'Max From the Future',
                    grade: '6a+',
                    length: '23',
                    bolts: 9,
                    history: 'Alex Luriye, Guy Mor & Nimrod Nachmias, 2010',
                    stars: 2,
                    description: ''
                  },
                  {
                    name: 'Freedom to Climb',
                    grade: '6b+',
                    length: '23',
                    history: 'Alex Luriye, Guy Mor & Nimrod Nachmias, 2010',
                    stars: 2,
                    description: ''
                  },
                ]
              },
              {
                name: 'The Shelf',
                description: 'all sport climbing',
                routes: [
                  {
                    name: 'Judah & Samaria Express',
                    grade: '6a',
                    length: '17',
                    bolts: 9,
                    history: 'Noam Weiss, 2010',
                    description: ''
                  },
                  {
                    name: 'Hare Krishna',
                    grade: '6a+',
                    length: '14',
                    bolts: 6,
                    stars: 2,
                  },
                  {
                    name: 'Route #3',
                    grade: '6a',
                    length: '14',
                    bolts: 6,
                    stars: 1,
                    description: ''
                  },
                ]
              }
            ]
          },
          {
            name: "The boulder",
            description: 'Sport climbing and Top Roping',
            howToArrive: 'sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam',
            routes: [
              {
                name: 'Balance',
                grade: '6a+',
                length: '10',
                bolts: 4,
              },
              {
                name: 'Tendentious',
                grade: '6b+',
                length: '10',
                bolts: 4,
                history: 'Adi Boyango, 1993',
              },
              {
                name: 'Route #3',
                grade: '6c+',
                length: '10',
                bolts: 2,
              },
              {
                name: 'The Holes',
                grade: '5c',
                length: '10',
                bolts: 2,
              },
              {
                name: 'The Clown',
                grade: '5c',
                length: '10',
                bolts: 3,
                history: 'Tal Azulay, 1993',

              },
            ]
          }
        ]
      }
    ]
  }, {
    location: 'Center',
    crags: []
  }, {
    location: 'South',
    crags: []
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
