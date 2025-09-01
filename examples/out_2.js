import * as d3 from 'd3';

const svg = d3.select('body').append('svg')
    .attr('width', 1020.6838341332004)
    .attr('height', 797.3671431501812)
    .attr('viewBox', '13669.98697343427 -252.52262018830402 1020.6838341332004 797.3671431501812')
    .attr('direction', 'ltr')
    .attr('stroke-linecap', 'round')
    .attr('stroke-linejoin', 'round')
    .attr('data-color-mode', 'light')
    .attr('class', 'tl-container tl-theme__force-sRGB tl-theme__light')
    .style('background-color', 'rgb(249, 250, 251)');

// Background
svg.append('rect')
    .attr('x', 0)
    .attr('y', 0)
    .attr('width', 1020.6838341332004)
    .attr('height', 797.3671431501812)
    .attr('fill', 'rgb(249, 250, 251)');

// First rectangle (dark gray)
svg.append('rect')
    .attr('x', 13701.987)
    .attr('y', 403.0201)
    .attr('width', 334.934)
    .attr('height', 108.0881)
    .attr('fill', '#494949')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2);

// Second rectangle (white)
svg.append('rect')
    .attr('x', 13888.0508)
    .attr('y', 193.7914)
    .attr('width', 262.1885)
    .attr('height', 272.8741)
    .attr('fill', '#fcfffe')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2)
    .attr('opacity', 0.75);

// Third rectangle (dark gray)
svg.append('rect')
    .attr('x', 14038.1322)
    .attr('y', -35.3765)
    .attr('width', 198.2085)
    .attr('height', 358.2848)
    .attr('fill', '#494949')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2)
    .attr('opacity', 0.5);

// Fourth rectangle (white)
svg.append('rect')
    .attr('x', 14153.1048)
    .attr('y', -168.7546)
    .attr('width', 411.5089)
    .attr('height', 190.5168)
    .attr('fill', '#fcfffe')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2)
    .attr('opacity', 0.5);

// Horizontal line
svg.append('line')
    .attr('x1', 13704.5644)
    .attr('y1', 512.6242)
    .attr('x2', 14648.4338)
    .attr('y2', 512.6242)
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('stroke-linecap', 'round')
    .attr('stroke-linejoin', 'round');

// Vertical line
svg.append('line')
    .attr('x1', 13704.6494)
    .attr('y1', -172.4983)
    .attr('x2', 13704.6494)
    .attr('y2', 511.0553)
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('stroke-linecap', 'round')
    .attr('stroke-linejoin', 'round');

// Curved paths
const paths = [
    // Path 1
    [
        {x: 14117.298, y: -220.5226},
        {x: 14101.1044, y: -118.0912},
        {x: 14137.4685, y: -59.7087},
        {x: 14173.8327, y: -1.3262},
        {x: 14291.7763, y: 89.2198}
    ],
    // Path 2
    [
        {x: 14535.1777, y: 89.2198},
        {x: 14571.444, y: 88.8768},
        {x: 14597.9618, y: 87.3633},
        {x: 14658.6709, y: 82.7283}
    ],
    // Path 3
    [
        {x: 14466.0287, y: 309.307},
        {x: 14506.7887, y: 308.171},
        {x: 14536.2252, y: 306.8049},
        {x: 14604.1016, y: 302.0491}
    ],
    // Path 4
    [
        {x: 13927.2875, y: 502.6288},
        {x: 13965.4427, y: 495.2469},
        {x: 14006.8209, y: 447.5077},
        {x: 14031.9222, y: 409.5069},
        {x: 14086.7481, y: 313.7682},
        {x: 14147.6472, y: 3.5779}
    ],
    // Path 5
    [
        {x: 13702.2278, y: 507.3472},
        {x: 13704.8441, y: 512.8449},
        {x: 13837.4963, y: 512.8131},
        {x: 13888.0339, y: 509.0898},
        {x: 13966.6239, y: 494.9726}
    ],
    // Path 6
    [
        {x: 14271.8393, y: -93.6374},
        {x: 14274.2413, y: -96.0714},
        {x: 14306.1592, y: -107.1342},
        {x: 14362.0029, y: -110.3237},
        {x: 14544.2209, y: -108.8309}
    ],
    // Path 7
    [
        {x: 13898.8546, y: -40.4034},
        {x: 13898.8546, y: 43.5316},
        {x: 13904.1146, y: 93.2673},
        {x: 13973.9416, y: 198.3278}
    ],
    // Path 8
    [
        {x: 14003.2303, y: 223.4972},
        {x: 14068.2832, y: 272.4831},
        {x: 14123.9229, y: 290.4281},
        {x: 14270.3009, y: 309.6332}
    ]
];

paths.forEach((pathData, index) => {
    const lineFunc = d3.line()
        .x(d => d.x)
        .y(d => d.y)
        .curve(d3.curveBasis);
    
    svg.append('path')
        .attr('d', lineFunc(pathData))
        .attr('stroke', '#1d1d1d')
        .attr('stroke-width', 3.5)
        .attr('fill', 'none')
        .attr('stroke-linecap', 'round')
        .attr('stroke-linejoin', 'round');
});