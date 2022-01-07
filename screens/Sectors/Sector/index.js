import React, { useState } from 'react';
import { FlatList } from 'react-native';

import Touchable from '../../../shared/components/Touchable';
import ClimbingRoute from '../ClimbingRoute';
import { coverImgUri } from './assets/coverImg';
import AutoDimensionImage from '../../../shared/components/AutoDimensionImage';
import { SectorContainer, CoverPhotoContainer } from './styles';

const Sector = ({ sector, openGallery }) => {
    const [selectedRoute, setSelectedRoute] = useState(null);

    const routes = [...sector.climbingRoutes, ...sector.boulderProblems];

    const onRouteClick = (routeIndex) => {
        if (selectedRoute === routeIndex) {
            return setSelectedRoute(null);
        }

        return setSelectedRoute(routeIndex);
    }

    return (
        <SectorContainer>
            <CoverPhotoContainer>
                <Touchable onPress={() => openGallery([coverImgUri])}>
                    <AutoDimensionImage source={{ uri: coverImgUri }} />
                </Touchable>
            </CoverPhotoContainer>

            <FlatList
                data={routes}
                renderItem={({ item, index }) => (
                    <ClimbingRoute
                        onClick={() => onRouteClick(index)}
                        isSelected={index === selectedRoute}
                        isLast={index === routes.length - 1}
                        routeData={item}
                        index={index + 1} />
                )}
                keyExtractor={({ name }) => name}
            />
        </SectorContainer>
    );
};

export default Sector;
