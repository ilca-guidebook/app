import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';

import Icon from '../../../shared/Icon';
import { RouteContainer, RouteName, Stars, Height, Grade, StarsContainer, styles } from './styles';
import { ROUTE_TYPE_ICONS_MAP } from '../../../shared/lib/routeTypes';

const Route = ({ routeData, index, isLast }) => {
    const { name, metaData } = routeData;
    const { stars, height, grade } = metaData;
    const icon = ROUTE_TYPE_ICONS_MAP[routeData.routeType];

    return (
        <>
            <RouteContainer>
                <RouteName>{`${index}. ${name}`}</RouteName>
                <StarsContainer>
                    <Stars>{Array.from(Array(stars)).map(() => '★')}</Stars>
                </StarsContainer>
                <Height>{height ? `${height}m` : ''}</Height>
                <Grade>{grade}</Grade>
                <Icon>{icon && <Icon style={{ width: 50 }} name={icon} size={26} color="#315260" />}</Icon>
            </RouteContainer>
            {!isLast && <LinearGradient colors={['transparent', 'rgba(0, 0, 0, 0.05)']} style={styles.linearBorder} />}
        </>
    );
};

export default Route;
