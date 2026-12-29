import React from 'react';
import { render } from '@testing-library/react';
import { Highlight } from './Highlight.js';
import { SelectionRegion } from './SelectionRegion.js';

const textSelection = {
  selectionRectangles: [
    { top: 10, left: 20, width: 30, height: 40, regionId: 'first' },
    { top: 50, left: 60, width: 70, height: 80, regionId: 'first' },
    { top: 90, left: 100, width: 110, height: 120, regionId: 'second' },
  ],
};

describe('Highlight', () => {
  it('preserves default styling and region filtering', () => {
    const { container } = render(
      React.createElement(
        SelectionRegion,
        { regionId: 'first' },
        React.createElement(Highlight, { textSelection })
      )
    );
    const rectangles = container.querySelectorAll<HTMLElement>('.highlight-rectangle');

    expect(rectangles).toHaveLength(2);
    expect(rectangles[0].style.backgroundColor).toBe('orange');
    expect(rectangles[0].style.opacity).toBe('0.5');
    expect(rectangles[0].style.top).toBe('10px');
    expect(rectangles[0].style.width).toBe('30px');
  });

  it('applies custom styles to each rectangle while retaining unmodified defaults', () => {
    const style = Object.freeze({ opacity: 0.8, borderRadius: '4px', mixBlendMode: 'multiply' });
    const props = { textSelection, color: 'blue', style };
    const { container } = render(React.createElement(Highlight, props));
    const rectangles = container.querySelectorAll<HTMLElement>('.highlight-rectangle');

    expect(rectangles).toHaveLength(3);
    rectangles.forEach(rectangle => {
      expect(rectangle.style.opacity).toBe('0.8');
      expect(rectangle.style.borderRadius).toBe('4px');
      expect(rectangle.style.mixBlendMode).toBe('multiply');
      expect(rectangle.style.backgroundColor).toBe('blue');
      expect(rectangle.style.position).toBe('absolute');
    });
    expect(rectangles[1].style.left).toBe('60px');
    expect(rectangles[1].style.height).toBe('80px');
  });

  it('allows the style to override the color and updates styles on rerender', () => {
    const props = { textSelection, color: 'blue', style: { backgroundColor: 'red' } };
    const { container, rerender } = render(React.createElement(Highlight, props));
    const rectangle = container.querySelector<HTMLElement>('.highlight-rectangle');
    if (!rectangle) {
      throw new Error('missing highlight rectangle');
    }

    expect(rectangle.style.backgroundColor).toBe('red');
    rerender(React.createElement(Highlight, { textSelection, color: 'blue' }));
    expect(rectangle.style.backgroundColor).toBe('blue');
  });
});
