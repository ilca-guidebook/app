import styled from "styled-components/native";
import ILCAText from "../../shared/styled/Texts";

export const RoutesContainer = styled.View`
  align-items: center;
`;
export const TextContainer = styled.View`
  width: 220px;
  padding: 0 8px;
`;

export const IconsContainer = styled.View`
  height: 116px;
  width: 100%;
  justify-content: center;
`;

export const InfoText = styled(ILCAText)`
  color: #828282;
  font-size: 12px;
  line-height: 18px;
  text-align: center;
`;

// export const GradeIndicator = styled.View`
//   height: 100%;
//   background-color: ${props => props.color};
// `;
