// Small SVG charts, drawn from the budget data — no library, no network.
// Both builders return an SVG string the views drop into the page.

export function barChart(items, options = {}) {
  const width = options.width || 640;
  const height = options.height || 260;
  const padLeft = 64;
  const padBottom = 30;
  const padTop = 14;
  const chartWidth = width - padLeft - 16;
  const chartHeight = height - padTop - padBottom;
  const max = Math.max(...items.map((item) => item.value), 1);
  const slot = chartWidth / items.length;
  const barWidth = Math.min(46, slot * 0.62);

  let bars = "";
  let labels = "";
  items.forEach((item, i) => {
    const barHeight = Math.max(2, (item.value / max) * chartHeight);
    const x = padLeft + i * slot + (slot - barWidth) / 2;
    const y = padTop + chartHeight - barHeight;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barWidth.toFixed(1)}" height="${barHeight.toFixed(1)}" rx="4" fill="${item.color || "#1f7a4d"}"><title>${item.label}: ${item.display}</title></rect>`;
    labels += `<text x="${(padLeft + i * slot + slot / 2).toFixed(1)}" y="${(height - 8).toFixed(1)}" text-anchor="middle" font-size="11" fill="#4c5d55">${item.label}</text>`;
    bars += `<text x="${(padLeft + i * slot + slot / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#1c2b26">${item.display}</text>`;
  });

  const gridLines = [0.25, 0.5, 0.75, 1]
    .map((fraction) => {
      const y = padTop + chartHeight * (1 - fraction);
      return `<line x1="${padLeft}" y1="${y.toFixed(1)}" x2="${width - 16}" y2="${y.toFixed(1)}" stroke="#e8efe9" stroke-width="1"/>`;
    })
    .join("");

  return `<svg class="chart-box" viewBox="0 0 ${width} ${height}" role="img" aria-label="${options.ariaLabel || "Bar chart"}">${gridLines}${bars}${labels}</svg>`;
}

export function donutChart(items, options = {}) {
  const size = options.size || 220;
  const thickness = options.thickness || 30;
  const radius = size / 2 - thickness / 2 - 4;
  const center = size / 2;
  const total = items.reduce((sum, item) => sum + item.value, 0) || 1;
  const circumference = 2 * Math.PI * radius;

  let offset = 0;
  let segments = "";
  for (const item of items) {
    const fraction = item.value / total;
    const length = fraction * circumference;
    segments += `<circle cx="${center}" cy="${center}" r="${radius}" fill="none" stroke="${item.color}" stroke-width="${thickness}" stroke-dasharray="${length.toFixed(1)} ${(circumference - length).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${center} ${center})"><title>${item.label}: ${item.display}</title></circle>`;
    offset += length;
  }

  return `<svg class="chart-box" viewBox="0 0 ${size} ${size}" style="max-width:${size}px;margin:0 auto" role="img" aria-label="${options.ariaLabel || "Donut chart"}">${segments}<text x="${center}" y="${center - 4}" text-anchor="middle" font-size="22" font-weight="800" fill="#1c2b26">${options.centerTop || ""}</text><text x="${center}" y="${center + 18}" text-anchor="middle" font-size="11" fill="#4c5d55">${options.centerBottom || ""}</text></svg>`;
}
