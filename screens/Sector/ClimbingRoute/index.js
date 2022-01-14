import React from 'react';
import { Image, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Collapsible from 'react-native-collapsible';

import Touchable from '../../../shared/components/Touchable';
import Icon from '../../../shared/components/Icon';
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

const ClimbingRoute = ({ routeData, index, isLast, isSelected, onClick }) => {
    const { name, description, stars, height, grade, bolts } = routeData;

    return (
        <>
            <Touchable onPress={onClick}>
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
                    <Collapsible collapsed={!isSelected || !description} easing="easeInCubic">
                        <RouteDescription>{description}</RouteDescription>
                    </Collapsible>
                </View>
            </Touchable>
            {!isLast && <LinearGradient colors={['transparent', 'rgba(0, 0, 0, 0.05)']} style={styles.linearBorder} />}
        </>
    );
};

export default ClimbingRoute;
