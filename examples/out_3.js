import * as d3 from 'd3';

// Create SVG canvas
const svg = d3.select('body').append('svg')
    .attr('width', 1020.6838341332004)
    .attr('height', 797.3671431501812)
    // .attr('viewBox', '13669.98697343427 -252.52262018830402 1020.6838341332004 797.3671431501812')
    .style('background-color', 'rgb(249, 250, 251)')
    .attr('stroke-linecap', 'round')
    .attr('stroke-linejoin', 'round');

// Background
svg.append('rect')
    .attr('x', 0)
    .attr('y', 0)
    .attr('width', 1020.6838341332004)
    .attr('height', 797.3671431501812)
    .attr('fill', 'rgb(249, 250, 251)');

// Rectangles
svg.append('rect')
    .attr('x', 32.013026565730095)
    .attr('y', 655.542479361877)
    .attr('width', 334.934)
    .attr('height', 108.0881)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', '#494949')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2);

svg.append('rect')
    .attr('x', 218.0648265657301)
    .attr('y', 446.313779361877)
    .attr('width', 262.1885)
    .attr('height', 272.8741)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', '#fcfffe')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2)
    .attr('opacity', 0.75);

svg.append('rect')
    .attr('x', 368.1462265657301)
    .attr('y', 217.145879361877)
    .attr('width', 198.2085)
    .attr('height', 358.2848)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', '#494949')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2)
    .attr('opacity', 0.5);

svg.append('rect')
    .attr('x', 483.1188265657301)
    .attr('y', 83.767779361877)
    .attr('width', 411.5089)
    .attr('height', 190.5168)
    .attr('rx', 4)
    .attr('ry', 4)
    .attr('fill', '#fcfffe')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2)
    .attr('opacity', 0.5);

// Lines and arrows
const lineFunc = d3.line()
    .x(d => d.x)
    .y(d => d.y);

// Horizontal axis
svg.append('path')
    .attr('d', lineFunc([
        {x: 34.577426565730095, y: 915.642579361877},
        {x: 973.1968265657301, y: 915.642579361877}
    ]))
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('fill', 'none');

// Horizontal arrow
svg.append('path')
    .attr('d', lineFunc([
        {x: 973.1968265657301, y: 910.392579361877},
        {x: 978.4468265657301, y: 915.642579361877},
        {x: 973.1968265657301, y: 920.892579361877}
    ]))
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('fill', 'none');

// Vertical axis
svg.append('path')
    .attr('d', lineFunc([
        {x: 32.577426565730095, y: 334.821879361877},
        {x: 32.577426565730095, y: 1013.125479361877}
    ]))
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('fill', 'none');

// Vertical arrow
svg.append('path')
    .attr('d', lineFunc([
        {x: 27.327426565730095, y: 1013.125479361877},
        {x: 32.577426565730095, y: 1018.375479361877},
        {x: 37.827426565730095, y: 1013.125479361877}
    ]))
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('fill', 'none');

// Curved paths
const paths = [
    [{x: 414.3110265657301, y: 32.176779361877}, {x: 434.4815265657301, y: 192.990579361877}, {x: 588.8594265657301, y: 473.226379361877}],
    [{x: 832.1907265657301, y: 341.697579361877}, {x: 894.9748265657301, y: 340.354079361877}],
    [{x: 763.0417265657301, y: 561.784779361877}, {x: 833.1146265657301, y: 560.026679361877}],
    [{x: 224.3005265657301, y: 754.106579361877}, {x: 324.8338265657301, y: 698.985379361877}, {x: 484.2606265657301, y: 255.055479361877}],
    [{x: 32.240926565730095, y: 759.825079361877}, {x: 296.6370265657301, y: 747.450479361877}],
    [{x: 569.8123265657301, y: 159.140279361877}, {x: 662.1762265657301, y: 142.453979361877}],
    [{x: 195.8278265657301, y: 212.377279361877}, {x: 201.0878265657301, y: 346.047979361877}, {x: 276.1748265657301, y: 584.779379361877}],
    [{x: 300.2035265657301, y: 475.874679361877}, {x: 420.8961265657301, y: 542.805579361877}, {x: 567.2739265657301, y: 629.941579361877}]
];

paths.forEach(path => {
    svg.append('path')
        .attr('d', lineFunc(path))
        .attr('stroke', '#1d1d1d')
        .attr('stroke-width', 3.5)
        .attr('fill', 'none');
});