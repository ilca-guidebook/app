/* eslint-disable no-extra-boolean-cast */
// import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { TouchableWithoutFeedback } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from '../Icon';

import { Title, TitleWrapper, Spacer, styles, BackArrow } from './styles';

interface IHeaderProps {
  title?: string;
  children?: JSX.Element;
  navigation: any; // TODO: Change prop type
  rightIcon?: JSX.Element;
}

const TitleHeader = (props: IHeaderProps) => {
  const { title, children, navigation, rightIcon } = props;

  return (
    <SafeAreaView edges={['top']} style={styles.safeAreaContainer}>
      <TitleWrapper>
        <TouchableWithoutFeedback onPress={() => navigation.goBack()}>
          <BackArrow>
            <Icon name="back_arrow" color="#F2F2F2" size={20} />
          </BackArrow>
        </TouchableWithoutFeedback>
        {!!title ? <Title>{title}</Title> : children}
        {!!rightIcon ? rightIcon : <Spacer />}
      </TitleWrapper>
    </SafeAreaView>
  );
};

export default TitleHeader;
