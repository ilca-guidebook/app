import React from 'react';
import { observer } from 'mobx-react';
import Touchable from '../../../shared/components/Touchable';

import cragStore from '../../../stores/cragStore';
import ILCAText from '../../../shared/styled/Texts';

import { Container, SectorItem } from './styles';

const SectorsDialog = (props) => {
    const { onSectorClick } = props;
    const { cragSectors } = cragStore;

    return (
        <Container>
            {cragSectors.map((sector) => {
                const { id, name } = sector;

                return (
                    <Touchable key={`sector-${id}`} onPress={() => onSectorClick(id)}>
                        <SectorItem>
                            <ILCAText fontSize={18}>{name}</ILCAText>
                        </SectorItem>
                    </Touchable>
                );
            })}
        </Container>
    );
};

export default observer(SectorsDialog);
