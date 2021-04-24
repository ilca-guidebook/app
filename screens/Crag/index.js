import React, { useState } from 'react';
import Collapsible from 'react-native-collapsible';

import { ROUTE_TYPES, ROUTE_TYPE_ICONS_MAP } from '../../shared/lib/routeTypes';
import { sectorGradesDetailed } from '../../shared/lib/sectorHelpers';
import { imageUris } from './assets/Images';
import { coverImgUri } from './assets/coverImg';
import ILCAText from '../../shared/styled/Texts';

import RoutesChart from './RoutesChart';

import { Container } from '../styles/styles';
import {
    RoutesBtn,
    ImageContainerBefore,
    CoverImageContainerBefore,
    ImageContainer,
    PhotosContainer,
    CoverImgContainer,
    CoverPhotoContainer,
    RoutesBtnTxt,
    DetailsSection,
    HowtoGetThereHeader,
    HowtoGetThereHeaderTxt,
    PhotosSection,
    PhotosTxt,
} from './styles';

export default function crag({ navigation, route }) {
    const { crag } = route.params;
    const { sectors } = crag;

    const [isDetailsViewHidden, setIsDetailsViewHidden] = useState(false);
    const toggleDetailsVisibility = () => {
        setIsDetailsViewHidden(!isDetailsViewHidden);
    };

    return (
        <Container>
            {/* <ILCAText>{crag.name}</ILCAText> */}
            <CoverPhotoContainer>
                <CoverImageContainerBefore />
                <CoverImgContainer source={{ uri: coverImgUri }} />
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

            <RoutesBtn onPress={() => navigation.navigate('Sectors', { sectors: crag.sectors })}>
                <RoutesBtnTxt>Routes</RoutesBtnTxt>
            </RoutesBtn>

            <HowtoGetThereHeader onClick={toggleDetailsVisibility}>
                <HowtoGetThereHeaderTxt>How to get there</HowtoGetThereHeaderTxt>
            </HowtoGetThereHeader>

            <Collapsible collapsed={isDetailsViewHidden} easing={'easeInCubic'}>
                <DetailsSection>
                    <ILCAText style={{ marginBottom: '10px' }}>
                        Rock: Lorem ipsum dolor sit amet, consectetur adipiscing elit
                    </ILCAText>
                    <ILCAText style={{ marginBottom: '10px' }}>
                        Season: sed do eiusmod tempor incididunt ut labore et dolore magna aliqua
                    </ILCAText>
                    <ILCAText>
                        Recommended Gear: Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                        aliquip ex ea commodo consequat
                    </ILCAText>
                </DetailsSection>
            </Collapsible>

            <PhotosSection>
                <PhotosTxt>Photos</PhotosTxt>
                <PhotosContainer>
                    {imageUris.map((imageUri, i) => (
                        <>
                            <ImageContainerBefore />
                            <ImageContainer key={i} source={{ uri: imageUri }} />
                        </>
                    ))}
                </PhotosContainer>
            </PhotosSection>
        </Container>
    );
}
