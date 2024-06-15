import React, { useEffect, useState } from 'react';
import { FlatList, ActivityIndicator } from 'react-native';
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
import { sortRoutesByDrawnLines } from '../../../lib/utils/sectorHelpers';

import { coverImgUri } from './assets/coverImg';

import { SectorContainer, CoverPhotoContainer, TitleWrapper, Title, ImageLoaderWrapper } from './styles';

const Sector = ({ navigation }) => {
  const { currentSector, setSelectedSectorId, cragSectors } = cragStore;

  const {
    climbingRoutes,
    boulderProblems,
    name: sectorTitle,
    sectorImage,
    routesData: routesLines = [],
  } = currentSector;

  const [isSelectSectorVisible, setIsSelectSectorVisible] = useState(false);
  const [selectedRouteName, setSelectedRouteName] = useState(null);
  const [imageDimensions, setImageDimensions] = useState<{ width: number; height: number }>({
    width: 100,
    height: 100,
  });
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [sortedRoutes, setSortedRoutes] = useState([]);

  useEffect(() => {
    setSortedRoutes(sortRoutesByDrawnLines(routesLines, [...climbingRoutes, ...boulderProblems]));
  }, [routesLines]);

  const onRouteClick = (routeName) => {
    if (selectedRouteName === routeName) {
      return setSelectedRouteName(null);
    }

    return setSelectedRouteName(routeName);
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
        <CoverPhotoContainer style={{ height: imageDimensions.height }}>
          <ReactNativeZoomableView maxZoom={3} minZoom={1} zoomStep={0.2} initialZoom={1}>
            {isImageLoading && (
              <ImageLoaderWrapper>
                <ActivityIndicator size="large" />
              </ImageLoaderWrapper>
            )}
            <AutoDimensionImage
              key={sectorImage}
              onLoad={() => setIsImageLoading(false)}
              onDimensionsCalculated={setImageDimensions}
              source={sectorImage || { uri: coverImgUri }}
            />
            {!!routesLines.length && !isImageLoading && (
              <RoutesDataRenderer
                lines={routesLines}
                imageDimensions={imageDimensions}
                selectedRouteName={selectedRouteName}
                onLineClick={(lineName: string) => onRouteClick(lineName)}
              />
            )}
          </ReactNativeZoomableView>
        </CoverPhotoContainer>

        <FlatList
          data={sortedRoutes}
          renderItem={({ item, index }) => (
            <ClimbingRoute
              onClick={() => onRouteClick(item.name)}
              isSelected={item.name === selectedRouteName}
              isLast={index === sortedRoutes.length - 1}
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
            setSelectedRouteName(null);
            setSelectedSectorId(id);
          }}
        />
      </Modal>
    </>
  );
};

export default observer(Sector);
