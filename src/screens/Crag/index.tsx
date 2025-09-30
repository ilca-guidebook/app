import React, { useMemo, useRef, useState } from 'react';
import { Image, Linking, ActivityIndicator, Alert } from 'react-native';
import { observer } from 'mobx-react';
import * as Animatable from 'react-native-animatable';
import Collapsible from 'react-native-collapsible';
import server from '@/lib/server';
import { File, Paths } from 'expo-file-system';

import cragStore from '@/stores/cragStore';
import Touchable from '@/shared/components/Touchable';
import { ROUTE_TYPES, ROUTE_TYPE_ICONS_MAP } from '@/lib/enums/routeTypes';
import { sectorGradesDetailed } from '@/lib/utils/sectorHelpers';
import { coverImgUri as defaultCoverImage } from './assets/coverImg';
import AutoDimensionImage from '@/shared/components/AutoDimensionImage';
import RoutesChart from './RoutesChart';
import ScrollView from '@/shared/components/ScrollView';
import { getFeatureTitleByKey, isUrl } from './utils';

import ILCAText from '@/shared/styled/Texts';
import TitleHeader from '@/shared/components/TitleHeader';
import ImageGallery from '@/shared/components/ImageGallery';
import Icon from '@/shared/components/Icon';

import { DEFAULT_ANIMATION_TIMEOUT, CLOSE_ARROW_ANIMATION, OPEN_ARROW_ANIMATION } from '@/lib/utils/animationHelpers';

import {
  RoutesBtn,
  ImageContainer,
  PhotosContainer,
  CoverPhotoContainer,
  RoutesBtnTxt,
  DetailsSection,
  HowtoGetThereHeader,
  PhotosSection,
  PhotosTxt,
  HowToGetThereSection,
  HowToGetThereHeaderRight,
  CragFeatureWrapper,
  CragFeaturesText,
  CragFeatureName,
  CoverImageLoaderWrapper,
  ApproachTxt,
  HowToGetThereContent,
  Container,
  DownloadIcon,
  DeleteIcon,
} from './styles';
import navigationIcon from '../../../assets/images/navigation/navigation.png';
import globalStore from '@/stores/globalStore';

