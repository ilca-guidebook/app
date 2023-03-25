import styled from 'styled-components/native';
import { StyleSheet } from 'react-native';
import ILCAText from '../../shared/styled/Texts';

export const Container = styled.View`
  width: 100%;
  backgroundcolor: #f2f2f2;
  flex: 1;
`;

export const CoverPhotoContainer = styled.View`
  position: relative;
  margin-bottom: 30px;
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.25);
  elevation: 6;
  justify-content: center;
`;

export const CoverImageLoaderWrapper = styled.View`
  width: 100%;
  height: 200px;
  justify-content: center;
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

export const HowToGetThereSection = styled.View`
  padding: 4px 16px;
  background-color: white;

  border-bottom-width: 2px;
  border-bottom-color: #dedede;

  border-top-width: 2px;
  border-top-color: #dedede;
`;

export const HowtoGetThereHeader = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

export const HowToGetThereHeaderRight = styled.View`
  align-items: flex-end;
`;

export const HowToGetThereContent = styled.View`
  margin: 16px 0;
`;

export const ApproachTxt = styled(ILCAText)`
  color: #132b3e;
  font-size: 20px;
  font-weight: 600;
  line-height: 40px;
  text-align: right;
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

export const CragFeatureWrapper = styled.View`
  margin-bottom: ${(props) => (props.isLast ? '0' : '12px')};
`;

export const CragFeaturesText = styled(ILCAText)`
  font-family: montserrat_400;
  font-size: 16px;
`;

export const CragFeatureName = styled(CragFeaturesText)`
  font-family: montserrat_500;
`;

export const DownloadIcon = styled.View`
  flex: 0.3;
  align-items: flex-end;
`;

export const DeleteIcon = styled(DownloadIcon)``;
