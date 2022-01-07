import React, { useEffect, useRef } from 'react';
import * as Animatable from 'react-native-animatable';

const AnimatedIndicator = (props) => {
    const { children, height, delay = 0, duration = 500 } = props;
    const animateRef = useRef(null);

    useEffect(() => {
        let timeout = null;

        if (animateRef) {
            timeout = setTimeout(() => {
                animateRef.current.transitionTo({ height }, duration, 'ease-in');
            }, delay);
        }

        return () => {
            if (timeout) {
                clearTimeout(timeout);
                timeout = null;
            }
        }
    }, [animateRef]);

    return (
        <Animatable.View ref={animateRef} style={{ width: '100%', height: 1 }}>
            {children}
        </Animatable.View>
    );
};

export default AnimatedIndicator;
