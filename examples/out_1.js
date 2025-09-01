import * as d3 from 'd3';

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
    .attr('fill', '#494949')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2);

svg.append('rect')
    .attr('x', 13701.987)
    .attr('y', 403.0201)
    .attr('width', 334.934)
    .attr('height', 108.0881)
    .attr('fill', 'url(#_export_3_rnb__hash_pattern_light_0)')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2);

svg.append('rect')
    .attr('x', 13888.0508)
    .attr('y', 193.7914)
    .attr('width', 262.1885)
    .attr('height', 272.8741)
    .attr('fill', '#fcfffe')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2)
    .attr('opacity', 0.75);

svg.append('rect')
    .attr('x', 14038.1322)
    .attr('y', -35.3765)
    .attr('width', 198.2085)
    .attr('height', 358.2848)
    .attr('fill', '#494949')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2)
    .attr('opacity', 0.5);

svg.append('rect')
    .attr('x', 14038.1322)
    .attr('y', -35.3765)
    .attr('width', 198.2085)
    .attr('height', 358.2848)
    .attr('fill', 'url(#_export_3_rnb__hash_pattern_light_0)')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2)
    .attr('opacity', 0.5);

svg.append('rect')
    .attr('x', 14153.1048)
    .attr('y', -168.7546)
    .attr('width', 411.5089)
    .attr('height', 190.5168)
    .attr('fill', '#fcfffe')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 2)
    .attr('opacity', 0.5);

// Draw horizontal arrow
svg.append('line')
    .attr('x1', 13704.5644)
    .attr('y1', 512.6242)
    .attr('x2', 14648.4338)
    .attr('y2', 512.6242)
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('stroke-linecap', 'round')
    .attr('stroke-linejoin', 'round');

svg.append('path')
    .attr('d', 'M 14639.3409 507.3742 L 14648.4338 512.6242 L 14639.3409 517.8742')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('fill', 'none');

// Draw vertical arrow
svg.append('line')
    .attr('x1', 13704.6494)
    .attr('y1', -172.4983)
    .attr('x2', 13704.6494)
    .attr('y2', 511.0553)
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('stroke-linecap', 'round')
    .attr('stroke-linejoin', 'round');

svg.append('path')
    .attr('d', 'M 13699.3994 -163.405 L 13704.6494 -172.4983 L 13709.8994 -163.405')
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('fill', 'none');

// Draw curved paths
const lineFunc = d3.line()
    .x(d => d.x)
    .y(d => d.y)
    .curve(d3.curveBasis);

svg.append('path')
    .attr('d', lineFunc([
        [14117.298, -220.5226],
        [14101.1044, -118.0912],
        [14137.4686, -59.7087],
        [14191.8459, 60.4814],
        [14291.2769, 89.6514]
    ]))
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('fill', 'none');

svg.append('path')
    .attr('d', lineFunc([
        [14535.1777, 89.2198],
        [14571.444, 89.3898],
        [14597.9618, 87.8763],
        [14658.6708, 82.7283]
    ]))
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('fill', 'none');

svg.append('path')
    .attr('d', lineFunc([
        [14466.0287, 309.307],
        [14506.2767, 308.171],
        [14536.2252, 306.4788],
        [14604.1016, 302.0491]
    ]))
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('fill', 'none');

svg.append('path')
    .attr('d', lineFunc([
        [13927.2875, 502.6288],
        [13965.4427, 495.2469],
        [14031.8209, 447.5076],
        [14086.7479, 313.7681],
        [14147.6474, 3.5779]
    ]))
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('fill', 'none');

svg.append('path')
    .attr('d', lineFunc([
        [13702.2278, 507.3472],
        [13704.844, 512.8445],
        [13787.6239, 514.7898],
        [13866.6239, 494.9726]
    ]))
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('fill', 'none');

svg.append('path')
    .attr('d', lineFunc([
        [14271.8393, -93.6374],
        [14274.2413, -96.0714],
        [14306.1592, -109.5682],
        [14363.0029, -112.3237],
        [14544.2209, -111.3811]
    ]))
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('fill', 'none');

svg.append('path')
    .attr('d', lineFunc([
        [13898.8546, -40.4034],
        [13898.8546, 43.5316],
        [13904.1146, 93.2673],
        [13973.9416, 198.3281]
    ]))
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('fill', 'none');

svg.append('path')
    .attr('d', lineFunc([
        [14003.2303, 223.4972],
        [14068.2832, 272.4831],
        [14123.9229, 290.4281],
        [14270.3009, 309.6332]
    ]))
    .attr('stroke', '#1d1d1d')
    .attr('stroke-width', 3.5)
    .attr('fill', 'none');