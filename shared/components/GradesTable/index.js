import React from "react";

import AnimatedIndicator from "../AnimatedIndicator";
import { Container, GradeContainer, GradeCount, GradeIndicator, GradeCagtegory } from "./styles";
import { maxGradeCount, gradeColor } from "../../lib/sectorHelpers";
import { toJS } from "mobx";

const MAX_INDICATOR_HEIGHT = 48;

const GradesTable = props => {
  const { gradesCount, gradeIndicatorsToShow = {}, style, wide = false } = props;
  const highestGradeCount = maxGradeCount(gradesCount);

  /*
  boris -
  // TODO - pass in a list of grades to show in the props // and then here only if it's
    in the list to show it // also change the class name from GradeCount to something more
    meaningful and // change the width to be more dynamic then the icons and separate by
    type of route (sport, boulder, etc)
  */

  const width = wide ? 320 : 160;
  return (
    <Container style={{ width, ...style }}>
      {Object.entries(gradesCount).map(([grade, value], index) => {
        const indicatorHeight = (value / highestGradeCount) * MAX_INDICATOR_HEIGHT;

        return (
          <GradeContainer key={`${grade}-${value}`}>
            <GradeCount>{value}</GradeCount>
            <AnimatedIndicator delay={150 * index} height={indicatorHeight}>
              <GradeIndicator color={gradeColor(grade)} />
              {gradeIndicatorsToShow[grade] && <GradeCagtegory>{grade}</GradeCagtegory>}
            </AnimatedIndicator>
          </GradeContainer>
        );
      })}
    </Container>
  );
};

export default GradesTable;
