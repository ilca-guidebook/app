import React, { useState } from 'react';
import Collapsible from 'react-native-collapsible';
import { TouchableWithoutFeedback } from 'react-native';

import { ROUTE_TYPES, ROUTE_TYPE_ICONS_MAP } from '../../shared/lib/routeTypes';
import { sectorGradesDetailed } from '../../shared/lib/sectorHelpers';
import { imageUris } from './assets/Images';
import { coverImgUri } from './assets/coverImg';
import ILCAText from '../../shared/styled/Texts';
import AutoDimensionImage from '../../shared/components/AutoDimensionImage';
import RoutesChart from './RoutesChart';
import ScrollView from '../../shared/components/ScrollView';

import { Container } from '../styles/styles';
import {
    Header,
    TitleWrapper,
    Title,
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
    BackArrow,
} from './styles';

const Crag = ({ navigation, route }) => {
    const { crag: { sectors, name } = {} } = route.params;

    const [isDetailsViewHidden, setIsDetailsViewHidden] = useState(false);
    const toggleDetailsVisibility = () => {
        setIsDetailsViewHidden((prevState) => !prevState);
    };

    return (
        <>
            <Header>
                <TitleWrapper>
                    <Title>{name}</Title>
                    <TouchableWithoutFeedback onPress={() => navigation.goBack()}>
                        <BackArrow />
                    </TouchableWithoutFeedback>
                </TitleWrapper>
            </Header>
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

                    <RoutesBtn onPress={() => navigation.navigate('Sectors', { sectors })}>
                        <RoutesBtnTxt>Routes</RoutesBtnTxt>
                    </RoutesBtn>

                    <TouchableWithoutFeedback onPress={toggleDetailsVisibility}>
                        <HowtoGetThereHeader>
                            <HowtoGetThereHeaderTxt>How to get there</HowtoGetThereHeaderTxt>
                        </HowtoGetThereHeader>
                    </TouchableWithoutFeedback>

                    <Collapsible collapsed={isDetailsViewHidden} easing="easeInCubic">
                        <DetailsSection>
                            <ILCAText style={{ marginBottom: 10 }}>
                                Rock: Lorem ipsum dolor sit amet, consectetur adipiscing elit
                            </ILCAText>
                            <ILCAText style={{ marginBottom: 10 }}>
                                Season: sed do eiusmod tempor incididunt ut labore et dolore magna aliqua
                            </ILCAText>
                            <ILCAText>
                                Recommended Gear: Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris
                                nisi ut aliquip ex ea commodo consequat
                            </ILCAText>
                        </DetailsSection>
                    </Collapsible>

                    <PhotosSection>
                        <PhotosTxt>Photos</PhotosTxt>
                        <PhotosContainer>
                            {imageUris.map((imageUri, i) => (
                                <ImageContainer key={i}>
                                    <AutoDimensionImage source={{ uri: imageUri }} />
                                </ImageContainer>
                            ))}
                        </PhotosContainer>
                    </PhotosSection>
                </Container>
            </ScrollView>
        </>
    );
};

export default Crag;
