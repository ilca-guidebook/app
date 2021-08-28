import React from 'react';
import { TouchableOpacity } from 'react-native';

const Touchable = (props) => {
    const { children, onPress, ...restProps } = props;

    return (
        <TouchableOpacity activeOpacity={1} onPress={onPress} {...restProps}>
            {children}
        </TouchableOpacity>
    )
};

export default Touchable;
