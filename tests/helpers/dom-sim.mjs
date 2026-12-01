/**
 * Lightweight Simulated DOM Engine & Viewport Simulator
 * Provides element tree traversal, CSS selector matching, event dispatch, and responsive viewport checks.
 */

export class SimElement {
  constructor(tag = "div", attributes = {}, parent = null) {
    this.tag = tag.toLowerCase();
    this.attributes = { ...attributes };
    this.children = [];
    this.parent = parent;
    this.eventListeners = new Map();
    this.style = {};

    if (attributes.style && typeof attributes.style === "string") {
      this._parseStyle(attributes.style);
    }
  }

  _parseStyle(styleStr) {
    styleStr.split(";").forEach((pair) => {
      const idx = pair.indexOf(":");
      if (idx > -1) {
        const k = pair.substring(0, idx).trim();
        const v = pair.substring(idx + 1).trim();
        if (k) this.style[k] = v;
      }
    });
  }

  getAttribute(name) {
    return this.attributes[name] ?? null;
  }

  setAttribute(name, value) {
    this.attributes[name] = String(value);
    if (name === "style") {
      this._parseStyle(String(value));
    }
  }

  hasAttribute(name) {
    return Object.prototype.hasOwnProperty.call(this.attributes, name);
  }

  removeAttribute(name) {
    delete this.attributes[name];
  }

  get id() {
    return this.getAttribute("id") || "";
  }

  get className() {
    return this.getAttribute("class") || "";
  }

  set className(val) {
    this.setAttribute("class", val);
  }

  get classList() {
    const classes = () =>
      (this.getAttribute("class") || "")
        .split(/\s+/)
        .filter(Boolean);

    return {
      contains: (cls) => classes().includes(cls),
      add: (...newClasses) => {
        const current = new Set(classes());
        newClasses.forEach((c) => current.add(c));
        this.setAttribute("class", Array.from(current).join(" "));
      },
      remove: (...delClasses) => {
        const current = classes().filter((c) => !delClasses.includes(c));
        this.setAttribute("class", current.join(" "));
      },
      toggle: (cls) => {
        if (classes().includes(cls)) {
          const current = classes().filter((c) => c !== cls);
          this.setAttribute("class", current.join(" "));
          return false;
        } else {
          const current = new Set(classes());
          current.add(cls);
          this.setAttribute("class", Array.from(current).join(" "));
          return true;
        }
      },
      toArray() {
        return classes();
      }
    };
  }

  get textContent() {
    let text = "";
    for (const child of this.children) {
      if (typeof child === "string") {
        text += child;
      } else if (child instanceof SimElement) {
        text += child.textContent;
      }
    }
    return text;
  }

  set textContent(text) {
    this.children = [String(text)];
  }

  get innerHTML() {
    return this.children
      .map((c) => (typeof c === "string" ? c : c.outerHTML))
      .join("");
  }

  get outerHTML() {
    const attrList = Object.entries(this.attributes)
      .map(([k, v]) => ` ${k}="${String(v).replace(/"/g, "&quot;")}"`)
      .join("");
    return `<${this.tag}${attrList}>${this.innerHTML}</${this.tag}>`;
  }

  appendChild(child) {
    if (child instanceof SimElement) {
      child.parent = this;
      this.children.push(child);
    } else {
      this.children.push(String(child));
    }
    return child;
  }

  addEventListener(type, handler) {
    if (!this.eventListeners.has(type)) {
      this.eventListeners.set(type, []);
    }
    this.eventListeners.get(type).push(handler);
  }

  removeEventListener(type, handler) {
    const handlers = this.eventListeners.get(type);
    if (!handlers) return;
    this.eventListeners.set(
      type,
      handlers.filter((h) => h !== handler)
    );
  }

  dispatchEvent(event) {
    const type = typeof event === "string" ? event : event.type;
    const evtObj = typeof event === "string" ? { type, target: this, defaultPrevented: false } : event;
    evtObj.target = this;
    evtObj.preventDefault = () => { evtObj.defaultPrevented = true; };

    const handlers = this.eventListeners.get(type) || [];
    for (const handler of handlers) {
      handler.call(this, evtObj);
    }
    return !evtObj.defaultPrevented;
  }

