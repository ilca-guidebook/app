import React from 'react';
import { FlatList } from 'react-native';

import ClimbingRoute from '../ClimbingRoute';
import { coverImgUri } from './assets/coverImg';
import AutoDimensionImage from '../../../shared/components/AutoDimensionImage';
import { SectorContainer, CoverPhotoContainer } from './styles';

const Sector = ({ item: sector }) => {
    return (
        <SectorContainer>
            <CoverPhotoContainer>
                <AutoDimensionImage source={{ uri: coverImgUri }} />
            </CoverPhotoContainer>

            <FlatList
                data={sector.routes}
                renderItem={({ item, index }) => (
                    <ClimbingRoute
                        isLast={index === sector.routes.length - 1}
                        routeData={item}
                        index={index + 1} />
                )}
                keyExtractor={(item) => item.name}
            />
        </SectorContainer>
    );
};

export default Sector;
