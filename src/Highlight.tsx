import React, { CSSProperties, FunctionComponent, useContext } from 'react';
import { SelectionRegionContext } from './SelectionRegion.js';
import { TextSelection } from './TextSelection.js';

interface HighlightProps {
  textSelection: TextSelection;
  color?: string;
  style?: CSSProperties;
}

const Highlight: FunctionComponent<HighlightProps> = ({ textSelection, color, style }) => {
  const regionId = useContext(SelectionRegionContext);
  return (
    <>
      {textSelection.selectionRectangles
        .filter(rectangle =>
          rectangle.regionId && regionId ? rectangle.regionId === regionId : true
        )
        .map(selectionRectangle => {
          const rectangleStyle: CSSProperties = {
            top: selectionRectangle.top,
            left: selectionRectangle.left,
            width: selectionRectangle.width,
            height: selectionRectangle.height,
            padding: 0,
            margin: 0,
            position: 'absolute',
            display: 'block',
            mixBlendMode: 'darken',
            opacity: 0.5,
            backgroundColor: color || 'orange',
            zIndex: 1,
            ...style,
          };
          return (
            <div
              className="highlight-rectangle"
              style={rectangleStyle}
              key={[selectionRectangle.top, selectionRectangle.left].join('')}
            />
          );
        })}
    </>
  );
};

export { Highlight };
