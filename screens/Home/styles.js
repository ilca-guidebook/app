import { StyleSheet, Dimensions } from 'react-native';

// eslint-disable-next-line import/prefer-default-export
export const styles = StyleSheet.create({
    map: {
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height,
    },
});