import React, { useState } from 'react';
import { Dimensions, FlatList } from 'react-native';
import { ReactNativeZoomableView } from '@openspacelabs/react-native-zoomable-view';

import Icon from '../../shared/components/Icon';
import TitleHeader from '../../shared/components/TitleHeader';
import ClimbingRoute from './ClimbingRoute';
import AutoDimensionImage from '../../shared/components/AutoDimensionImage';
import Touchable from '../../shared/components/Touchable';

import { coverImgUri } from './assets/coverImg';

import { SectorContainer, CoverPhotoContainer, TitleWrapper, Title } from './styles';

const Sector = ({ route, navigation }) => {
    const [selectedRoute, setSelectedRoute] = useState(null);
    const [imageDimensions, setImageDimensions] = useState({});

    const { sector } = route.params;
    const routes = [...sector.climbingRoutes, ...sector.boulderProblems];

    const onRouteClick = (routeIndex) => {
        if (selectedRoute === routeIndex) {
            return setSelectedRoute(null);
        }

        return setSelectedRoute(routeIndex);
    };

    return (
        <>
            <TitleHeader navigation={navigation}>
                <Touchable onPress={() => null}>
                    <TitleWrapper>
                        <Title>{sector.name}</Title>
                        <Icon name="bottom_arrow_fill" size={18} color="#f2f2f2" />
                    </TitleWrapper>
                </Touchable>
            </TitleHeader>
            <SectorContainer>
                <CoverPhotoContainer style={imageDimensions}>
                    <ReactNativeZoomableView maxZoom={2} minZoom={1} zoomStep={0.2} initialZoom={1} bindToBorders>
                        <AutoDimensionImage
                            onDimensionsCalculated={setImageDimensions}
                            width={Dimensions.get('window').width}
                            source={{ uri: coverImgUri }}
                        />
                    </ReactNativeZoomableView>
                </CoverPhotoContainer>

                <FlatList
                    data={routes}
                    renderItem={({ item, index }) => (
                        <ClimbingRoute
                            onClick={() => onRouteClick(index)}
                            isSelected={index === selectedRoute}
                            isLast={index === routes.length - 1}
                            routeData={item}
                            index={index + 1}
                        />
                    )}
                    keyExtractor={({ id }) => id}
                />
            </SectorContainer>
        </>
    );
};

export default Sector;
