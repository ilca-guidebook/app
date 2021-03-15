import { createIconSetFromIcoMoon } from '@expo/vector-icons';

import iconMap from '../../assets/icons/selection.json';

const Icon = createIconSetFromIcoMoon(
    iconMap,
    'IcoMoon',
    'icomoon.ttf',
);

export default Icon;