  click() {
    return this.dispatchEvent("click");
  }

  hover() {
    this.dispatchEvent("mouseenter");
    return this.dispatchEvent("mouseover");
  }

  focus() {
    return this.dispatchEvent("focus");
  }

  blur() {
    return this.dispatchEvent("blur");
  }

  matches(selector) {
    return matchesSelector(this, selector.trim());
  }

  querySelector(selector) {
    const all = this.querySelectorAll(selector);
    return all.length > 0 ? all[0] : null;
  }

  querySelectorAll(selector) {
    const results = [];
    const sel = selector.trim();

    // Check comma-separated groups
    if (sel.includes(",")) {
      const parts = sel.split(",").map((s) => s.trim());
      for (const part of parts) {
        for (const el of this.querySelectorAll(part)) {
          if (!results.includes(el)) results.push(el);
        }
      }
      return results;
    }

    // Check direct child combinators (supports multi-level: div > ul > li)
    if (sel.includes(" > ") || sel.startsWith(">")) {
      const isDirectRoot = sel.trim().startsWith(">");
      const cleanSel = isDirectRoot ? sel.trim().replace(/^>\s*/, "") : sel.trim();
      const segments = cleanSel.split(" > ").map((s) => s.trim()).filter(Boolean);
      if (segments.length === 0) return [];

      let currentMatches;
      let startIndex;

      if (isDirectRoot) {
        currentMatches = [this];
        startIndex = 0;
      } else {
        currentMatches = this.querySelectorAll(segments[0]);
        startIndex = 1;
      }

      for (let i = startIndex; i < segments.length; i++) {
        const seg = segments[i];
        const nextMatches = [];
        for (const parent of currentMatches) {
          for (const child of parent.children) {
            if (child instanceof SimElement && child.matches(seg)) {
              if (!nextMatches.includes(child)) {
                nextMatches.push(child);
              }
            }
          }
        }
        currentMatches = nextMatches;
      }
      return currentMatches;
    }

    if (sel.includes(" ")) {
      const tokens = sel.split(/\s+/);
      let currentMatches = [this];
      for (const token of tokens) {
        const nextMatches = [];
        for (const node of currentMatches) {
          collectDescendants(node, (child) => {
            if (child.matches(token) && !nextMatches.includes(child)) {
              nextMatches.push(child);
            }
          });
        }
        currentMatches = nextMatches;
      }
      return currentMatches;
    }

    // Single token match against descendants
    collectDescendants(this, (child) => {
      if (child.matches(sel)) {
        results.push(child);
      }
    });

    return results;
  }
}

function collectDescendants(parent, callback) {
  for (const child of parent.children) {
    if (child instanceof SimElement) {
      callback(child);
      collectDescendants(child, callback);
    }
  }
}

