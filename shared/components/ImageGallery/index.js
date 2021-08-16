import React, { useState, useEffect, useImperativeHandle } from 'react';
import { Modal, BackHandler, SafeAreaView, TouchableOpacity } from 'react-native';
import ImageViewer from 'react-native-image-zoom-viewer';

import Icon from '../../Icon';
import { BackArrowWrapper } from './styles';

const ImageGallery = React.forwardRef((props, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const [images, setImages] = useState(null);
    const [initIndex, setInitIndex] = useState(0);
    const { galleryProps = {} } = props;

    useImperativeHandle(
        ref,
        () => ({
            open(imagesList, iIndex = 0) {
                setImages(imagesList.map((imageUrl) => ({ url: imageUrl })));
                setInitIndex(iIndex);
                setIsOpen(true);
            }
        }));
        

    const onBackPress = () => {
        if (isOpen) {
            setIsOpen(false);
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

    const onClose = () => {
        setImages([]);
        setInitIndex(0);
        setIsOpen(false);
    };

    return (
        <Modal ref={ref} visible={isOpen} transparent>
            <ImageViewer
                index={initIndex}
                enableSwipeDown
                onCancel={() => onClose()}
                imageUrls={images}
                {...galleryProps} />
            <BackArrowWrapper>
                <TouchableOpacity activeOpacity={1} onPress={onClose}>
                    <Icon name="close" color="#FFFFFF" size={20} />
                </TouchableOpacity>
            </BackArrowWrapper>
        </Modal>
    );
});

export default ImageGallery;
