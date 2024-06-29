import React, { useRef } from 'react';
import { TouchableWithoutFeedback } from 'react-native-gesture-handler';
import { LinearGradient } from 'expo-linear-gradient';
import { observer } from 'mobx-react';
import { View } from 'react-native';

import cragStore, { ICrag } from '@/stores/cragStore';

import Icon from '../../../../shared/components/Icon';
import { ROUTE_TYPE_ICONS_MAP } from '../../../../../lib/enums/routeTypes';
import GradesTable from '../../../../shared/components/GradesTable';
import { Container, Title, IconsContainer, styles } from './styles';
import { sectorGrades } from '../../../../../lib/utils/sectorHelpers';

interface IProps {
  isLast: boolean;
  navigation: any;
  crag: ICrag;
  searchValue: string;
}

const CragItem = (props: IProps) => {
  const { isLast, navigation, crag } = props;
  const { name, sectors, routesTypes = [] } = crag;

  const gradesCount = sectorGrades(sectors);

  const routesTypesIcons = routesTypes.map((type) => ROUTE_TYPE_ICONS_MAP[type]);

  return (
    <View>
      <TouchableWithoutFeedback
        onPress={() => {
          cragStore.setSelectedCragId(crag.id);
          navigation.navigate('Crag');
        }}>
        <Container>
          <Title>{name}</Title>
          <GradesTable gradesCount={gradesCount} />
          {!isLast && <LinearGradient colors={['transparent', 'rgba(0, 0, 0, 0.05)']} style={styles.linearBorder} />}
          {routesTypesIcons.length > 0 && (
            <IconsContainer>
              {routesTypesIcons.map((icon) => (
                <Icon key={icon} style={{ marginVertical: 2 }} name={icon} size={20} color="#315260" />
              ))}
            </IconsContainer>
          )}
        </Container>
      </TouchableWithoutFeedback>
    </View>
  );
};

export default observer(CragItem);
