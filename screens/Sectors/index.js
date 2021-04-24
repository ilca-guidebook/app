import React, { useRef } from 'react';
import { View, Dimensions, TouchableWithoutFeedback } from 'react-native';
import Carousel from 'react-native-snap-carousel';

import Sector from './Sector';
import TitleHeader from '../../shared/components/TitleHeader';

import { PrevButton, NextButton, ButtonsContainer, Container } from './styles';

const Sectors = ({ navigation, route }) => {
    const sliderWidth = Dimensions.get('window').width;
    const activeSectorRef = useRef(0);
    const carouselRef = useRef(null);

    const { sectors } = route.params;

    const next = () => {
        if (activeSectorRef.current === sectors.length - 1) {
            activeSectorRef.current = 0;
        } else {
            activeSectorRef.current++;
        }

        carouselRef.current.snapToItem(activeSectorRef.current);
    };

    const prev = () => {
        if (activeSectorRef.current === 0) {
            activeSectorRef.current = sectors.length - 1;
        } else {
            activeSectorRef.current--;
        }

        carouselRef.current.snapToItem(activeSectorRef.current);
    };

    return (
        <>
            <TitleHeader navigation={navigation} title={sectors[activeSectorRef.current].name} />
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
                        ref={carouselRef}
                        data={sectors}
                        renderItem={Sector}
                        sliderWidth={sliderWidth}
                        itemWidth={sliderWidth}
                    />
                </View>
            </Container>
        </>
    );
};

export default Sectors;
