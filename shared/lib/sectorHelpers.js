export function sectorGrades(sectors) {
  const gradesCount = { 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
  if (sectors) {
    sectors.forEach(sector => {
      sector.routes.forEach(route => {
        const gradeInt = parseInt(route.grade, 10);
        gradesCount[gradeInt] = gradesCount[gradeInt] ? gradesCount[gradeInt] + 1 : 1;
      });
    });
  }
  return gradesCount;
}
