import React, { useRef, useState } from 'react';
import { View, Dimensions, TouchableWithoutFeedback } from 'react-native';
import Carousel from 'react-native-snap-carousel';

import Sector from './Sector';
import TitleHeader from '../../shared/components/TitleHeader';

import { PrevButton, NextButton, ButtonsContainer, Container } from './styles';

const Sectors = ({ navigation, route }) => {
    const sliderWidth = Dimensions.get('window').width;
    const [activeSectorIndex, setActiveSectorIndex] = useState(0);
    const carouselRef = useRef(null);

    const { sectors } = route.params;

    const next = () => {
        carouselRef.current.snapToNext();
    };

    const prev = () => {
        carouselRef.current.snapToPrev();
    };

    return (
        <>
            <TitleHeader navigation={navigation} title={sectors[activeSectorIndex].name} />
            <Container>
                <ButtonsContainer>
                    <TouchableWithoutFeedback onPress={prev}>
                        <View>
                            <PrevButton>{'<'}</PrevButton>
                        </View>
                    </TouchableWithoutFeedback>
                    <TouchableWithoutFeedback onPress={next}>
                        <View>
                            <NextButton>{'>'}</NextButton>
                        </View>
                    </TouchableWithoutFeedback>
                </ButtonsContainer>

                <View style={{ flex: 1 }}>
                    <Carousel
                        onSnapToItem={(index) => setActiveSectorIndex(index)}
                        ref={carouselRef}
                        data={sectors}
                        renderItem={Sector}
                        sliderWidth={sliderWidth}
                        itemWidth={sliderWidth}
                        loop
                    />
                </View>
            </Container>
        </>
    );
};

export default Sectors;
