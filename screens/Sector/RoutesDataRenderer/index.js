import React from 'react';
import { Svg, Polyline } from 'react-native-svg';

const SELECTED_LINE_COLOR = '#1ad34b';
const DEFAULT_LINE_COLOR = '#6247cb';
const RoutesDataRenderer = ({ lines, imageDimensions, selectedRoute }) => {
    return (
        <Svg
            viewBox={`0 0 ${imageDimensions.width} ${imageDimensions.height}`}
            style={{
                position: 'absolute',
                zIndex: 2,
                ...imageDimensions,
            }}>
            {lines.map(({ id: lineId, points }, index) => {
                const linePoints = points.reduce(
                    (acc, point) => `${acc} ${point.x * imageDimensions.width},${point.y * imageDimensions.height}`,
                    ''
                );
                const lineColor = selectedRoute === index ? SELECTED_LINE_COLOR : DEFAULT_LINE_COLOR;

                return (
                    <Polyline
                        key={lineId}
                        points={linePoints}
                        style={{ stroke: lineColor, fill: 'none', strokeWidth: 2 }}
                    />
                );
            })}
        </Svg>
    );
};

export default RoutesDataRenderer;
