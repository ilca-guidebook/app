import { StackNavigationOptions } from '@react-navigation/stack';

const config = {
  animation: 'spring',
  config: {
    stiffness: 1000,
    damping: 500,
    mass: 3,
    overshootClamping: true,
    restDisplacementThreshold: 0.01,
    restSpeedThreshold: 0.01,
  },
};

const navigatorOptions = {
  transitionSpec: {
    open: config,
    close: config,
  },
} as StackNavigationOptions;

export default navigatorOptions;
