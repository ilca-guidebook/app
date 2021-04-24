import ILCAText, { ILCATextView } from '../../shared/styled/Texts';
import { StyleSheet } from 'react-native';
import styled from 'styled-components/native';

export const Title = styled.Text`
    font-size: 26px;
    font-weight: bold;
`;

export const SubTitle = styled.Text`
    font-size: 16px;
    font-weight: bold;
`;

export const HowtoGetThereHeader = styled.View`
    height: 64px;
    background-color: white;

    border-bottom-width: 2px;
    border-bottom-color: #dedede;

    border-top-width: 2px;
    border-top-color: #dedede;
`;

export const HowtoGetThereHeaderTxt = styled(ILCAText)`
    color: black;
    font-size: 20px;
    font-weight: 600;
    line-height: 40px;
    text-align: right;
    padding-right: 40px;
`;

export const DetailsSection = styled(ILCATextView)`
    color: black;
    padding: 24px 16px;
`;
export const DetailsItem = styled.View``;

export const PhotosSection = styled.View`
    background-color: white;
`;

export const CoverPhotoContainer = styled.View`
    flex-direction: row;
    margin-bottom: 30px;
`;

export const PhotosContainer = styled.View`
    align-items: stretch;
    justify-content: space-evenly;
    margin-top: 20px;
    margin-bottom: 20px;
    flex-direction: row;
`;

export const PhotosTxt = styled(ILCAText)`
    color: black;
    font-weight: 600;
    font-size: 20px;
    margin-top: 10px;
    margin-left: 40px;
`;

export const ImageContainer = styled.Image`
    position: relative;
    width: 32%;
    overflow: hidden;
    div {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        background-position: center;
        background-size: cover;
    }
`;
export const ImageContainerBefore = styled.View`
    padding-top: 32%;
`;

export const CoverImgContainer = styled.Image`
    position: relative;
    width: 100%;
    overflow: hidden;
    div {
        position: absolute;
        top: 0;
        left: 0;
        bottom: 0;
        right: 0;
        background-position: center;
        background-size: cover;
    }
`;
export const CoverImageContainerBefore = styled.View`
    padding-top: 50%;
`;

export const RoutesBtn = styled.TouchableOpacity`
    width: 216px;
    margin: auto;
    background-color: #315260;
    border-radius: 6px;
    padding: 4px;
    margin-bottom: 20px;
    margin-top: 20px;
`;

export const RoutesBtnTxt = styled(ILCAText)`
    color: white;
    text-align: center;
    padding: 6px;
    font-size: 16px;
    text-transform: capitalize;
`;
