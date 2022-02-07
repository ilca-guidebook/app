import React, { useEffect, useState } from 'react';
import { Dimensions, FlatList, ActivityIndicator } from 'react-native';
import { observer } from 'mobx-react';
import Modal from 'react-native-modal';
import { ReactNativeZoomableView } from '@openspacelabs/react-native-zoomable-view';

import cragStore from '../../stores/cragStore';
import Icon from '../../shared/components/Icon';
import TitleHeader from '../../shared/components/TitleHeader';
import ClimbingRoute from './ClimbingRoute';
import AutoDimensionImage from '../../shared/components/AutoDimensionImage';
import Touchable from '../../shared/components/Touchable';
import SectorsDialog from './SectorsDialog';
import RoutesDataRenderer from './RoutesDataRenderer';

import { coverImgUri } from './assets/coverImg';

import { SectorContainer, CoverPhotoContainer, TitleWrapper, Title, ImageLoaderWrapper } from './styles';

const Sector = ({ navigation }) => {
    const [isSelectSectorVisible, setIsSelectSectorVisible] = useState(false);
    const [selectedRoute, setSelectedRoute] = useState(null);
    const [imageDimensions, setImageDimensions] = useState({});
    const [isImageLoading, setIsImageLoading] = useState(true);

    const { currentSector, setSelectedSectorId, cragSectors } = cragStore;

    const { climbingRoutes, boulderProblems, name: sectorTitle, sectorImage, routesData = [] } = currentSector;
    const routes = [...climbingRoutes, ...boulderProblems];

    const onRouteClick = (routeIndex) => {
        if (selectedRoute === routeIndex) {
            return setSelectedRoute(null);
        }

        return setSelectedRoute(routeIndex);
    };

    useEffect(() => {
        setIsImageLoading(true);
    }, [sectorImage]);

    const isSingleSectorInCrag = cragSectors.length === 1;

    return (
        <>
            <TitleHeader navigation={navigation}>
                <Touchable
                    onPress={() => {
                        if (!isSingleSectorInCrag) {
                            setIsSelectSectorVisible(true);
                        }
                    }}>
                    <TitleWrapper>
                        <Title>{sectorTitle}</Title>
                        {!isSingleSectorInCrag && <Icon name="bottom_arrow_fill" size={12} color="#f2f2f2" />}
                    </TitleWrapper>
                </Touchable>
            </TitleHeader>
            <SectorContainer>
                <CoverPhotoContainer style={imageDimensions}>
                    <ReactNativeZoomableView maxZoom={2} minZoom={1} zoomStep={0.2} initialZoom={1} bindToBorders>
                        {isImageLoading && (
                            <ImageLoaderWrapper>
                                <ActivityIndicator size="large" />
                            </ImageLoaderWrapper>
                        )}
                        <AutoDimensionImage
                            key={sectorImage}
                            onLoad={() => setIsImageLoading(false)}
                            onDimensionsCalculated={setImageDimensions}
                            width={Dimensions.get('window').width}
                            source={sectorImage || { uri: coverImgUri }}
                        />
                        {!!routesData.length && !isImageLoading && (
                            <RoutesDataRenderer
                                lines={routesData}
                                imageDimensions={imageDimensions}
                                selectedRoute={selectedRoute}
                            />
                        )}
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
            <Modal
                style={{ padding: 0, margin: 0, justifyContent: 'flex-end' }}
                useNativeDriver
                hideModalContentWhileAnimating
                onBackButtonPress={() => setIsSelectSectorVisible(false)}
                onBackdropPress={() => setIsSelectSectorVisible(false)}
                isVisible={isSelectSectorVisible}>
                <SectorsDialog
                    onSectorClick={(id) => {
                        setIsSelectSectorVisible(false);
                        setSelectedSectorId(id);
                    }}
                />
            </Modal>
        </>
    );
};

export default observer(Sector);
