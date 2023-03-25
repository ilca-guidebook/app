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
};

export const isUrl = (value: string): boolean => {
  if (!value) {
    return false;
  }

  return value.startsWith('http://') || value.startsWith('https://');
};
