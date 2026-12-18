// code.js

figma.showUI(__html__, {
  width: 380,
  height: 520,
});

figma.ui.onmessage = (msg) => {
  if (!msg || typeof msg !== 'object') return;

  if (msg.type === 'insert-svg') {
    const svg = msg.svg;
    if (typeof svg !== 'string' || !svg.trim()) {
      figma.notify('Invalid SVG received from UI');
      return;
    }

    let node;
    try {
      node = figma.createNodeFromSvg(svg);
    } catch (err) {
      console.error('Failed to create node from SVG:', err);
      figma.notify('Failed to insert SVG. Check that it is valid.');
      return;
    }
    const variantLabel = msg.variantLabel || msg.variantId || '';
    const baseName = msg.parentName || 'Icon';
    node.name = variantLabel ? `${baseName} · ${variantLabel}` : baseName;

    const selection = figma.currentPage.selection;
    if (selection.length > 0) {
      const base = selection[0];
      node.x = base.x;
      node.y = base.y + base.height + 24;
    } else {
      node.x = figma.viewport.center.x;
      node.y = figma.viewport.center.y;
    }

    figma.currentPage.appendChild(node);
    const targetSize = msg.size || 24;
    const minDimension = Math.min(node.width, node.height);
    if (minDimension > 0 && minDimension < targetSize) {
      const scale = targetSize / minDimension;
      node.resize(node.width * scale, node.height * scale);
    }
    figma.currentPage.selection = [node];
    figma.viewport.scrollAndZoomIntoView([node]);
  }
};
