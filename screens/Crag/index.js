import React, { useState, useRef, useEffect } from 'react';
import { TouchableWithoutFeedback, Image, Modal, TouchableOpacity, BackHandler } from 'react-native';
import Collapsible from 'react-native-collapsible';
import * as Animatable from 'react-native-animatable';
import ImageViewer from 'react-native-image-zoom-viewer';

import { ROUTE_TYPES, ROUTE_TYPE_ICONS_MAP } from '../../shared/lib/routeTypes';
import { sectorGradesDetailed } from '../../shared/lib/sectorHelpers';
import { imageUris } from './assets/Images';
import { coverImgUri } from './assets/coverImg';
import ILCAText from '../../shared/styled/Texts';
import AutoDimensionImage from '../../shared/components/AutoDimensionImage';
import RoutesChart from './RoutesChart';
import ScrollView from '../../shared/components/ScrollView';
import Icon from '../../shared/Icon';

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
} from './styles';
import TitleHeader from '../../shared/components/TitleHeader';
import navigationIcon from '../../assets/images/navigation/navigation.png';
import {
    DEFAULT_ANIMATION_TIMEOUT,
    CLOSE_ARROW_ANIMATION,
    OPEN_ARROW_ANIMATION,
} from '../../shared/lib/animationHelpers';

const Crag = ({ navigation, route }) => {
    const { crag: { sectors, name, location } = {} } = route.params;

    const [isHowToGetThereShown, setIsHowToGetThereShown] = useState(false);
    const animateRef = useRef(null);

    const [isGalleryOpen, setGalleryOpen] = useState(false);
    const [galleryImages, setGalleryImages] = useState(null);
    const [galleryInitIndex, setGalleryInitIndex] = useState(0);

    const onBackPress = () => {
        if (isGalleryOpen) {
            setGalleryOpen(false);
            return true;
        }

        return false;
    };

    useEffect(() => {
        BackHandler.addEventListener('hardwareBackPress', onBackPress);

        return () => {
            BackHandler.removeEventListener('hardwareBackPress', onBackPress);
        };
    }, []);

    const openGallery = (images, initIndex) => {
        setGalleryImages(images.map((imageUrl) => ({ url: imageUrl })));
        setGalleryInitIndex(initIndex);
        setGalleryOpen(true);
    };

    const toggleDetailsVisibility = () => {
        if (isHowToGetThereShown) {
            animateRef.current.animate(CLOSE_ARROW_ANIMATION, DEFAULT_ANIMATION_TIMEOUT);
        } else {
            animateRef.current.animate(OPEN_ARROW_ANIMATION, DEFAULT_ANIMATION_TIMEOUT);
        }
        setIsHowToGetThereShown((prevState) => !prevState);
    };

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

                    <TouchableWithoutFeedback onPress={toggleDetailsVisibility}>
                        <HowToGetThereSection>
                            <HowtoGetThereHeader>
                                <Image source={navigationIcon} />
                                <HowToGetThereHeaderRight>
                                    <HowtoGetThereHeaderTxt>How to get there</HowtoGetThereHeaderTxt>
                                    <Animatable.View style={{ transform: [{ rotate: '-90deg' }] }} ref={animateRef}>
                                        <Icon name="down_arrow" size={20} color="#9AC4C2" />
                                    </Animatable.View>
                                </HowToGetThereHeaderRight>
                            </HowtoGetThereHeader>
                            <Collapsible collapsed={!isHowToGetThereShown} easing="easeInCubic">
                                <HowToGetThereContent>
                                    <ILCAText>
                                        {!!location && location.description}
                                    </ILCAText>
                                </HowToGetThereContent>
                            </Collapsible>
                        </HowToGetThereSection>
                    </TouchableWithoutFeedback>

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

                    <PhotosSection>
                        <PhotosTxt>Photos</PhotosTxt>
                        <PhotosContainer>
                            {imageUris.map((imageUri, i) => (
                                <ImageContainer key={i}>
                                    <TouchableOpacity activeOpacity={1} onPress={() => openGallery(imageUris, i)}>
                                        <AutoDimensionImage source={{ uri: imageUri }} />
                                    </TouchableOpacity>
                                </ImageContainer>
                            ))}
                        </PhotosContainer>
                    </PhotosSection>
                </Container>
            </ScrollView>
            <Modal visible={isGalleryOpen} transparent>
                <ImageViewer
                    index={galleryInitIndex}
                    enableSwipeDown
                    onCancel={() => setGalleryOpen(false)}
                    imageUrls={galleryImages}/>
            </Modal>
        </>
    );
};

export default Crag;
