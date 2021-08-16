import React, { useRef, useState } from 'react';
import { View, Dimensions, TouchableWithoutFeedback, Modal } from 'react-native';
import Carousel from 'react-native-snap-carousel';
import ImageViewer from 'react-native-image-zoom-viewer';

import Sector from './Sector';
import TitleHeader from '../../shared/components/TitleHeader';

import { ButtonsContainer, ButtonsContainerRight, Container, CarouselContainer } from './styles';
import Icon from '../../shared/Icon';

const Sectors = ({ navigation, route }) => {
    const sliderWidth = Dimensions.get('window').width;
    const [activeSectorIndex, setActiveSectorIndex] = useState(0);
    const [isGalleryOpen, setGalleryOpen] = useState(false);
    const [galleryImages, setGalleryImages] = useState(null);
    const carouselRef = useRef(null);

    const { sectors } = route.params;

    const next = () => {
        carouselRef.current.snapToNext();
    };

    const prev = () => {
        carouselRef.current.snapToPrev();
    };

    const openGallery = (images) => {
        setGalleryImages(images.map((imageUrl) => ({ url: imageUrl })));
        setGalleryOpen(true);
    };

    return (
        <>
            <TitleHeader navigation={navigation} title={sectors[activeSectorIndex].name} />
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
                        renderItem={({ item }) => <Sector sector={item} openGallery={openGallery} />}
                        sliderWidth={sliderWidth}
                        itemWidth={sliderWidth}
                        loop
                    />
                </CarouselContainer>
            </Container>
            <Modal visible={isGalleryOpen} transparent>
                <ImageViewer
                    renderIndicator={() => null}
                    enableSwipeDown
                    onCancel={() => setGalleryOpen(false)}
                    imageUrls={galleryImages}/>
            </Modal>
        </>
    );
};

export default Sectors;
