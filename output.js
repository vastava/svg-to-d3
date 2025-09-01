Here's the complete D3.js code that recreates the SVG:

```javascript
import * as d3 from 'd3';

const svg = d3.select('body').append('svg')
    .attr('width', 1010.4468009943193)
    .attr('height', 749.3427943228176)
    .attr('viewBox', '14993.814322532377 -207.851691534903 1010.4468009943193 749.3427943228176')
    .style('background-color', 'rgb(249, 250, 251)');

// First rectangle (dark with hash pattern)
svg.append('rect')
    .attr('x', 32)
    .attr('y', 607.5183)
    .attr('width', 334.934)
    .attr('height', 108.0881)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', '#494949');

// Second rectangle (white)
svg.append('rect')
    .attr('x', 186.0638)
    .attr('y', 398.2901)
    .attr('width', 262.1885)
    .attr('height', 272.8741)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', '#fcfffe')
    .attr('opacity', 0.75);

// Third rectangle (dark with hash pattern)
svg.append('rect')
    .attr('x', 368.1452)
    .attr('y', 169.1222)
    .attr('width', 198.2085)
    .attr('height', 358.2848)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', '#494949')
    .attr('opacity', 0.5);

// Fourth rectangle (white)
svg.append('rect')
    .attr('x', 483.1179)
    .attr('y', 35.7441)
    .attr('width', 411.5089)
    .attr('height', 190.5168)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', '#fcfffe')
    .attr('opacity', 0.5);

// Rectangle outlines
svg.append('rect')
    .attr('x', 32)
    .attr('y', 607.5183)
    .attr('width', 334.934)
    .attr('height', 108.0881)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', 'none')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2);

svg.append('rect')
    .attr('x', 186.0638)
    .attr('y', 398.2901)
    .attr('width', 262.1885)
    .attr('height', 272.8741)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', 'none')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2);

svg.append('rect')
    .attr('x', 368.1452)
    .attr('y', 169.1222)
    .attr('width', 198.2085)
    .attr('height', 358.2848)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', 'none')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2);

svg.append('rect')
    .attr('x', 483.1179)
    .attr('y', 35.7441)
    .attr('width', 411.5089)
    .attr('height', 190.5168)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', 'none')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2);

// Horizontal axis line
svg.append('line')
    .attr('x1', 34.5775)
    .attr('y1', 717.1425)
    .attr('x2', 978.4469)
    .attr('y2', 717.1425)
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('stroke-linecap', 'round')
    .attr('stroke-linejoin', 'round');

// Vertical axis line
svg.append('line')
    .attr('x1', 34.5775)
    .attr('y1', 34.5775)
    .attr('x2', 34.5775)
    .attr('y2', 717.1425)
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('stroke-linecap', 'round')
    .attr('stroke-linejoin', 'round');

// Arrowheads
const rightArrow = d3.symbol().type(d3.symbolTriangle).size(100);
svg.append('path')
    .attr('d', rightArrow)
    .attr('transform', 'translate(978.4469, 717.1425) rotate(90)')
    .attr('fill', '#1d1d1d');

const upArrow = d3.symbol().type(d3.symbolTriangle).size(100);
svg.append('path')
    .attr('d', upArrow)
    .attr('transform', 'translate(34.5775, 34.5775) rotate(0)')
    .attr('fill', '#1d1d1d');

// Curved lines
const curve1 = d3.line()
    .x(d => d.x)
    .y(d => d.y)
    .curve(d3.curveBasis);
svg.append('path')
    .attr('d', curve1([
        {x: 222.3008, y: 491.8935},
        {x: 260.178, y: 437.3558},
        {x: 284.127, y: 399.496},
        {x: 316.709, y: 306.8576},
        {x: 350.1784, y: 213.044},
        {x: 380.3374, y: 81.4704},
        {x: 419.6636, y: -3.7054}
    ]))
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('fill', 'none')
    .attr('stroke-linecap', 'round')
    .attr('stroke-linejoin', 'round');

const curve2 = d3.line()
    .x(d => d.x)
    .y(d => d.y)
    .curve(d3.curveBasis);
svg.append('path')
    .attr('d', curve2([
        {x: 34.6323, y: 509.4911},
        {x: 164.2484, y: 509.4594},
        {x: 218.7806, y: 505.7361}
    ]))
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('fill', 'none')
    .attr('stroke-linecap', 'round')
    .attr('stroke-linejoin', 'round');

const curve3 = d3.line()
    .x(d => d.x)
    .y(d => d.y)
    .curve(d3.curveBasis);
svg.append('path')
    .attr('d', curve3([
        {x: 602.852, y: 406.666},
        {x: 636.2819, y: 396.2425},
        {x: 692.5276, y: 393.053}
    ]))
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('fill', 'none')
    .attr('stroke-linecap', 'round')
    .attr('stroke-linejoin', 'round');
```