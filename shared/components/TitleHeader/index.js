/* eslint-disable no-extra-boolean-cast */
import React from 'react';
import { TouchableWithoutFeedback } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '../Icon';

import { Title, TitleWrapper, BackArrow, Spacer, styles } from './styles';

const TitleHeader = (props) => {
    const { title, children, navigation } = props;

    return (
        <SafeAreaView style={styles.safeAreaContainer}>
            <TitleWrapper>
                <TouchableWithoutFeedback onPress={() => navigation.goBack()}>
                    <BackArrow>
                        <Icon name="back_arrow" color="#F2F2F2" size={20} />
                    </BackArrow>
                </TouchableWithoutFeedback>
                {!!title // Boolean case as android renders it as text instead of boolean
                    ? <Title>{title}</Title>
                    : children
                }
                <Spacer />
            </TitleWrapper>
        </SafeAreaView>
    );
};

export default TitleHeader;
