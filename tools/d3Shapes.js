// tools/d3Shapes.js

// Create a drawing canvas; called once before drawing shapes.
function createSvgCanvas({ width, height, selector = 'body' }) {
  return `const svg = d3.select('${selector}').append('svg')
    .attr('width', ${width})
    .attr('height', ${height});`;
}

// Draw a circle
function drawCircle({ cx, cy, r, stroke = 'black', fill = 'none' }) {
  return `svg.append('circle')
    .attr('cx', ${cx})
    .attr('cy', ${cy})
    .attr('r', ${r})
    .attr('stroke', '${stroke}')
    .attr('fill', '${fill}');`;
}

// Draw a rectangle
function drawRect({ x, y, width, height, rx = 0, ry = 0, stroke = 'black', fill = 'none' }) {
  return `svg.append('rect')
    .attr('x', ${x})
    .attr('y', ${y})
    .attr('width', ${width})
    .attr('height', ${height})
    .attr('rx', ${rx})
    .attr('ry', ${ry})
    .attr('stroke', '${stroke}')
    .attr('fill', '${fill}');`;
}

// Draw a line segment
function drawLineSegment({ x1, y1, x2, y2, stroke = 'black' }) {
  return `svg.append('line')
    .attr('x1', ${x1})
    .attr('y1', ${y1})
    .attr('x2', ${x2})
    .attr('y2', ${y2})
    .attr('stroke', '${stroke}');`;
}

// Draw a text label
function drawText({ x, y, text, stroke = 'none', fontSize = 14 }) {
  const safeText = String(text).replace(/`/g, '\\`');
  return `svg.append('text')
    .attr('x', ${x})
    .attr('y', ${y})
    .attr('stroke', '${stroke}')
    .style('font-size', ${fontSize})
    .text(\`${safeText}\`);`;
}

// Draw a polyline from an array of points
function drawPathLine({ points, stroke = 'black', fill = 'none' }) {
  const pointsJson = JSON.stringify(points);
  return `{
    const data = ${pointsJson};
    const lineFunc = d3.line()
      .x(d => d.x)
      .y(d => d.y);
    svg.append('path')
      .attr('d', lineFunc(data))
      .attr('stroke', '${stroke}')
      .attr('fill', '${fill}');
  }`;
}

// Draw an arc; note that d3.arc() requires innerRadius, outerRadius,
// startAngle and endAngle:contentReference[oaicite:3]{index=3}.
function drawArc({ innerRadius, outerRadius, startAngle, endAngle, stroke = 'black', fill = 'none' }) {
  return `svg.append('path')
    .attr('d', d3.arc()
      .innerRadius(${innerRadius})
      .outerRadius(${outerRadius})
      .startAngle(${startAngle})
      .endAngle(${endAngle}))
    .attr('stroke', '${stroke}')
    .attr('fill', '${fill}');`;
}

function drawCurve({ points, curve = 'curveBasis', stroke = 'black', fill = 'none' }) {
  const pts = JSON.stringify(points);
  return `{
    const data = ${pts};
    const line = d3.line()
      .x(d => d.x)
      .y(d => d.y)
      .curve(d3.${curve});
    svg.append('path')
      .attr('d', line(data))
      .attr('stroke', '${stroke}')
      .attr('fill', '${fill}');
  }`;
}

export {
  createSvgCanvas,
  drawCircle,
  drawRect,
  drawLineSegment,
  drawText,
  drawPathLine,
  drawArc,
  drawCurve
};
