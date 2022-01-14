import React, { useState } from 'react';
import { Image } from 'react-native';

import { Container } from './styles';

const AutoDimensionImage = (props) => {
    const { source, containerStyles = {}, imageStyle = {}, onLoad, onDimensionsCalculated } = props;
    const [style, setStyle] = useState({ opacity: 0 });

    const calculateStyle = (containerWidth, w, h) => {
        const { ratio, height, width } = props;
        const imageRatio = w / h;
        const calculatedStyle = {};

        calculatedStyle.width = containerWidth;
        calculatedStyle.height = (containerWidth * h) / w;

        if (ratio) {
            calculatedStyle.width = containerWidth;
            calculatedStyle.height = containerWidth * ratio;
        } else if (height) {
            calculatedStyle.width = height * imageRatio;
            calculatedStyle.height = height;
        } else if (width) {
            calculatedStyle.width = width;
            calculatedStyle.height = width / imageRatio;
        }

        if (onDimensionsCalculated) {
            onDimensionsCalculated(calculatedStyle);
        }

        return calculatedStyle;
    };

    const onLayout = (event) => {
        const containerWidth = event.nativeEvent.layout.width;

        if (typeof source !== 'number') {
            Image.getSize(typeof source !== 'string' ? source.uri : source, (w, h) => {
                setStyle({
                    ...calculateStyle(containerWidth, w, h),
                    opacity: 1,
                });
            });
        } else {
            const imageDimension = Image.resolveAssetSource(source);

            setStyle({
                ...calculateStyle(containerWidth, imageDimension.width, imageDimension.height),
                opacity: 1,
            });
        }
    };

    const imageSource = typeof source !== 'string' ? source : { uri: source };

    if (!source) {
        return null;
    }

    return (
        <Container onLayout={onLayout} style={containerStyles}>
            <Image source={imageSource} style={[style, imageStyle]} onLoad={onLoad} />
        </Container>
    );
};

export default AutoDimensionImage;
