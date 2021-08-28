import React from 'react';
import { FlatList } from 'react-native';

import Touchable from '../../../shared/components/Touchable';
import ClimbingRoute from '../ClimbingRoute';
import { coverImgUri } from './assets/coverImg';
import AutoDimensionImage from '../../../shared/components/AutoDimensionImage';
import { SectorContainer, CoverPhotoContainer } from './styles';

const Sector = ({ sector, openGallery }) => {
    return (
        <SectorContainer>
            <CoverPhotoContainer>
                <Touchable onPress={() => openGallery([coverImgUri])}>
                    <AutoDimensionImage source={{ uri: coverImgUri }} />
                </Touchable>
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
