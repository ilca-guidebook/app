import React, { useState } from 'react';
import { Image, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Collapsible from 'react-native-collapsible';

import Touchable from '../../../shared/components/Touchable';
import Icon from '../../../shared/Icon';
import {
    RouteContainer,
    RouteDescription,
    RouteName,
    Stars,
    Height,
    Grade,
    StarsContainer,
    BoltsContainer,
    BoltsCounter,
    styles,
} from './styles';
import quickdrawIcon from '../../../assets/images/quickdraws/Quickdraw.png';

const ClimbingRoute = ({ routeData, index, isLast }) => {
    const [isDescriptionOpen, setDescriptionVisibility] = useState(false);
    const { name, description, stars, height, grade, bolts } = routeData;

    const toggleDescriptionVisibility = (prevState) => {
        if (description) {
            return !prevState;
        }
    }

    return (
        <>
            <Touchable onPress={() => setDescriptionVisibility(toggleDescriptionVisibility)}>
                <View>
                    <RouteContainer>
                        <RouteName>{`${index}. ${name}`}</RouteName>
                        <StarsContainer>
                            <Stars>
                                {!!stars && (
                                    Array.from(Array(stars)).map((item, i) => (
                                        <Icon key={`star-${i}`} name="star" size={24} color="#e1d3b6" />
                                    ))
                                )}
                            </Stars>
                        </StarsContainer>
                        <Height>{height ? `${height}m` : ''}</Height>
                        <Grade>{grade}</Grade>
                        <BoltsContainer>
                            {!!bolts && (
                                <>
                                    <Image source={quickdrawIcon} />
                                    <BoltsCounter>{bolts}</BoltsCounter>
                                </>
                            )}
                        </BoltsContainer>
                    </RouteContainer>
                    <Collapsible collapsed={!isDescriptionOpen} easing="easeInCubic">
                        <RouteDescription>{description}</RouteDescription>
                    </Collapsible>
                </View>
            </Touchable>
            {!isLast && <LinearGradient colors={['transparent', 'rgba(0, 0, 0, 0.05)']} style={styles.linearBorder} />}
        </>
    );
};

export default ClimbingRoute;
