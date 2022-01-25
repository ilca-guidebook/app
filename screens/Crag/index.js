import React, { useMemo, useRef, useState } from 'react';
import { TouchableWithoutFeedback, Image, Linking, ActivityIndicator } from 'react-native';
import { observer } from 'mobx-react';

import cragStore from '../../stores/cragStore';
import Touchable from '../../shared/components/Touchable';
import { ROUTE_TYPES, ROUTE_TYPE_ICONS_MAP } from '../../lib/enums/routeTypes';
import { sectorGradesDetailed } from '../../lib/utils/sectorHelpers';
import { imageUris } from './assets/Images';
import { coverImgUri } from './assets/coverImg';
import AutoDimensionImage from '../../shared/components/AutoDimensionImage';
import RoutesChart from './RoutesChart';
import ScrollView from '../../shared/components/ScrollView';
import { getFeatureTitleByKey } from './utils';

import TitleHeader from '../../shared/components/TitleHeader';
import ImageGallery from '../../shared/components/ImageGallery';

import { Container } from '../styles/styles';
import {
    RoutesBtn,
    ImageContainer,
    PhotosContainer,
    CoverPhotoContainer,
    RoutesBtnTxt,
    DetailsSection,
    HowtoGetThereHeader,
    HowtoGetThereHeaderTxt,
    PhotosSection,
    PhotosTxt,
    HowToGetThereSection,
    HowToGetThereHeaderRight,
    CragFeatureWrapper,
    CragFeaturesText,
    CragFeatureName,
    CoverImageLoaderWrapper,
} from './styles';
import navigationIcon from '../../assets/images/navigation/navigation.png';

const Crag = ({ navigation }) => {
    const crag = cragStore.currentCrag;
    const { sectors, name, location, cragFeatures, coverImage, galleryImages } = crag;

    const [isCoverImageLoading, setIsCoverImageLoading] = useState(true);

    const gallery = useMemo(() => {
        if (!galleryImages?.length) {
            return null;
        }

        return {
            thumbnails: galleryImages.map(({ thumbnail }) => thumbnail),
            full: galleryImages.map(({ fullSize }) => fullSize),
        };
    }, [galleryImages]);

    const galleryRef = useRef(null);

    return (
        <>
            <TitleHeader title={name} navigation={navigation} />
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
                            source={coverImage || { uri: coverImgUri }}
                        />
                    </CoverPhotoContainer>

                    <RoutesChart
                        icon={ROUTE_TYPE_ICONS_MAP.Sport}
                        gradesCount={sectorGradesDetailed(sectors, ROUTE_TYPES.Sport)}
                    />
                    <RoutesChart
                        icon={ROUTE_TYPE_ICONS_MAP.Trad}
                        gradesCount={sectorGradesDetailed(sectors, ROUTE_TYPES.Trad)}
                    />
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

                    <TouchableWithoutFeedback
                        onPress={() => {
                            if (location?.wazeLink) {
                                return Linking.openURL(location.wazeLink);
                            }

                            if (location?.lat) {
                                const wazeLink = `https://waze.com/ul?ll=${location.lat},${location?.lon}&navigate=yes`;
                                return Linking.openURL(wazeLink);
                            }
                        }}>
                        <HowToGetThereSection>
                            <HowtoGetThereHeader>
                                <Image source={navigationIcon} />
                                <HowToGetThereHeaderRight>
                                    <HowtoGetThereHeaderTxt>How to get there</HowtoGetThereHeaderTxt>
                                </HowToGetThereHeaderRight>
                            </HowtoGetThereHeader>
                        </HowToGetThereSection>
                    </TouchableWithoutFeedback>

                    {cragFeatures && (
                        <DetailsSection>
                            {Object.entries(cragFeatures).map(([key, value], index) => {
                                return (
                                    <CragFeatureWrapper
                                        key={`feature-${key}`}
                                        isLast={index === Object.entries(cragFeatures).length - 1}>
                                        <CragFeaturesText>
                                            <CragFeatureName>{getFeatureTitleByKey(key)}:</CragFeatureName> {value}
                                        </CragFeaturesText>
                                    </CragFeatureWrapper>
                                );
                            })}
                        </DetailsSection>
                    )}

                    <PhotosSection>
                        <PhotosTxt>Photos</PhotosTxt>
                        <PhotosContainer>
                            {!!gallery &&
                                galleryImages.map(({ thumbnail }, i) => (
                                    <ImageContainer key={i}>
                                        <Touchable
                                            activeOpacity={1}
                                            onPress={() => galleryRef.current.open(gallery.full, i)}>
                                            <AutoDimensionImage source={thumbnail} />
                                        </Touchable>
                                    </ImageContainer>
                                ))}
                            {imageUris.map((imageUri, i) => (
                                <ImageContainer key={i}>
                                    <Touchable activeOpacity={1} onPress={() => galleryRef.current.open(imageUris, i)}>
                                        <AutoDimensionImage source={{ uri: imageUri }} />
                                    </Touchable>
                                </ImageContainer>
                            ))}
                        </PhotosContainer>
                    </PhotosSection>
                </Container>
            </ScrollView>
            <ImageGallery ref={galleryRef} />
        </>
    );
};

export default observer(Crag);
