import styled from 'styled-components/native';
import * as TitleHeaderStyles from '../../shared/components/TitleHeader/styles';

export const SectorContainer = styled.SafeAreaView`
    background-color: #f2f2f2;
    flex: 1;
`;

export const CoverPhotoContainer = styled.View`
    position: relative;
    box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.25);
    elevation: 6;
    width: 100%;
    height: 250px;
`;

export const TitleWrapper = styled.View`
    flex-direction: row;
    justify-content: center;
    align-items: center;
`;

export const Title = styled(TitleHeaderStyles.Title)`
    flex: none;
    margin-right: 4px;
`;

export const ImageLoaderWrapper = styled.View`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    justify-content: center;
`;
