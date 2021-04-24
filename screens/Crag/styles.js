import styled from 'styled-components/native';
import ILCAText from '../../shared/styled/Texts';

export const Header = styled.SafeAreaView`
    background-color: #315260;
    box-shadow: 0px 1px 4px rgba(0, 0, 0, 0.25);
    elevation: 6;
    z-index: 1;
`;

export const TitleWrapper = styled.View`
    background-color: #4386a0;
`;

export const Title = styled(ILCAText)`
    font-size: 24px;
    line-height: 30px;
    text-align: center;
    color: #f2f2f2;
`;

export const BackArrow = styled.View`
    position: absolute;
    left: 18px;
    top: 3px;
    background-color: blue;
    width: 24px;
    height: 24px;
`;

export const CoverPhotoContainer = styled.View`
    margin-bottom: 30px;
    box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.25);
    elevation: 6;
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

export const HowtoGetThereHeader = styled.View`
    height: 64px;
    background-color: white;

    border-bottom-width: 2px;
    border-bottom-color: #dedede;

    border-top-width: 2px;
    border-top-color: #dedede;
`;

export const HowtoGetThereHeaderTxt = styled(ILCAText)`
    color: #132b3e;
    font-size: 20px;
    font-weight: 600;
    line-height: 40px;
    text-align: right;
    padding-right: 40px;
`;

export const DetailsSection = styled.View`
    padding: 24px 16px;
`;

export const DetailsItem = styled.View``;

export const PhotosSection = styled.View`
    background-color: white;
    padding: 20px 16px;
`;

export const PhotosTxt = styled(ILCAText)`
    color: #132b3e;
    font-size: 20px;
    line-height: 24px;
    margin-bottom: 16px;
`;

export const PhotosContainer = styled.View`
    flex-direction: row;
    margin: 0 -8px;
`;

export const ImageContainer = styled.View`
    position: relative;
    width: 33.3333%;
    padding: 0 8px;
    box-shadow: 4px 4px 4px rgba(0, 0, 0, 0.25);
    elevation: 6;
`;
