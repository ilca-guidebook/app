import { toJS } from 'mobx';
import { ROUTE_TYPES } from '../enums/routeTypes';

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
        sectors.forEach(({ climbingRoutes, boulderProblems }) => {
            [...climbingRoutes, ...boulderProblems].forEach((route) => {
                if (route.grade) {
                    const gradeInt = parseInt(route.grade, 10);

                    if (!Number.isNaN(gradeInt)) { // Could be "unknown"
                        gradesCount[gradeInt] = gradesCount[gradeInt] ? gradesCount[gradeInt] + 1 : 1;
                    }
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

    const availableGrades = Object.keys(gradesCount);

    if (sectors) {
        sectors.forEach(({ climbingRoutes, boulderProblems }) => {
            climbingRoutes.forEach((route) => {
                if (!route.grade) {
                    console.log('invalid route grade on route: ', toJS(route));
                } else if (!route.routeType || !ROUTE_TYPES[route.routeType]) {
                    console.log('invalid route type: ', toJS(route));
                } else if (route.routeType === type) {
                    // remove + and - signs
                    const grade = route.grade.replace(/\+|\-/, '');
                    gradesCount[grade] = gradesCount[grade] ? gradesCount[grade] + 1 : 1;
                }
            });

            if (ROUTE_TYPES.Boulder === type) {
                boulderProblems.forEach((route) => {
                    if (!route.grade) {
                        console.log('invalid route grade on route: ', toJS(route));
                    } else {
                        // remove + and - signs
                        const grade = route.grade.replace(/\+|\-/, '');

                        if (availableGrades.includes(grade)) { // grade could be "unknown"
                            gradesCount[grade] = gradesCount[grade] ? gradesCount[grade] + 1 : 1;
                        }
                    }
                });
            }
        });
    }
    return gradesCount;
}

export function maxGradeCount(gradesCount) {
    return Math.max(...Object.values(gradesCount));
}
