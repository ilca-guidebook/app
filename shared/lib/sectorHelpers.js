import { toJS } from 'mobx';
import { ROUTE_TYPES } from './routeTypes';

const START_GRADE = 4;
const END_GRADE = 9;

export const GRADE_COLORS = {
    4: '#656954',
    5: '#B6C4B3',
    6: '#E1D3B6',
    7: '#D66D50',
    8: '#B2581A',
    9: '#6E3730',
};

export function gradeColor(routeGrade) {
    return GRADE_COLORS[parseInt(routeGrade, 10)];
}

// sector grades batched by number (4, 5, 6 ...)
export function sectorGrades(sectors) {
    const gradesCount = {
        4: 0,
        5: 0,
        6: 0,
        7: 0,
        8: 0,
        9: 0,
    };

    if (sectors) {
        sectors.forEach((sector) => {
            sector.routes.forEach((route) => {
                if (route.metaData.grade) {
                    const gradeInt = parseInt(route.metaData.grade, 10);
                    gradesCount[gradeInt] = gradesCount[gradeInt] ? gradesCount[gradeInt] + 1 : 1;
                }
            });
        });
    }
    return gradesCount;
}

// sector grades by number + letter (4, 5a, 5b, 5c, ...)
export function sectorGradesDetailed(sectors, type) {
    const gradesCount = {
        4: 0,
        '5a': 0,
        '5b': 0,
        '5c': 0,
        '6a': 0,
        '6b': 0,
        '6c': 0,
        '7a': 0,
        '7b': 0,
        '7c': 0,
        '8a': 0,
        '8b': 0,
        '8c': 0,
        '9a': 0,
    };

    if (sectors) {
        sectors.forEach((sector) => {
            sector.routes.forEach((route) => {
                if (!route.metaData.grade) {
                    console.log('invalid route grade on route: ', toJS(route));
                } else if (!route.metaData.routeType || !ROUTE_TYPES[route.metaData.routeType]) {
                    console.log('invalid route type: ', toJS(route));
                } else if (route.metaData.routeType === type) {
                    // remove + and - signs
                    const grade = route.metaData.grade.replace(/\+|\-/, '');
                    gradesCount[grade] = gradesCount[grade] ? gradesCount[grade] + 1 : 1;
                }
            });
        });
    }
    return gradesCount;
}

export function maxGradeCount(gradesCount) {
    return Math.max(...Object.values(gradesCount));
}
