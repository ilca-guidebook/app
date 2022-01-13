import styled from 'styled-components/native';
import { Dimensions } from 'react-native';
import ILCAText from './Texts';

const TEXT_LENGTH = Dimensions.get('window').height;
const TEXT_HEIGHT = 70;
const OFFSET = TEXT_LENGTH / 2 - TEXT_HEIGHT / 2;

export const ScreenTitleWrapper = styled.View`
    position: absolute;
    top: 0px;
    left: 10px;
    flex-wrap: nowrap;
    text-align: center;
    align-items: center;
    width: ${`${TEXT_LENGTH}px`};
    height: ${`${TEXT_HEIGHT}px`};
    z-index: 0;
    transform: ${`rotate(-90deg) translateX(-${OFFSET}px) translateY(${OFFSET}px)`};
    /* background-color: black; */
`;

export const ScreenTitle = styled(ILCAText)`
    font-size: 48px;
    line-height: ${`${TEXT_HEIGHT}px`};
    text-align: right;
    text-transform: uppercase;
`;
