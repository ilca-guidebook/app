import React from 'react';
import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Collapsible from 'react-native-collapsible';
import * as Animatable from 'react-native-animatable';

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
    BoltsCounter,
    RouteDescriptionCollapse,
    RouteDescriptionExtraData,
    styles,
} from './styles';

const ClimbingRoute = ({ routeData, index, isLast, isSelected, onClick }) => {
    const { name, description, stars, height, grade, bolts } = routeData;

    const hasHeightOrBolts = height || bolts;
    const hasCollapsibleDescription = hasHeightOrBolts || description;

    return (
        <Touchable onPress={onClick}>
            <Animatable.View transition="backgroundColor" style={styles.animatedBackground(isSelected, isLast)}>
                <RouteContainer>
                    <RouteName>{`${index}. ${name}`}</RouteName>
                    <Grade>{grade}</Grade>
                    <StarsContainer>
                        <Stars>
                            {!!stars &&
                                Array.from(Array(stars)).map((item, i) => (
                                    <Icon key={`star-${i}`} name="star" size={24} color="#e1d3b6" />
                                ))}
                        </Stars>
                    </StarsContainer>
                </RouteContainer>
                <Collapsible collapsed={!isSelected || !hasCollapsibleDescription} easing="easeInCubic">
                    <RouteDescriptionCollapse>
                        {!!description && (
                            <RouteDescription hasHeightOrBolts={hasHeightOrBolts}>{description}</RouteDescription>
                        )}
                        <RouteDescriptionExtraData>
                            {!!height && <Height>Height: {height}m</Height>}
                            {!!bolts && <BoltsCounter>Bolts: {bolts}</BoltsCounter>}
                        </RouteDescriptionExtraData>
                    </RouteDescriptionCollapse>
                </Collapsible>
            </Animatable.View>
        </Touchable>
    );
};

export default ClimbingRoute;
