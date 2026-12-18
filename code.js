// code.js

const ICONS_CACHE_KEY = 'lobe-icons-catalog-v1';

figma.showUI(__html__, {
  width: 380,
  height: 520,
});

figma.ui.onmessage = async (msg) => {
  if (!msg || typeof msg !== 'object') return;

  if (msg.type === 'load-icons-cache') {
    try {
      const cached = await figma.clientStorage.getAsync(ICONS_CACHE_KEY);
      if (Array.isArray(cached) && cached.length > 0) {
        figma.ui.postMessage({ type: 'cached-icons', icons: cached });
      }
    } catch (err) {
      console.warn('Failed to read cached icons:', err);
    }
    return;
  }

  if (msg.type === 'save-icons-cache') {
    if (Array.isArray(msg.icons) && msg.icons.length > 0) {
      try {
        await figma.clientStorage.setAsync(ICONS_CACHE_KEY, msg.icons);
      } catch (err) {
        console.warn('Failed to save cached icons:', err);
      }
    }
    return;
  }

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
