import ILCAText, { ILCATextView } from "../../shared/styled/Texts";
import { StyleSheet } from "react-native";
import styled from "styled-components/native";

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

export const PhotosContainer = styled.View`
  display: flex;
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
  display: "flex";
`;

export const styles = StyleSheet.create({
  logo: {
    width: 104,
    height: 104
  }
});
