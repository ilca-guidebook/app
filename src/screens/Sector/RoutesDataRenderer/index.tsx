import React from 'react';
import { Svg, Polyline } from 'react-native-svg';

const SELECTED_LINE_COLOR = '#1ad34b';
const DEFAULT_LINE_COLOR = '#6247cb';

interface ILines {
  name: string;
  id: string;
  points: Array<{
    x: number;
    y: number;
  }>;
}

interface IProps {
  lines: ILines[];
  imageDimensions: { width: number; height: number };
  selectedRouteName: string;
  onLineClick: (name: string) => void;
}

const RoutesDataRenderer = ({ lines, imageDimensions, selectedRouteName, onLineClick }: IProps) => {
  if (!imageDimensions.width || !imageDimensions.height) {
    return null;
  }

  return (
    <Svg
      viewBox={`0 0 ${imageDimensions.width} ${imageDimensions.height}`}
      style={{
        position: 'absolute',
        zIndex: 2,
        ...imageDimensions,
      }}>
      {[...lines]
        .sort(({ name: routeName }) =>
          selectedRouteName && selectedRouteName.toLowerCase() === routeName.toLowerCase() ? 1 : -1
        )
        .map(({ id: lineId, points, name: lineName }) => {
          const linePoints = points.reduce(
            (acc, point) => `${acc} ${point.x * imageDimensions.width},${point.y * imageDimensions.height}`,
            ''
          );
          const isSelected = selectedRouteName && selectedRouteName.toLowerCase() === lineName.toLowerCase();
          const lineColor = isSelected ? SELECTED_LINE_COLOR : DEFAULT_LINE_COLOR;

          const lineStyles = {
            stroke: lineColor,
            fill: 'none',
            strokeWidth: 3,
          };

          return <Polyline key={lineId} points={linePoints} style={lineStyles} onPress={() => onLineClick(lineName)} />;
        })}
    </Svg>
  );
};

export default RoutesDataRenderer;
