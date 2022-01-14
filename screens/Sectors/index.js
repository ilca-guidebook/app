import React, { useRef, useState } from 'react';
import { View, Dimensions, TouchableWithoutFeedback } from 'react-native';
import Carousel from 'react-native-snap-carousel';

import Sector from './Sector';
import TitleHeader from '../../shared/components/TitleHeader';

import { ButtonsContainer, ButtonsContainerRight, Container, CarouselContainer } from './styles';
import Icon from '../../shared/components/Icon';
import ImageGallery from '../../shared/components/ImageGallery';

const SECTOR_TITLE_SUFFIX = 'Sector';

const Sectors = ({ navigation, route }) => {
    const sliderWidth = Dimensions.get('window').width;
    const [activeSectorIndex, setActiveSectorIndex] = useState(0);
    const carouselRef = useRef(null);
    const galleryRef = useRef(null);

    const { sectors } = route.params;

    const next = () => {
        carouselRef.current.snapToNext();
    };

    const prev = () => {
        carouselRef.current.snapToPrev();
    };

    const sectorTitle = `${sectors[activeSectorIndex].name} ${SECTOR_TITLE_SUFFIX}`;

    return (
        <>
            <TitleHeader navigation={navigation} title={sectorTitle} />
            <Container>
                <ButtonsContainer>
                    <TouchableWithoutFeedback onPress={prev}>
                        <View>
                            <Icon name="gallery_left_arrow" size={100} color="#F2F2F2" />
                        </View>
                    </TouchableWithoutFeedback>
                </ButtonsContainer>
                <ButtonsContainerRight>
                    <TouchableWithoutFeedback onPress={next}>
                        <View>
                            <Icon name="gallery_right_arrow" size={100} color="#F2F2F2" />
                        </View>
                    </TouchableWithoutFeedback>
                </ButtonsContainerRight>

                <CarouselContainer>
                    <Carousel
                        onSnapToItem={(index) => setActiveSectorIndex(index)}
                        ref={carouselRef}
                        data={sectors}
                        renderItem={({ item }) => (
                            <Sector
                                sector={item}
                                openGallery={(images) => galleryRef.current.open(images)} />
                        )}
                        sliderWidth={sliderWidth}
                        itemWidth={sliderWidth}
                        loop
                    />
                </CarouselContainer>
            </Container>
            <ImageGallery ref={galleryRef} galleryProps={{ renderIndicator: () => null }} />
        </>
    );
};

export default Sectors;