const Crag = ({ navigation }) => {
  const crag = cragStore.currentCrag;
  const { id, sectors, name, location, approach, cragFeatures, coverImage, galleryImages } = crag || {};

  const [isCoverImageLoading, setIsCoverImageLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  const gallery = useMemo(() => {
    if (!galleryImages?.length) {
      return null;
    }

    const thumbnails = [];
    const full = [];

    galleryImages.map(({ thumbnail, fullSize }) => {
      thumbnails.push(thumbnail);
      full.push(fullSize);
    });

    return {
      thumbnails,
      full,
    };
  }, [galleryImages]);

  const [isApproachVisible, setIsApproachVisible] = useState(false);
  const animateRef = useRef(null);
  const galleryRef = useRef(null);

  if (!id) {
    return navigation.goBack();
  }

  const toggleDetailsVisibility = () => {
    if (approach) {
      if (isApproachVisible) {
        animateRef.current.animate(CLOSE_ARROW_ANIMATION, DEFAULT_ANIMATION_TIMEOUT);
      } else {
        animateRef.current.animate(OPEN_ARROW_ANIMATION, DEFAULT_ANIMATION_TIMEOUT);
      }
      setIsApproachVisible((prevState) => !prevState);
    }
  };

  const onDownload = async () => {
    setIsDownloading(true);

    try {
      const savedData = { ...crag };

      if (coverImage) {
        const response = await server.get(`convertImage?imageUrl=${encodeURIComponent(coverImage)}`);
        savedData.coverImage = `data:image/png;base64,${response.data}`;
      }

      if (galleryImages?.length) {
        savedData.galleryImages = await Promise.all(
          galleryImages.map(async ({ thumbnail, fullSize }) => {
            const thumbnailBase64 = await server.get(`convertImage?imageUrl=${encodeURIComponent(thumbnail)}`);
            const fullSizeBase64 = await server.get(`convertImage?imageUrl=${encodeURIComponent(fullSize)}`);

            return {
              thumbnail: `data:image/png;base64,${thumbnailBase64.data}`,
              fullSize: `data:image/png;base64,${fullSizeBase64.data}`,
            };
          })
        );
      }

      savedData.sectors = await Promise.all(
        sectors.map(async (sector) => {
          const imageBase64 = await server.get(`convertImage?imageUrl=${sector.sectorImage}`);

          return {
            ...sector,
            sectorImage: `data:image/png;base64,${imageBase64.data}`,
          };
        })
      );

      const file = new File(Paths.document, `crag.${id}.json`);
      file.create();
      file.write(JSON.stringify(savedData));

      cragStore.loadCragsFromStorage(); // Update offline crags in store
    } catch (e) {
      console.log('e', e);
    }

    setIsDownloading(false);
  };

  const onDelete = () => {
    Alert.alert('Delete crag', 'Are you sure you want to delete the crag from your phone?', [
      {
        text: 'No',
        style: 'cancel',
      },
      {
        text: 'Yes',
        onPress: async () => {
          const file = new File(Paths.document, `crag.${id}.json`);
          file.delete();
          cragStore.loadCragsFromStorage(); // Update offline crags in store
        },
      },
    ]);
  };

  return (
    <>
      <TitleHeader
        title={name}
        navigation={navigation}
        rightIcon={
          cragStore.isCragDownloaded || globalStore.isOfflineMode ? (
            <DeleteIcon>
              <Touchable onPress={onDelete}>
                <Icon name="trash" color="#F2F2F2" size={20} />
              </Touchable>
            </DeleteIcon>
          ) : (
            <DownloadIcon>
              {isDownloading ? (
                <ActivityIndicator />
              ) : (
                <Touchable onPress={onDownload}>
                  <Icon name="download" color="#F2F2F2" size={20} />
                </Touchable>
              )}
            </DownloadIcon>
          )
        }
      />
      <ScrollView>
        <Container>
          <CoverPhotoContainer isLoading={isCoverImageLoading}>
            {isCoverImageLoading && (
              <CoverImageLoaderWrapper>
                <ActivityIndicator size="large" />
              </CoverImageLoaderWrapper>
            )}
            <AutoDimensionImage
              onLoad={() => setIsCoverImageLoading(false)}
              source={isUrl(coverImage) ? coverImage : { uri: coverImage || defaultCoverImage }}
            />
          </CoverPhotoContainer>

          <RoutesChart
            icon={ROUTE_TYPE_ICONS_MAP.Sport}
            gradesCount={sectorGradesDetailed(sectors, ROUTE_TYPES.Sport)}
          />
          <RoutesChart icon={ROUTE_TYPE_ICONS_MAP.Trad} gradesCount={sectorGradesDetailed(sectors, ROUTE_TYPES.Trad)} />
          <RoutesChart
            icon={ROUTE_TYPE_ICONS_MAP.Boulder}
            gradesCount={sectorGradesDetailed(sectors, ROUTE_TYPES.Boulder)}
          />

          <RoutesBtn
            onPress={() => {
              cragStore.setSelectedSectorId(sectors[0].id);
              navigation.navigate('Sector');
            }}>
            <RoutesBtnTxt>Routes</RoutesBtnTxt>
          </RoutesBtn>

          <HowToGetThereSection>
            <HowtoGetThereHeader>
              <Touchable
                onPress={() => {
                  if (location?.wazeLink) {
                    return Linking.openURL(location.wazeLink);
                  }

                  if (location?.lat) {
                    const wazeLink = `https://waze.com/ul?ll=${location.lat},${location?.lon}&navigate=yes`;
                    return Linking.openURL(wazeLink);
                  }
                }}>
                <Image source={navigationIcon} />
              </Touchable>
              {!!approach && (
                <Touchable onPress={toggleDetailsVisibility}>
                  <HowToGetThereHeaderRight>
                    <ApproachTxt>Approach</ApproachTxt>
                    <Animatable.View style={{ transform: [{ rotate: '0deg' }] }} ref={animateRef}>
                      <Icon name="down_arrow" size={20} color="#9AC4C2" />
                    </Animatable.View>
                  </HowToGetThereHeaderRight>
                </Touchable>
              )}
            </HowtoGetThereHeader>
            <Collapsible collapsed={!isApproachVisible} easing="easeInCubic">
              <HowToGetThereContent>
                <ILCAText>{approach}</ILCAText>
              </HowToGetThereContent>
            </Collapsible>
          </HowToGetThereSection>

          {cragFeatures && (
            <DetailsSection>
              {Object.entries(cragFeatures).map(([key, value], index) => {
                return (
                  <CragFeatureWrapper key={`feature-${key}`} isLast={index === Object.entries(cragFeatures).length - 1}>
                    <CragFeaturesText>
                      <CragFeatureName>{getFeatureTitleByKey(key)}:</CragFeatureName> {value}
                    </CragFeaturesText>
                  </CragFeatureWrapper>
                );
              })}
            </DetailsSection>
          )}

          {!!gallery && (
            <PhotosSection>
              <PhotosTxt>Photos</PhotosTxt>
              <PhotosContainer>
                {gallery.thumbnails.map((thumbnail, i) => (
                  <ImageContainer key={i}>
                    <Touchable activeOpacity={1} onPress={() => galleryRef.current.open(gallery.full, i)}>
                      <AutoDimensionImage source={thumbnail} />
                    </Touchable>
                  </ImageContainer>
                ))}
              </PhotosContainer>
            </PhotosSection>
          )}
        </Container>
      </ScrollView>
      <ImageGallery ref={galleryRef} />
    </>
  );
};

export default observer(Crag);
