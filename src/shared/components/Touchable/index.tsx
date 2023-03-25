import React from 'react';
import { TouchableOpacity } from 'react-native';

interface ITouchable {
  children: JSX.Element;
  onPress: () => void;
  activeOpacity?: number;
}

const Touchable = (props: ITouchable) => {
  const { children, onPress, activeOpacity } = props;

  return (
    <TouchableOpacity activeOpacity={activeOpacity ?? 1} onPress={onPress}>
      {children}
    </TouchableOpacity>
  );
};

export default Touchable;
