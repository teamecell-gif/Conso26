/**
 * CSS Custom Property, Radial-Gradient & Atmospheric Parser
 * Parses CSS custom properties, specular gradient lighting, mask images, feTurbulence filters, and clamp ranges.
 */

export class CssGradientParser {
  /**
   * Extracts custom CSS property definitions (--var-name: value) from CSS text
   */
  static extractCustomProperties(cssText) {
    const props = {};
    const regex = /(--[a-zA-Z0-9_-]+)\s*:\s*([^;]+);/g;
    let match;
    while ((match = regex.exec(cssText)) !== null) {
      props[match[1].trim()] = match[2].trim();
    }
    return props;
  }

  /**
   * Parses radial-gradient expressions
   * Example: radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(239,68,68,0.6), rgba(255,255,255,0.06) 40%)
   */
  static parseRadialGradient(gradientStr) {
    if (!gradientStr || !gradientStr.includes("radial-gradient")) {
      return null;
    }

    const startIdx = gradientStr.indexOf("radial-gradient(") + "radial-gradient(".length;
    let depth = 1;
    let endIdx = startIdx;
    while (endIdx < gradientStr.length && depth > 0) {
      if (gradientStr[endIdx] === "(") depth++;
      else if (gradientStr[endIdx] === ")") depth--;
      endIdx++;
    }

    const content = gradientStr.substring(startIdx, endIdx - 1).trim();
    const hasCursorTracking = /var\(\s*--(?:mouse-|cursor-)?[xy]\s*[,)]/i.test(content);

    const radiusMatch = content.match(/(\d+px)/);
    const radius = radiusMatch ? parseInt(radiusMatch[1], 10) : null;

    const isCircle = content.includes("circle");
    const isEllipse = content.includes("ellipse");

    const colorStops = [];
    const stopRegex = /(rgba?\([^)]+\)|#[a-fA-F0-9]{3,8}|transparent)(?:\s+(\d+%)|\s+(\d+px))?/g;
    let stopMatch;
    while ((stopMatch = stopRegex.exec(content)) !== null) {
      colorStops.push({
        color: stopMatch[1],
        position: stopMatch[2] || stopMatch[3] || null
      });
    }

    return {
      raw: gradientStr,
      hasCursorTracking,
      radius,
      shape: isCircle ? "circle" : isEllipse ? "ellipse" : "unknown",
      colorStops
    };
  }

  /**
   * Validates edge-fade mask gradient
   * Checks for mask-image: linear-gradient(to right, transparent, black 5%, black 95%, transparent)
   */
  static parseEdgeFadeMask(maskStr) {
    if (!maskStr) return { hasFadeMask: false };
    const containsLinear = maskStr.includes("linear-gradient");
    const containsTransparent = maskStr.includes("transparent");
    const containsBlackOrOpaque = maskStr.includes("black") || maskStr.includes("white");

    return {
      hasFadeMask: containsLinear && containsTransparent && containsBlackOrOpaque,
      raw: maskStr,
      hasLeftFade: /transparent\s*,\s*(?:black|white)/.test(maskStr) || maskStr.startsWith("linear-gradient(to right, transparent"),
      hasRightFade: /(?:black|white)[\s\d%]*,\s*transparent/.test(maskStr) || maskStr.endsWith("transparent)")
    };
  }

  /**
   * Validates SVG feTurbulence atmospheric film grain specifications
   */
  static validateFilmGrain(sourceOrSvg) {
    const hasFeTurbulence = sourceOrSvg.includes("feTurbulence");
    const hasOpacity = /opacity\s*:\s*(?:0\.035|0\.03|0\.04|0\.05)/.test(sourceOrSvg) ||
      sourceOrSvg.includes("opacity-") ||
      /opacity=["'](?:0\.035|0\.03|0\.04|0\.05)["']/.test(sourceOrSvg);

    const freqMatch = sourceOrSvg.match(/baseFrequency=["']([^"']+)["']/);
    const octMatch = sourceOrSvg.match(/numOctaves=["']([^"']+)["']/);

    return {
      hasFeTurbulence,
      hasFixedAtmosphericOpacity: hasOpacity,
      baseFrequency: freqMatch ? freqMatch[1] : null,
      numOctaves: octMatch ? parseInt(octMatch[1], 10) : null
    };
  }

  /**
   * Evaluates CSS clamp() expression at given viewport pixel width
   * Example: clamp(3.5rem, 6vw, 6rem) with rootFontSize = 16
   */
  static evaluateClamp(clampStr, viewportWidthPx = 1440, rootFontSize = 16) {
    if (!clampStr || typeof clampStr !== "string") {
      return null;
    }

    const match = clampStr.match(/clamp\(\s*([^,]+)\s*,\s*([^,]+)\s*,\s*([^)]+)\s*\)/);
    if (!match) return null;

    const vpWidth = typeof viewportWidthPx === "number" && !Number.isNaN(viewportWidthPx) ? viewportWidthPx : 1440;
    const baseFontSize = typeof rootFontSize === "number" && !Number.isNaN(rootFontSize) ? rootFontSize : 16;

    const parseUnit = (val) => {
      if (!val || typeof val !== "string") return NaN;
      const v = val.trim();
      if (v.endsWith("rem")) return parseFloat(v) * baseFontSize;
      if (v.endsWith("px")) return parseFloat(v);
      if (v.endsWith("vw")) return (parseFloat(v) / 100) * vpWidth;
      return parseFloat(v);
    };

    const minPx = parseUnit(match[1]);
    const preferredPx = parseUnit(match[2]);
    const maxPx = parseUnit(match[3]);

    if (Number.isNaN(minPx) || Number.isNaN(preferredPx) || Number.isNaN(maxPx)) {
      return null;
    }

    const resolvedPx = Math.min(Math.max(preferredPx, minPx), maxPx);
    return {
      minPx,
      preferredPx,
      maxPx,
      resolvedPx,
      isClampedToLower: preferredPx <= minPx,
      isClampedToUpper: preferredPx >= maxPx
    };
  }
}
