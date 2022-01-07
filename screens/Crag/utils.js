import { ROUTE_TYPES } from '../../shared/lib/routeTypes';

export const getFeatureTitleByKey = (key) => {
    switch (key) {
        case 'rockType':
            return 'Rock';
        case 'routesLength':
            return 'Routes Length';
        case 'season':
            return 'Season';
        case 'shade':
            return 'Shade';
        case 'cellularCoverage':
            return 'Cellular Coverage';
        default:
            return null;
    }
}

export const getRoutesQuantity = (sectors) => {
    let trad = 0;
    let sport = 0;
    let boulder = 0;

    sectors.forEach((sector) => {
        sector.climbingRoutes.forEach(({ routeType }) => {
            if (routeType === ROUTE_TYPES.Trad) {
                trad++;
            } else if (routeType === ROUTE_TYPES.Boulder) {
                boulder++;
            } else {
                sport++;
            }
        });

        boulder += sector.boulderProblems.length;
    });

    const quantities = [];
    
    if (sport) {
        quantities.push(`${sport} Sport`);
    }
    if (trad) {
        quantities.push(`${trad} Trad`);
    }
    if (boulder) {
        quantities.push(`${boulder} Boulder`);
    }

    return quantities.join(', ');
};