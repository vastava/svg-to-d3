import * as d3 from 'd3';

// Create SVG canvas
const svg = d3.select('body').append('svg')
    .attr('width', 1020.6838341332004)
    .attr('height', 797.3671431501812)
    .attr('viewBox', '13669.98697343427 -252.52262018830402 1020.6838341332004 797.3671431501812')
    .style('background-color', 'rgb(249, 250, 251)');

// Define patterns and masks
const defs = svg.append('defs');

const mask = defs.append('mask')
    .attr('id', '_export_3_rnc_');

mask.append('rect')
    .attr('x', 0)
    .attr('y', 0)
    .attr('width', 8)
    .attr('height', 8)
    .attr('fill', 'white');

const maskGroup = mask.append('g')
    .attr('stroke-linecap', 'round')
    .attr('stroke', 'black');

maskGroup.append('line')
    .attr('x1', 0.6666666666666666)
    .attr('y1', 2)
    .attr('x2', 2)
    .attr('y2', 0.6666666666666666);

maskGroup.append('line')
    .attr('x1', 3.333333333333333)
    .attr('y1', 4.666666666666666)
    .attr('x2', 4.666666666666666)
    .attr('y2', 3.333333333333333);

maskGroup.append('line')
    .attr('x1', 6)
    .attr('y1', 7.333333333333333)
    .attr('x2', 7.333333333333333)
    .attr('y2', 6);

const pattern = defs.append('pattern')
    .attr('id', '_export_3_rnb__hash_pattern_light_0')
    .attr('width', 8)
    .attr('height', 8)
    .attr('patternUnits', 'userSpaceOnUse');

pattern.append('rect')
    .attr('x', 0)
    .attr('y', 0)
    .attr('width', 8)
    .attr('height', 8)
    .attr('fill', '#fcfffe')
    .attr('mask', 'url(#_export_3_rnc_)');

// Draw rectangles
svg.append('rect')
    .attr('x', 13701.987)
    .attr('y', 403.0201)
    .attr('width', 334.934)
    .attr('height', 108.0881)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', '#494949')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2);

svg.append('rect')
    .attr('x', 13701.987)
    .attr('y', 403.0201)
    .attr('width', 334.934)
    .attr('height', 108.0881)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', 'url(#_export_3_rnb__hash_pattern_light_0)')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2);

svg.append('rect')
    .attr('x', 13888.0508)
    .attr('y', 193.7914)
    .attr('width', 262.1885)
    .attr('height', 272.8741)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', '#fcfffe')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2)
    .attr('opacity', 0.75);

svg.append('rect')
    .attr('x', 14038.1322)
    .attr('y', -35.3765)
    .attr('width', 198.2085)
    .attr('height', 358.2848)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', '#494949')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2)
    .attr('opacity', 0.5);

svg.append('rect')
    .attr('x', 14038.1322)
    .attr('y', -35.3765)
    .attr('width', 198.2085)
    .attr('height', 358.2848)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', 'url(#_export_3_rnb__hash_pattern_light_0)')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2)
    .attr('opacity', 0.5);

svg.append('rect')
    .attr('x', 14153.1048)
    .attr('y', -168.7546)
    .attr('width', 411.5089)
    .attr('height', 190.5168)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', '#fcfffe')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2)
    .attr('opacity', 0.5);

// Draw lines and arrows
const lineGroup = svg.append('g')
    .attr('stroke-width', 3.5)
    .attr('stroke', '#1d1d1d')
    .attr('fill', 'none');

// Horizontal line with arrow
lineGroup.append('line')
    .attr('x1', 13704.5644)
    .attr('y1', 512.6242)
    .attr('x2', 14648.4338)
    .attr('y2', 512.6242);

lineGroup.append('path')
    .attr('d', 'M 14639.3405 507.3742 L 14648.4338 512.6242 L 14639.3405 517.8742');

// Vertical line with arrow
lineGroup.append('line')
    .attr('x1', 13704.6494)
    .attr('y1', -172.4983)
    .attr('x2', 13704.6494)
    .attr('y2', 511.0553);

lineGroup.append('path')
    .attr('d', 'M 13699.3994 -163.405 L 13704.6494 -172.4983 L 13709.8994 -163.405');

// Draw curves
const curves = [
    [[14117.298, -220.5226], [14101.1044, -118.0912], [14137.4686, -59.7087], [14291.8469, 89.481]],
    [[14535.1777, 89.2198], [14571.444, 88.8768], [14605.6353, 85.2423], [14658.6709, 82.7283]],
    [[14466.0287, 309.307], [14510.7887, 308.6429], [14540.4372, 307.0507], [14604.1016, 302.0491]],
    [[13927.2875, 502.6288], [13965.4427, 495.2469], [14006.5013, 485.1204], [14031.8209, 447.5076], [14057.5229, 410.0437], [14054.1661, 406.4065], [14086.7481, 313.7681], [14118.1622, 221.3273], [14148.3212, 88.7537], [14187.6473, 3.5779]],
    [[13702.2278, 507.3472], [13704.8441, 513.8449], [13832.7953, 513.8131], [13887.3329, 510.0898], [13941.0867, 499.6963]],
    [[14271.8393, -93.6374], [14274.2413, -96.0714], [14307.6445, -106.4948], [14363.8902, -109.6843], [14454.2209, -111.381]],
    [[13898.8546, -40.4034], [13898.8546, 43.5316], [13904.1146, 93.2673], [13973.9416, 198.328]],
    [[14003.2303, 223.4972], [14003.2303, 272.4831], [14068.2832, 321.469], [14123.9229, 339.414], [14270.3009, 340.6331]]
];

curves.forEach(curve => {
    const line = d3.line()
        .x(d => d[0])
        .y(d => d[1])
        .curve(d3.curveBasis);
    
    lineGroup.append('path')
        .attr('d', line(curve));
});