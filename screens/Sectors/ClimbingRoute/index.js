import React from 'react';
import { Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import Icon from '../../../shared/Icon';
import {
    RouteContainer,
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
    const { name, metaData } = routeData;
    const { stars, height, grade, bolts } = metaData;

    return (
        <>
            <RouteContainer>
                <RouteName>{`${index}. ${name}`}</RouteName>
                <StarsContainer>
                    <Stars>
                        {Array.from(Array(stars)).map((item, i) => (
                            <Icon key={`star-${i}`} name="star" size={24} color="#e1d3b6" />
                        ))}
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
            {!isLast && <LinearGradient colors={['transparent', 'rgba(0, 0, 0, 0.05)']} style={styles.linearBorder} />}
        </>
    );
};

export default ClimbingRoute;
