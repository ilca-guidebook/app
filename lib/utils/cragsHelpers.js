const addLocationToCrags = (data) => {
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

    return crags;
};
