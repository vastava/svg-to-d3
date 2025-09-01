import * as d3 from 'd3';

const svg = d3.select('body').append('svg')
    .attr('width', 1020.6838341332004)
    .attr('height', 797.3671431501812)
    // .attr('viewBox', '13669.98697343427 -252.52262018830402 1020.6838341332004 797.3671431501812')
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
    .attr('x', 32.013026565730094)
    .attr('y', 655.542620188304)
    .attr('width', 334.934)
    .attr('height', 108.0881)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', '#494949');

svg.append('rect')
    .attr('x', 32.013026565730094)
    .attr('y', 655.542620188304)
    .attr('width', 334.934)
    .attr('height', 108.0881)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', 'url(#_export_3_rnb__hash_pattern_light_0)');

svg.append('rect')
    .attr('x', 218.0638265657301)
    .attr('y', 446.313920188304)
    .attr('width', 262.1885)
    .attr('height', 272.8741)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', '#fcfffe');

svg.append('rect')
    .attr('x', 368.1452265657301)
    .attr('y', 217.146020188304)
    .attr('width', 194.2085)
    .attr('height', 358.2848)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', '#494949');

svg.append('rect')
    .attr('x', 368.1452265657301)
    .attr('y', 217.146020188304)
    .attr('width', 194.2085)
    .attr('height', 358.2848)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', 'url(#_export_3_rnb__hash_pattern_light_0)');

svg.append('rect')
    .attr('x', 483.1178265657301)
    .attr('y', 83.767920188304)
    .attr('width', 411.5089)
    .attr('height', 190.5168)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', '#fcfffe');

// Draw lines
svg.append('line')
    .attr('x1', 34.57744202168267)
    .attr('y1', 915.644320188304)
    .attr('x2', 978.4468420216828)
    .attr('y2', 915.644320188304)
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5);

svg.append('line')
    .attr('x1', 34.66244202168267)
    .attr('y1', 334.821920188304)
    .attr('x2', 34.66244202168267)
    .attr('y2', 1018.375520188304)
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5);

// Draw curves
const curves = [
    [{x: 415.3112, y: 32.8852}, {x: 435.4817, y: 193.6991}, {x: 609.8596, y: 473.935}],
    [{x: 833.1909, y: 341.7398}, {x: 895.9752, y: 340.3963}, {x: 957.0687, y: 334.2483}],
    [{x: 764.0419, y: 561.827}, {x: 834.2379, y: 560.3249}, {x: 902.1148, y: 554.5691}],
    [{x: 225.3007, y: 754.1488}, {x: 329.6341, y: 699.0276}, {x: 485.7677, y: 255.0979}],
    [{x: 0.616, y: 760.8672}, {x: 267.0121, y: 748.4926}],
    [{x: 569.8393, y: 154.8854}, {x: 842.2209, y: 137.1417}],
    [{x: 196.8546, y: 211.1196}, {x: 271.9416, y: 344.8199}],
    [{x: 301.2303, y: 474.9932}, {x: 568.3009, y: 561.1301}]
];

curves.forEach(points => {
    const line = d3.line()
        .x(d => d.x)
        .y(d => d.y)
        .curve(d3.curveBasis);
    
    svg.append('path')
        .attr('d', line(points))
        .attr('stroke', '#1d1d1d')
        .attr('stroke-width', 3.5)
        .attr('fill', 'none');
});