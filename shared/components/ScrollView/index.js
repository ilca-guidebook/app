import React from 'react';
import { ScrollView as NativeScrollView } from 'react-native';

const ScrollView = (props) => {
    const { children } = props;

    return (
        <NativeScrollView
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ flexGrow: 1 }}
            {...props}>
            {children}
        </NativeScrollView>
    );
};

export default ScrollView;
