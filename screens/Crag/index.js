import React, { useRef } from 'react';
import { TouchableWithoutFeedback, Image, Linking } from 'react-native';

import Touchable from '../../shared/components/Touchable';
import { ROUTE_TYPES, ROUTE_TYPE_ICONS_MAP } from '../../lib/enums/routeTypes';
import { sectorGradesDetailed } from '../../lib/utils/sectorHelpers';
import { imageUris } from './assets/Images';
import { coverImgUri } from './assets/coverImg';
import ILCAText from '../../shared/styled/Texts';
import AutoDimensionImage from '../../shared/components/AutoDimensionImage';
import RoutesChart from './RoutesChart';
import ScrollView from '../../shared/components/ScrollView';
import { getFeatureTitleByKey } from './utils';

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
} from './styles';
import TitleHeader from '../../shared/components/TitleHeader';
import navigationIcon from '../../assets/images/navigation/navigation.png';
import ImageGallery from '../../shared/components/ImageGallery';

const Crag = ({ navigation, route }) => {
    const { crag = {} } = route.params;
    const { sectors, name, location, cragFeatures } = crag;

    const galleryRef = useRef(null);

    return (
        <>
            <TitleHeader title={name} navigation={navigation} />
            <ScrollView>
                <Container>
                    <CoverPhotoContainer>
                        <AutoDimensionImage source={{ uri: coverImgUri }} />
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

                    <RoutesBtn onPress={() => navigation.push('Sectors', { sectors })}>
                        <RoutesBtnTxt>Routes</RoutesBtnTxt>
                    </RoutesBtn>

                    <TouchableWithoutFeedback onPress={() => {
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
                                )
                            })}
                        </DetailsSection>
                    )}

                    <PhotosSection>
                        <PhotosTxt>Photos</PhotosTxt>
                        <PhotosContainer>
                            {imageUris.map((imageUri, i) => (
                                <ImageContainer key={i}>
                                    <Touchable
                                        activeOpacity={1}
                                        onPress={() => galleryRef.current.open(imageUris, i)}>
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

export default Crag;


/**
 * "cellularCoverage": "Yes",
  "description": "The Oaks crag was bolted and developed in the summer of 2019 by the one and only Alon Malachi, with the help of some other local climbers.
The cliff faces east, so is sunny until noon. There is a beautiful view of Hula valley and the Golan Heights.
Most of the routes are easy (5-6b), and combined with the easy access to the crag it makes it perfect for beginners.",
  "id": "5XWnjq8MMfBbbRxW4iDK4N",
  "location": Object {
    "lat": 33.16379,
    "lon": 35.555866,
  },
  "name": "The Oaks",
  "rockType": "Limestone",
  "routesLength": "10-33m",
  "routesTypes": Array [
    "Sport",
    "MultiPitch",
  ],
  "season": "All year",
 */