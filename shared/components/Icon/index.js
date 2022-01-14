import React from 'react';
import { createIconSetFromIcoMoon } from '@expo/vector-icons';

import iconMap from '../../../assets/icons/selection.json';

const IconCreator = createIconSetFromIcoMoon(
    iconMap,
    'IcoMoon',
    'icomoon.ttf',
);

const Icon = (props) => {
    const { size = 24, color, name } = props;

    return <IconCreator size={size} name={name} color={color} />;
}

export default Icon;
