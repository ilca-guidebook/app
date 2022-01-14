import React, { useState, useRef, useMemo } from 'react';
import { TouchableWithoutFeedback, Image, Linking } from 'react-native';
import Collapsible from 'react-native-collapsible';

import Touchable from '../../shared/components/Touchable';
import { ROUTE_TYPES, ROUTE_TYPE_ICONS_MAP } from '../../lib/enums/routeTypes';
import { sectorGradesDetailed } from '../../lib/utils/sectorHelpers';
import { imageUris } from './assets/Images';
import { coverImgUri } from './assets/coverImg';
import ILCAText from '../../shared/styled/Texts';
import AutoDimensionImage from '../../shared/components/AutoDimensionImage';
import RoutesChart from './RoutesChart';
import ScrollView from '../../shared/components/ScrollView';
import Icon from '../../shared/components/Icon';
import { getFeatureTitleByKey, getRoutesQuantity } from './utils';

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
    HowToGetThereContent,
    HowToGetThereSection,
    HowToGetThereHeaderRight,
    CragFeatureWrapper,
} from './styles';
import TitleHeader from '../../shared/components/TitleHeader';
import navigationIcon from '../../assets/images/navigation/navigation.png';
import ImageGallery from '../../shared/components/ImageGallery';

const Crag = ({ navigation, route }) => {
    const { crag: { sectors, name, location, cragFeatures } = {} } = route.params;

    const [isHowToGetThereShown, setIsHowToGetThereShown] = useState(false);
    const galleryRef = useRef(null);

    const routeQuantities = useMemo(() => getRoutesQuantity(sectors), [sectors]);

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
                            <Collapsible collapsed={!isHowToGetThereShown} easing="easeInCubic">
                                <HowToGetThereContent>
                                    <ILCAText>
                                        {location.description}
                                    </ILCAText>
                                </HowToGetThereContent>
                            </Collapsible>
                        </HowToGetThereSection>
                    </TouchableWithoutFeedback>

                    {cragFeatures && (
                        <DetailsSection>
                            {Object.entries(cragFeatures).map(([key, value]) => {
                                return (
                                    <CragFeatureWrapper key={`feature-${key}`}>
                                        <ILCAText>
                                            {getFeatureTitleByKey(key)}: {value}
                                        </ILCAText>
                                    </CragFeatureWrapper>
                                )
                            })}
                            <CragFeatureWrapper key="feature-routes-quantity" isLast>
                                <ILCAText>
                                    Routes Quantity: {routeQuantities}
                                </ILCAText>
                            </CragFeatureWrapper>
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