function matchesSelector(el, selector) {
  if (selector === "*") return true;

  // Attribute selector [attr=val] or [attr]
  const attrMatch = selector.match(/^([a-zA-Z0-9_-]*)\[([a-zA-Z0-9_-]+)(?:([*^$]?=)(["']?)(.*?)\4)?\]$/);
  if (attrMatch) {
    const [, tag, attrName, op, , expectedVal] = attrMatch;
    if (tag && tag.toLowerCase() !== el.tag) return false;
    if (!el.hasAttribute(attrName)) return false;
    if (!op) return true;
    const actualVal = el.getAttribute(attrName);
    if (op === "=") return actualVal === expectedVal;
    if (op === "*=") return actualVal.includes(expectedVal);
    if (op === "^=") return actualVal.startsWith(expectedVal);
    if (op === "$=") return actualVal.endsWith(expectedVal);
    return false;
  }

  // ID selector #foo
  if (selector.startsWith("#")) {
    return el.id === selector.substring(1);
  }

  // Class selector .bar or chained classes (.btn.btn-primary.active)
  if (selector.startsWith(".")) {
    const classes = selector.substring(1).split(".").filter(Boolean);
    return classes.length > 0 && classes.every((c) => el.classList.contains(c));
  }

  // Compound tag.class or tag#id
  if (selector.includes(".")) {
    const [tag, ...cls] = selector.split(".");
    if (tag && el.tag !== tag.toLowerCase()) return false;
    return cls.every((c) => el.classList.contains(c));
  }

  if (selector.includes("#")) {
    const [tag, id] = selector.split("#");
    if (tag && el.tag !== tag.toLowerCase()) return false;
    return el.id === id;
  }

  // Plain tag name
  return el.tag === selector.toLowerCase();
}

/**
 * Fast recursive HTML / JSX string tokenizer to SimElement
 */
export function parseHTML(htmlString) {
  const root = new SimElement("root");
  let current = root;
  const tagRegex = /<\/?([a-zA-Z0-9:-]+)((?:\s+[a-zA-Z0-9_:@.-]+(?:=(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>/g;
  let lastIndex = 0;
  let match;

  while ((match = tagRegex.exec(htmlString)) !== null) {
    const textBefore = htmlString.substring(lastIndex, match.index);
    if (textBefore) {
      current.appendChild(textBefore);
    }

    const isClosing = match[0].startsWith("</");
    const tagName = match[1];
    const attrString = match[2];
    const isSelfClosing = match[3] === "/" || ["img", "input", "br", "hr", "meta", "link"].includes(tagName.toLowerCase());

    if (isClosing) {
      if (current.parent) {
        current = current.parent;
      }
    } else {
      const attributes = {};
      const attrRegex = /([a-zA-Z0-9_:@.-]+)(?:=(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
      let attrMatch;
      while ((attrMatch = attrRegex.exec(attrString)) !== null) {
        const name = attrMatch[1];
        const val = attrMatch[2] ?? attrMatch[3] ?? attrMatch[4] ?? "";
        attributes[name] = val;
      }

      const element = new SimElement(tagName, attributes, current);
      current.appendChild(element);

      if (!isSelfClosing) {
        current = element;
      }
    }

    lastIndex = tagRegex.lastIndex;
  }

  const trailingText = htmlString.substring(lastIndex);
  if (trailingText) {
    current.appendChild(trailingText);
  }

  return root.children.length === 1 && root.children[0] instanceof SimElement
    ? root.children[0]
    : root;
}

/**
 * Responsive Viewport Simulation
 */
export class ViewportSimulator {
  constructor(width = 1440, height = 900) {
    this.width = width;
    this.height = height;
  }

  setViewport(width, height) {
    this.width = width;
    this.height = height;
  }

  get breakpoint() {
    if (this.width >= 1536) return "2xl";
    if (this.width >= 1280) return "xl";
    if (this.width >= 1024) return "lg";
    if (this.width >= 768) return "md";
    if (this.width >= 640) return "sm";
    return "mobile";
  }

  matchesBreakpoint(bp) {
    const bpOrder = ["mobile", "sm", "md", "lg", "xl", "2xl"];
    return bpOrder.indexOf(this.breakpoint) >= bpOrder.indexOf(bp);
  }

  /**
   * Asserts whether an element or classlist causes horizontal overflow for this viewport.
   * Checks explicit pixel width classes against current viewport width.
   */
  checkHorizontalOverflow(classNames = "") {
    const classes = Array.isArray(classNames) ? classNames : classNames.split(/\s+/);
    let potentialOverflow = false;
    let overflowPixelWidth = 0;

    for (const c of classes) {
      const wMatch = c.match(/^(?:md:|lg:|xl:)?w-\[(\d+)px\]$/);
      if (wMatch) {
        const px = parseInt(wMatch[1], 10);
        if (px > this.width) {
          potentialOverflow = true;
          overflowPixelWidth = px;
        }
      }
    }

    const hasOverflowProtection =
      classes.includes("overflow-hidden") ||
      classes.includes("overflow-x-hidden") ||
      classes.includes("max-w-full") ||
      classes.includes("w-full") ||
      classes.includes("flex-wrap");

    return {
      overflows: potentialOverflow && !hasOverflowProtection,
      overflowPixelWidth,
      viewportWidth: this.width,
      hasOverflowProtection
    };
  }
}
