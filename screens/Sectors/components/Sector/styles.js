import styled from 'styled-components/native';
import ILCAText from '../../../../shared/styled/Texts';

export const SectorContainer = styled.View`
    height: auto;
    min-height: 100%;
    background-color: #f2f2f2;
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

export const CoverPhotoContainer = styled.View`
    flex-direction: row;
    margin-bottom: 30px;
`;

export const CoverImageContainerBefore = styled.View`
    padding-top: 50%;
`;

export const SectorName = styled(ILCAText)`
    font-size: 22px;
`;
