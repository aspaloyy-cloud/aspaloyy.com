const APP_VERSION = '20261209-9';
const versionedUrl = (path) => {
  const url = new URL(path, location.href);
  url.searchParams.set('v', APP_VERSION);
  return url.href;
};
const assetPath = (godotPath) => {
  let value = String(godotPath || '').replace(/^res:\/\//, './');
  value = value.replace(/^\.\/assets\/Icon\.png$/, './assets/icon.png');
  value = value.replace(/^\.\/fonts\/zero-cool\/ZeroCool\.otf$/i, './assets/fonts/ZeroCool.otf');
  return value;
};
const get = (object, key, fallback) => object?.[key] ?? fallback;
const px = (value) => `${Number(value) || 0}px`;
const vector = (value, fallback = { x: 0, y: 0 }) => value?.$type?.startsWith('Vector2') ? value : fallback;
const color = (value) => value?.$type === 'Color'
  ? `rgba(${Math.round(value.r * 255)},${Math.round(value.g * 255)},${Math.round(value.b * 255)},${value.a})`
  : null;

class GodotSceneRenderer {
  constructor(host, model, supplemental = {}) {
    this.host = host;
    this.model = model;
    this.supplemental = supplemental;
    this.nodeElements = new Map();
    this.resourceMap = new Map();
    for (const resource of [...(model.external_resources || []), ...(model.sub_resources || []), ...(supplemental.external_resources || []), ...(supplemental.sub_resources || [])]) {
      if (resource.id) this.resourceMap.set(resource.id, resource);
    }
    if (supplemental.resource?.properties) {
      const sourceName = supplemental.source?.toLowerCase();
      const linkedStyle = (model.external_resources || []).find(resource => resource.type === 'StyleBox' && resource.path?.toLowerCase().endsWith(sourceName || ''));
      if (linkedStyle) this.resourceMap.set(linkedStyle.id, supplemental.resource);
    }
    this.containerTypes = new Set(['VBoxContainer', 'HBoxContainer', 'HFlowContainer', 'ScrollContainer', 'MarginContainer']);
  }

  resource(reference) {
    if (!reference?.$type) return null;
    return this.resourceMap.get(reference.value) || null;
  }

  build() {
    if (!this.model.root) throw new Error(`No root node in ${this.model.source}`);
    const root = this.createNode(this.model.root);
    root.classList.add('godot-root');
    this.host.replaceChildren(root);
    this.observeContainers(root);
    return root;
  }

  createNode(node, parentElement = null, parentNode = null) {
    const dom = this.createElement(node);
    dom.classList.add('godot-node', `godot-${node.type}`);
    dom.dataset.godotType = node.type;
    dom.dataset.godotName = node.name || '';
    dom.dataset.nodePath = node.path || '';
    dom.dataset.nodeUid = node.unique_id || '';
    dom.dataset.godotProperties = JSON.stringify(node.properties || {});
    if (node.type === 'AnimationPlayer') dom.classList.add('godot-animation-player');
    this.nodeElements.set(node.path, dom);
    this.applyInspectorProperties(node, dom, parentNode);
    if (parentElement && node.type !== 'AnimationPlayer') parentElement.append(dom);
    for (const child of node.children || []) this.createNode(child, dom, node);
    this.applyNodeEvents(node, dom);
    return dom;
  }

  createElement(node) {
    if (node.type === 'Label') {
      const el = document.createElement('div');
      el.textContent = get(node.properties, 'text', '');
      return el;
    }
    if (node.type === 'Button') {
      const el = document.createElement('button');
      el.type = 'button';
      el.textContent = get(node.properties, 'text', '');
      return el;
    }
    if (node.type === 'TextureButton') {
      const el = document.createElement('button');
      el.type = 'button';
      const image = document.createElement('img');
      const normal = this.resource(get(node.properties, 'texture_normal'));
      const pressed = this.resource(get(node.properties, 'texture_pressed'));
      image.src = assetPath(normal?.path);
      image.alt = '';
      image.dataset.normalSrc = assetPath(normal?.path);
      image.dataset.pressedSrc = assetPath(pressed?.path || normal?.path);
      el.append(image);
      const label = String(node.name || '').replace(/-Button$/, '');
      const labels = { Home: 'Главная', Glossary: 'Глоссарий', Rating: 'Рейтинг', Statistic: 'Статистика', Profile: 'Профиль' };
      el.setAttribute('aria-label', labels[label] || label.replace('-', ' '));
      return el;
    }
    if (node.type === 'TextureRect') {
      const el = document.createElement('img');
      const texture = this.resource(get(node.properties, 'texture'));
      el.src = assetPath(texture?.path);
      el.alt = '';
      return el;
    }
    if (node.type === 'ProgressBar') {
      const el = document.createElement('div');
      el.setAttribute('role', 'progressbar');
      const fill = document.createElement('span'); fill.className = 'progress-fill';
      const text = document.createElement('span'); text.className = 'progress-text';
      el.append(fill, text);
      return el;
    }
    return document.createElement('div');
  }

  applyInspectorProperties(node, element, parentNode) {
    const p = node.properties || {}, style = element.style;
    element.dataset.layoutMode = String(get(p, 'layout_mode', 0));
    element.dataset.horizontalSizeFlags = String(get(p, 'size_flags_horizontal', 0));
    element.dataset.verticalSizeFlags = String(get(p, 'size_flags_vertical', 0));
    const minimum = vector(get(p, 'custom_minimum_size'));
    if (minimum.x > 0) style.minWidth = px(minimum.x);
    if (minimum.y > 0) style.minHeight = px(minimum.y);
    const zIndex = get(p, 'z_index'); if (zIndex !== undefined) style.zIndex = String(zIndex);
    if (get(p, 'visible') === false) style.display = 'none';
    const modulate = color(get(p, 'modulate')); if (modulate) style.opacity = String(get(p, 'modulate').a);
    const rotation = Number(get(p, 'rotation', 0)); if (rotation) style.rotate = `${rotation}rad`;
    const tooltip = get(p, 'tooltip_text'); if (tooltip) element.title = String(tooltip);
    if (Number(get(p, 'mouse_filter', 0)) === 2) style.pointerEvents = 'none';
    if (get(p, 'clip_contents', false)) style.overflow = 'hidden';
    const offset = vector(get(p, 'offset_transform_position'));
    if (offset.x || offset.y) style.translate = `${px(offset.x)} ${px(offset.y)}`;
    const scale = vector(get(p, 'offset_transform_scale'));
    if (scale.x !== 0 || scale.y !== 0) style.scale = `${scale.x} ${scale.y}`;
    this.applyAnchorLayout(node, element, parentNode);
    this.applyFlexFlags(node, element, parentNode);
    this.applyTheme(node, element);

    if (node.type === 'ColorRect') {
      const fill = color(get(p, 'color'));
      if (fill) style.backgroundColor = fill;
    }
    if (node.type === 'PanelContainer' || node.type === 'Panel') {
      this.applyPanelStyle(get(p, 'theme_override_styles/panel'), element);
    }
    if (node.type === 'Button') {
      this.applyButtonStyle(node, element);
    }
    if (node.type === 'ProgressBar') this.applyProgressBar(node, element);
    if (node.type === 'TextureRect') this.applyTextureRect(node, element);
    if (node.type === 'TextureButton') this.applyTextureButton(node, element);
    if (node.type === 'HBoxContainer' || node.type === 'VBoxContainer' || node.type === 'HFlowContainer') this.applyContainer(node, element);
    if (node.type === 'ScrollContainer') this.applyScrollContainer(node, element);
    if (node.type === 'MarginContainer') this.applyMargins(node, element);
  }

  applyAnchorLayout(node, element, parentNode) {
    const p = node.properties || {}, style = element.style;
    if (node.type === 'CanvasLayer') {
      Object.assign(style, { position: 'absolute', inset: '0', width: '100%', height: '100%' });
      return;
    }
    const layoutMode = get(p, 'layout_mode', p.anchors_preset !== undefined ? 1 : 0);
    if (parentNode && layoutMode !== 1 && node.type !== 'BGColor') style.position = 'relative';
    if (!parentNode || layoutMode === 1 || node.type === 'BGColor') {
      style.position = 'absolute';
      const preset = get(p, 'anchors_preset', 0);
      const left = get(p, 'anchor_left', preset === 15 || preset === 0 ? 0 : preset === 6 ? 1 : preset === 8 ? .5 : 0);
      const top = get(p, 'anchor_top', preset === 15 || preset === 0 ? 0 : preset === 6 ? .5 : preset === 8 ? .5 : 0);
      const right = get(p, 'anchor_right', preset === 15 ? 1 : left);
      const bottom = get(p, 'anchor_bottom', preset === 15 ? 1 : top);
      const ol = Number(get(p, 'offset_left', 0));
      const ot = Number(get(p, 'offset_top', 0));
      const or = Number(get(p, 'offset_right', 0));
      const ob = Number(get(p, 'offset_bottom', 0));
      style.left = `calc(${left * 100}% + ${px(ol)})`;
      style.top = `calc(${top * 100}% + ${px(ot)})`;
      style.right = 'auto'; style.bottom = 'auto';
      if (right !== left || ol !== 0 || or !== 0) style.width = `calc(${(right - left) * 100}% + ${px(or - ol)})`;
      if (bottom !== top || ot !== 0 || ob !== 0) style.height = `calc(${(bottom - top) * 100}% + ${px(ob - ot)})`;
      if (preset === 15 || node.name === 'VBoxContainer' && !parentNode) {
        style.inset = '0'; style.width = '100%'; style.height = '100%';
      }
    }
    if (node.type === 'BGColor') { style.inset = '0'; style.width = '100%'; style.height = '100%'; }
  }

  applyFlexFlags(node, element, parentNode) {
    if (parentNode?.type === 'PanelContainer') {
      Object.assign(element.style, { position: 'absolute', inset: '0', width: '100%', height: '100%' });
      return;
    }
    if (!parentNode || !this.containerTypes.has(parentNode.type)) return;
    const p = node.properties || {}, horizontal = parentNode.type === 'HBoxContainer' || parentNode.type === 'HFlowContainer';
    const flags = Number(get(p, horizontal ? 'size_flags_horizontal' : 'size_flags_vertical', 0));
    const ratio = Number(get(p, 'size_flags_stretch_ratio', 1)) || 1;
    element.style.flexGrow = (flags & 2) ? String(ratio) : '0';
    element.style.flexShrink = '1';
    if (horizontal && parentNode.type === 'HFlowContainer') {
      element.style.flexBasis = get(p, 'custom_minimum_size')?.x > 0 ? px(get(p, 'custom_minimum_size').x) : 'auto';
      element.style.alignSelf = 'stretch';
    } else if (!horizontal && (flags & 1)) {
      element.style.width = '100%';
    }
    if (horizontal && (flags & 1)) element.style.alignSelf = 'stretch';
  }

  applyContainer(node, element) {
    const p = node.properties || {};
    let gap = 4;
    if (node.type === 'HFlowContainer') gap = 8;
    gap = Number(get(p, 'theme_override_constants/separation', get(p, 'theme_override_constants/h_separation', gap)));
    element.style.gap = px(gap);
    if (node.type === 'HFlowContainer') {
      const alignment = Number(get(p, 'alignment', 0));
      element.style.justifyContent = alignment === 1 ? 'center' : alignment === 2 ? 'flex-end' : 'flex-start';
    }
  }

  applyMargins(node, element) {
    const p = node.properties || {};
    const margin = (key) => Number(get(p, `theme_override_constants/${key}`, 0));
    element.style.padding = `${px(margin('margin_top'))} ${px(margin('margin_right'))} ${px(margin('margin_bottom'))} ${px(margin('margin_left'))}`;
  }

  applyScrollContainer(node, element) {
    element.style.overflowX = Number(get(node.properties, 'horizontal_scroll_mode', 0)) === 0 ? 'hidden' : 'auto';
    element.style.overflowY = 'auto';
    element.style.minHeight = '0';
    element.style.overscrollBehavior = 'contain';
    const step = 140, speed = 14;
    let target = 0, position = 0, lastTime = 0, frame = 0;
    element.addEventListener('wheel', (event) => {
      if (Math.abs(event.deltaY) < 40) return;
      event.preventDefault();
      if (!frame) { position = target = element.scrollTop; }
      const direction = Math.sign(event.deltaY);
      target = Math.max(0, Math.min(element.scrollHeight - element.clientHeight, target + direction * step));
      if (frame) return;
      lastTime = performance.now();
      const animate = (now) => {
        const delta = (now - lastTime) / 1000; lastTime = now;
        position += (target - position) * (1 - Math.exp(-speed * delta));
        if (Math.abs(position - target) < .5) { position = target; element.scrollTop = Math.round(position); frame = 0; return; }
        element.scrollTop = Math.round(position); frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    }, { passive: false });
  }

  applyTheme(node, element) {
    const p = node.properties || {}, style = element.style;
    for (const [property, cssProperty] of [['theme_override_font_sizes/font_size','fontSize']]) {
      const value = get(p, property); if (value !== undefined) style[cssProperty] = px(value);
    }
    const fontColor = color(get(p, 'theme_override_colors/font_color')); if (fontColor) style.color = fontColor;
    const font = this.resource(get(p, 'theme_override_fonts/font'));
    if (font?.path) { const name = font.path.toLowerCase().endsWith('zerocool.otf') ? './assets/fonts/ZeroCool.otf' : assetPath(font.path); style.fontFamily = `'ZeroCool', Georgia, serif`; style.setProperty('--node-font-src', `url('${name}')`); }
    const focus = get(p, 'vertical_alignment');
    if (node.type === 'Label' && focus === 1) { style.display = 'flex'; style.alignItems = 'center'; }
    const horizontal = get(p, 'horizontal_alignment');
    if (node.type === 'Label' && horizontal !== undefined) style.textAlign = ['left','center','right','justify'][horizontal] || 'left';
  }

  applyPanelStyle(reference, element) {
    const style = this.resource(reference); if (!style) return;
    const p = style.properties || {}, bg = color(get(p, 'bg_color')); if (bg) element.style.backgroundColor = bg;
    const corners = ['top_left','top_right','bottom_right','bottom_left'].map(name => Number(get(p, `corner_radius_${name}`, 0)));
    element.style.borderRadius = corners.map(px).join(' ');
  }

  applyButtonStyle(node, element) {
    const p = node.properties || {};
    const normal = this.resource(get(p, 'theme_override_styles/normal'));
    const normalColor = color(normal?.properties?.bg_color); if (normalColor) element.style.backgroundColor = normalColor;
    const normalRadii = ['top_left','top_right','bottom_right','bottom_left'].map(name => Number(get(normal?.properties, `corner_radius_${name}`, 20)));
    element.style.borderRadius = normalRadii.map(px).join(' ');
    const colorValue = color(get(p, 'theme_override_colors/font_color')); if (colorValue) element.style.color = colorValue;
    const pressed = this.resource(get(p, 'theme_override_styles/pressed'));
    const hover = this.resource(get(p, 'theme_override_styles/hover'));
    if (pressed?.properties?.bg_color) element.style.setProperty('--godot-pressed-color', color(pressed.properties.bg_color));
    if (hover?.properties?.bg_color) element.style.setProperty('--godot-hover-color', color(hover.properties.bg_color));
  }

  applyProgressBar(node, element) {
    const p = node.properties || {}, min = Number(get(p, 'min_value', 0)), max = Number(get(p, 'max_value', 100)), value = Number(get(p, 'value', 0));
    const bg = this.resource(get(p, 'theme_override_styles/background'));
    const fill = this.resource(get(p, 'theme_override_styles/fill'));
    const bgColor = color(bg?.properties?.bg_color), fillColor = color(fill?.properties?.bg_color);
    if (bgColor) element.style.backgroundColor = bgColor;
    const outline = Number(get(p, 'theme_override_constants/outline_size', 0));
    element.style.minHeight = `calc(1em + ${px(outline * 2)})`;
    const corners = ['top_left','top_right','bottom_right','bottom_left'].map(name => Number(get(bg?.properties, `corner_radius_${name}`, 0)));
    element.style.borderRadius = corners.map(px).join(' ');
    element.setAttribute('aria-valuemin', String(min)); element.setAttribute('aria-valuemax', String(max)); element.setAttribute('aria-valuenow', String(value));
    const fillElement = element.querySelector('.progress-fill');
    fillElement.style.width = `${max === min ? 0 : Math.max(0, Math.min(100, ((value-min)/(max-min))*100))}%`;
    if (fillColor) fillElement.style.backgroundColor = fillColor;
    const text = element.querySelector('.progress-text'); text.textContent = `${Math.round(value)}%`;
    const fontSize = get(p, 'theme_override_font_sizes/font_size'); if (fontSize) { element.style.fontSize = px(fontSize); text.style.fontSize = px(fontSize); }
  }

  applyTextureRect(node, element) {
    const mode = Number(get(node.properties, 'stretch_mode', 0));
    element.style.objectFit = mode === 4 ? 'cover' : 'contain';
  }

  applyTextureButton(node, element) {
    const p = node.properties || {}, image = element.querySelector('img');
    const isPressed = get(p, 'button_pressed', false);
    if (get(p, 'toggle_mode', false)) element.setAttribute('aria-pressed', String(isPressed));
    if (isPressed) image.src = image.dataset.pressedSrc;
    const ignoreTexture = get(p, 'ignore_texture_size', false);
    if (ignoreTexture) { image.style.width = '100%'; image.style.height = '100%'; }
  }

  applyNodeEvents(node, element) {
    if (node.type === 'TextureButton' && get(node.properties, 'toggle_mode', false)) {
      element.addEventListener('click', () => {
        this.selectTab(element);
        window.dispatchEvent(new CustomEvent('manas-tab-change', { detail: String(node.name || '').replace(/-Button$/, '') }));
      });
    } else if (node.type === 'TextureButton' && node.name === 'Profile-Button') {
      element.addEventListener('click',()=>{
        const profileTab=this.nodeElements.get('VBoxContainer/Nav-Bar/HBoxContainer/Profile-Button');
        if(profileTab)this.selectTab(profileTab);
        window.dispatchEvent(new CustomEvent('manas-tab-change',{detail:'Profile'}));
      });
    }
    if (node.type === 'Button' && node.properties?.text === 'Продолжить') {
      element.id = 'godot-continue';
      element.addEventListener('click', () => window.dispatchEvent(new Event('manas-start-quiz')));
    }
  }

  selectTab(selected) {
    const row = this.nodeElements.get('VBoxContainer/Nav-Bar/HBoxContainer');
    const indicator = this.nodeElements.get('VBoxContainer/Nav-Bar/IndicatorLine');
    const tabs = [...(row?.children || [])].filter(child => child.matches('button'));
    const index = tabs.indexOf(selected); if (index < 0) return;
    const active = tabs.findIndex(tab => tab.getAttribute('aria-pressed') === 'true');
    if (index === active) return;
    for (const [i, tab] of tabs.entries()) {
      const image = tab.querySelector('img');
      const active = i === index;
      tab.setAttribute('aria-pressed', String(active));
      image.src = active ? image.dataset.pressedSrc : image.dataset.normalSrc;
    }
    const slotLeft = row.offsetLeft + selected.offsetLeft;
    indicator.style.transition = 'left 250ms cubic-bezier(0.215,0.61,0.355,1), width 250ms cubic-bezier(0.215,0.61,0.355,1)';
    indicator.style.left = px(slotLeft);
    indicator.style.width = px(Math.max(4, selected.offsetWidth));
  }

  observeContainers(root) {
    const row = this.nodeElements.get('VBoxContainer/Nav-Bar/HBoxContainer');
    const indicator = this.nodeElements.get('VBoxContainer/Nav-Bar/IndicatorLine');
    if (!row || !indicator) return;
    const place = () => {
      const tab = [...row.children].find(child => child.matches('button[aria-pressed="true"]')) || row.firstElementChild;
      if (!tab) return;
      const slotLeft = row.offsetLeft + tab.offsetLeft;
      indicator.style.transition = 'none';
      indicator.style.left = px(slotLeft);
      indicator.style.width = px(tab.offsetWidth);
      requestAnimationFrame(() => { indicator.style.transition = 'left 250ms cubic-bezier(0.215,0.61,0.355,1), width 250ms cubic-bezier(0.215,0.61,0.355,1)'; });
    };
    new ResizeObserver(place).observe(row); requestAnimationFrame(place);
  }

  playAutoplay(onFinished) {
    for (const node of this.model.nodes.filter(item => item.type === 'AnimationPlayer')) {
      const name = get(node.properties, 'autoplay'); if (!name) continue;
      const libraryRef = get(node.properties, 'libraries/');
      const libraryId = libraryRef?.value;
      const animationId = this.model.animation_libraries?.[libraryId]?.[name];
      const animation = this.model.sub_resources.find(item => item.id === animationId);
      if (!animation) continue;
      this.playAnimation(animation, node);
      const duration = animationDuration(animation);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) onFinished?.(name);
      else setTimeout(() => onFinished?.(name), duration * 1000);
    }
  }

  playAnimation(animation, playerNode) {
    const duration = animationDuration(animation);
    const playerPath = playerNode?.path || '';
    const animationBase = playerPath.includes('/') ? playerPath.slice(0, playerPath.lastIndexOf('/')) : '';
    for (const track of animation.tracks || []) {
      if (!track.enabled || track.type !== 'value') continue;
      const route = track.path?.value || '';
      const separator = route.lastIndexOf(':');
      const nodePath = separator >= 0 ? route.slice(0, separator) : route;
      const property = separator >= 0 ? route.slice(separator + 1) : '';
      const targetPath = [animationBase, nodePath].filter(Boolean).join('/');
      const element = this.nodeElements.get(targetPath); if (!element || !track.keys) continue;
      const times = track.keys.times?.values || [], values = track.keys.values || [], transitions = track.keys.transitions?.values || [];
      if (!times.length || !values.length) continue;
      const frames = times.map((time, index) => {
        const frame = { offset: Math.max(0, Math.min(1, Number(time) / duration)) };
        const value = values[index];
        if (property === 'offset_transform_position' && value?.$type === 'Vector2') frame.translate = `${px(value.x)} ${px(value.y)}`;
        else if (property === 'modulate' && value?.$type === 'Color') frame.opacity = value.a;
        if (index < transitions.length) frame.easing = easingFor(transitions[index]);
        return frame;
      });
      if (frames[0].offset > 0) frames.unshift({ ...frames[0], offset: 0 });
      if (frames.at(-1).offset < 1) frames.push({ ...frames.at(-1), offset: 1 });
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const last = frames.at(-1);
        if (last.translate) element.style.translate = last.translate;
        if (last.opacity !== undefined) element.style.opacity = String(last.opacity);
      } else if (element.animate) element.animate(frames, { duration: duration * 1000, fill: 'both' });
      else for (const frame of frames) { if (frame.translate) element.style.translate = frame.translate; if (frame.opacity !== undefined) element.style.opacity = frame.opacity; }
    }
  }
}

function easingFor(value) {
  if (Number(value) === 1) return 'linear';
  return Number(value) < 1 ? 'cubic-bezier(0.33,1,0.68,1)' : 'cubic-bezier(0.42,0,1,1)';
}

function animationDuration(animation) {
  const configured = Number(get(animation.properties, 'length', 0));
  if (configured > 0) return configured;
  return Math.max(0, ...(animation.tracks || []).flatMap(track => track.keys?.times?.values || []));
}

let currentRenderer;
let questionBank = [];
let questionBankReady = false;
let questionBankError = false;
let quizRound = [];
let questionIndex = 0;
let correctCount = 0;
let locked = false;
let selectedAnswer = null;
let quizOptions = [];
let memoryProgress = {};

function readProgress() {
  let progress=memoryProgress;
  try { const value=JSON.parse(localStorage.getItem('manas-quiz-progress')||'null');if(value&&typeof value==='object')progress=value; }
  catch { /* Keep this tab playable when browser storage is unavailable. */ }
  if(!progress.roundSessions||typeof progress.roundSessions!=='object')progress.roundSessions={};
  if(validSession(progress.session))progress.roundSessions[String(progress.session.round.length)]??=progress.session;
  memoryProgress=progress;
  return progress;
}
function writeProgress(progress) { memoryProgress=progress;try { localStorage.setItem('manas-quiz-progress', JSON.stringify(progress)); } catch { /* The quiz remains playable without persistence. */ } }
function validSession(session) {
  const options = session?.options;
  const currentAnswer = session?.round?.[session?.index]?.answer;
  const validOptions = Array.isArray(options) && options.length > 0 && options.includes(currentAnswer) && new Set(options).size === options.length;
  return Array.isArray(session?.round) && session.round.length > 0 &&
    session.round.every(item => typeof item?.question === 'string' && typeof item?.answer === 'string') &&
    Number.isInteger(session.index) && session.index >= 0 && session.index < session.round.length &&
    Number.isInteger(session.correct) && session.correct >= 0 && session.correct <= session.index + (typeof session.selectedAnswer === 'string' ? 1 : 0) &&
    validOptions && (session.selectedAnswer === null || options.includes(session.selectedAnswer));
}
function activeSession(progress = readProgress()) { return validSession(progress.session) ? progress.session : null; }
function roundSession(size,progress=readProgress()) {
  const saved=progress.roundSessions?.[String(size)];
  if(validSession(saved))return saved;
  const current=activeSession(progress);
  return current?.round.length===Number(size)?current:null;
}
function updateHomeProgress() {
  const progress = readProgress(), session = roundSession(10,progress);
  const answered = session ? Math.min(session.index + (typeof session.selectedAnswer === 'string' ? 1 : 0), session.round.length) : 0;
  const total = session?.round.length || 0;
  const percent = total ? Math.round(answered / total * 100) : 0;
  const bar = document.querySelector('#scene-host .godot-ProgressBar');
  if (bar) {
    const fill = bar.querySelector('.progress-fill'), text = bar.querySelector('.progress-text');
    if (fill) fill.style.width = `${percent}%`;
    if (text) text.textContent = `${percent}%`;
    bar.setAttribute('aria-valuenow', String(percent));
  }
  const subtitle = document.querySelector('#scene-host [data-godot-name="Label2"]');
  if (subtitle) subtitle.textContent = session ? `Отвечено ${answered} из ${total}` : !questionBankReady ? questionBankError ? 'Не удалось загрузить вопросы' : 'Загрузка вопросов…' : questionBank.length ? `${questionBank.length} вопросов · 10 в тесте` : 'Вопросы пока недоступны';
  const continueButton = document.querySelector('#scene-host #godot-continue');
  if (continueButton) {
    continueButton.textContent = session ? 'Продолжить тест' : !questionBankReady ? questionBankError ? 'Повторить загрузку' : 'Загрузка…' : questionBank.length ? 'Начать тест' : 'Вопросы недоступны';
    continueButton.disabled = !questionBankReady || questionBank.length === 0;
    if(questionBankError)continueButton.disabled=false;
  }
  document.querySelectorAll('#scene-host [data-round-size]').forEach(button=>{
    const size=Number(button.dataset.roundSize),saved=roundSession(size,progress);
    const done=saved?Math.min(saved.index+(typeof saved.selectedAnswer==='string'?1:0),saved.round.length):0;
    button.textContent=saved?`Улантуу · ${done}/${saved.round.length} →`:button.dataset.startLabel;
  });
}
function saveSession() {
  if (!quizRound.length) return;
  const progress = readProgress();
  const session={ round: quizRound, index: questionIndex, correct: correctCount, selectedAnswer, options: quizOptions };
  progress.roundSessions[String(quizRound.length)]=session;
  progress.session=session;
  progress.lastRoundSize=quizRound.length;
  writeProgress(progress);
  updateHomeProgress();
}
function saveProgress(roundSize, score) {
  const progress = readProgress();
  progress.rounds = (progress.rounds || 0) + 1;
  progress.total = (progress.total || 0) + roundSize;
  progress.correct = (progress.correct || 0) + score;
  const percent = Math.round(score / roundSize * 100);
  progress.best = Math.max(progress.best || 0, percent);
  progress.attempts = [{ score, total: roundSize, percent, completedAt: new Date().toISOString() }, ...(Array.isArray(progress.attempts) ? progress.attempts : [])].slice(0,30);
  delete progress.roundSessions[String(roundSize)];
  if(Number(progress.lastRoundSize)===roundSize){
    const remaining=Object.keys(progress.roundSessions).at(-1);
    progress.lastRoundSize=remaining?Number(remaining):null;
  }
  progress.session=progress.lastRoundSize?progress.roundSessions[String(progress.lastRoundSize)]||null:null;
  writeProgress(progress);
  updateHomeProgress();
}
function shuffle(items) { for (let i=items.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[items[i],items[j]]=[items[j],items[i]]}return items; }

function renderQuestion() {
  const item=quizRound[questionIndex];
  if (!Array.isArray(quizOptions) || !quizOptions.includes(item.answer)) {
    const distractors = [...new Set(questionBank.map(question => question.answer).filter(answer => answer && answer !== item.answer))];
    quizOptions = shuffle([item.answer, ...shuffle(distractors).slice(0,3)]);
  }
  locked = typeof selectedAnswer === 'string';
  document.querySelector('#quizCounter').textContent=`СУРОО ${questionIndex+1} / ${quizRound.length}`;
  document.querySelector('#quizScore').textContent=`${correctCount} туура`;
  document.querySelector('#quizProgress').style.width=`${(questionIndex+(locked?1:0))/quizRound.length*100}%`;
  document.querySelector('#question').textContent=item.question;
  const answers=document.querySelector('#answers');answers.replaceChildren();
  quizOptions.forEach((answer,index)=>{
    const button=document.createElement('button');button.type='button';button.className='answer-option';
    const key=document.createElement('span');key.className='answer-key';key.textContent=String.fromCharCode(65+index);
    const text=document.createElement('span');text.textContent=answer;button.append(key,text);
    if (locked) {
      button.disabled = true;
      if (answer === item.answer) button.classList.add('correct');
      if (answer === selectedAnswer && answer !== item.answer) button.classList.add('wrong');
    } else button.addEventListener('click',()=>chooseAnswer(button,answer===item.answer,item.answer));
    answers.append(button);
  });
  const feedback=document.querySelector('#feedback');
  feedback.textContent=locked?(selectedAnswer===item.answer?'Туура жооп!':`Туура жооп: ${item.answer}`):'';
  feedback.classList.toggle('show',locked);
  const next=document.querySelector('#nextQuestion');next.hidden=!locked;
  if (locked) next.textContent=questionIndex===quizRound.length-1?'Жыйынтыкты көрүү →':'Кийинки суроо →';
  saveSession();
}

function chooseAnswer(button,isCorrect,rightAnswer) {
  if(locked)return;locked=true;
  selectedAnswer = button.querySelector('span:last-child').textContent;
  const buttons=[...document.querySelectorAll('.answer-option')];buttons.forEach(item=>item.disabled=true);
  button.classList.add(isCorrect?'correct':'wrong');if(isCorrect)correctCount++;
  if(!isCorrect)for(const item of buttons)if(item.textContent.trim().slice(1).trim()===rightAnswer)item.classList.add('correct');
  const feedback=document.querySelector('#feedback');feedback.textContent=isCorrect?'Туура жооп!':`Туура жооп: ${rightAnswer}`;feedback.classList.add('show');
  document.querySelector('#quizScore').textContent=`${correctCount} туура`;
  document.querySelector('#quizProgress').style.width=`${(questionIndex+1)/quizRound.length*100}%`;
  const next=document.querySelector('#nextQuestion');next.hidden=false;next.textContent=questionIndex===quizRound.length-1?'Жыйынтыкты көрүү →':'Кийинки суроо →';
  saveSession();
}

function startQuiz(resume = true, roundSize = 10) {
  if(!questionBank.length)return;
  const saved = resume ? roundSize===null?activeSession():roundSession(roundSize) : null;
  if (saved) {
    quizRound=saved.round;questionIndex=saved.index;correctCount=saved.correct;
    selectedAnswer=typeof saved.selectedAnswer==='string'?saved.selectedAnswer:null;
    quizOptions=Array.isArray(saved.options)?saved.options:[];
  } else {
    quizRound=shuffle([...questionBank]).slice(0,Math.min(roundSize,questionBank.length));questionIndex=0;correctCount=0;
    selectedAnswer=null;quizOptions=[];
  }
  document.querySelector('#quizCard').hidden=false;document.querySelector('#quizResult').hidden=true;
  document.querySelector('#quizProgress').style.width='0%';document.querySelector('#quizScreen').hidden=false;
  document.querySelector('#quizScreen').scrollTop=0;renderQuestion();
}

function finishQuiz() {
  saveProgress(quizRound.length,correctCount);
  document.querySelector('#quizCard').hidden=true;document.querySelector('#quizResult').hidden=false;
  document.querySelector('#resultMedal').textContent=correctCount/quizRound.length>=.8?'🏆':correctCount/quizRound.length>=.5?'🥇':'📖';
  document.querySelector('#resultTitle').textContent=correctCount/quizRound.length>=.8?'Азамат, мыкты жыйынтык!':correctCount/quizRound.length>=.5?'Жакшы аракет!':'Дагы бир жолу сынап көр!';
  document.querySelector('#resultText').textContent=`${quizRound.length} суроодон ${correctCount} туура жооп бердиң (${Math.round(correctCount/quizRound.length*100)}%).`;
}

document.querySelector('#nextQuestion').addEventListener('click',()=>{questionIndex++;if(questionIndex>=quizRound.length)finishQuiz();else{selectedAnswer=null;quizOptions=[];renderQuestion()}});
document.querySelector('#exitQuiz').addEventListener('click',()=>{saveSession();document.querySelector('#quizScreen').hidden=true});
document.querySelector('#returnHome').addEventListener('click',()=>{document.querySelector('#quizScreen').hidden=true});
document.querySelector('#playAgain').addEventListener('click',()=>startQuiz(false,quizRound.length));
document.querySelector('#quizScreen').addEventListener('click',(event)=>{if(event.target.closest('#godot-continue'))startQuiz()});
window.addEventListener('manas-start-quiz',()=>{
  if(questionBankError)loadQuestionBank().then(()=>{if(questionBankReady)startQuiz(true,10)});
  else startQuiz(true,10);
});

function makeElement(tag, className, text) {
  const element=document.createElement(tag);
  if(className)element.className=className;
  if(text!==undefined)element.textContent=text;
  return element;
}
function addViewHeading(view,title,description) {
  view.append(makeElement('h1','app-view-title',title));
  if(description)view.append(makeElement('p','app-view-description',description));
}
function addStatCard(parent,label,value) {
  const card=makeElement('article','app-stat-card');
  card.append(makeElement('span','app-stat-label',label),makeElement('strong','app-stat-value',String(value)));
  parent.append(card);
}
function hideUnbuiltPlaceholders(renderer) {
  for(const node of renderer.model.nodes||[]){
    if(node.type==='PanelContainer'&&!(node.children||[]).length){
      renderer.nodeElements.get(node.path)?.setAttribute('hidden','');
    }
  }
  for(const node of renderer.model.nodes||[]){
    if(!['HFlowContainer','GridContainer'].includes(node.type))continue;
    const children=node.children||[];
    if(children.length&&children.every(child=>child.type==='PanelContainer'&&!(child.children||[]).length)){
      renderer.nodeElements.get(node.path)?.setAttribute('hidden','');
    }
  }
}
function showAppTab(tab) {
  if(!currentRenderer)return;
  const scroll=currentRenderer.nodeElements.get('VBoxContainer/ScrollContainer');
  const home=currentRenderer.nodeElements.get('VBoxContainer/ScrollContainer/MarginContainer');
  if(!scroll||!home)return;
  let page=scroll.querySelector(':scope > .app-tab-view');
  if(tab==='Home'){
    if(page)page.remove();
    home.hidden=false;scroll.scrollTop=0;updateHomeProgress();return;
  }
  home.hidden=true;
  if(!page){page=makeElement('main','app-tab-view');page.tabIndex=-1;scroll.append(page);}
  page.replaceChildren();
  const progress=readProgress();
  const rounds=Number(progress.rounds)||0,total=Number(progress.total)||0,correct=Number(progress.correct)||0;
  const accuracy=total?Math.round(correct/total*100):0;

  if(tab==='Glossary'){
    addViewHeading(page,'Суроолор жыйнагы',`${questionBank.length} суроо жана жооп`);
    const searchLabel=makeElement('label','app-search-label','Суроону же жоопту издөө');
    const search=makeElement('input','app-search');search.type='search';search.id='questionSearch';search.placeholder='Мисалы: Көкөтөй';search.autocomplete='off';searchLabel.htmlFor=search.id;
    const count=makeElement('p','app-view-count');
    const list=makeElement('div','app-question-list');
    page.append(searchLabel,search,count,list);
    const renderList=()=>{
      const query=search.value.trim().toLocaleLowerCase();
      const matches=questionBank.filter(item=>!query||`${item.question} ${item.answer}`.toLocaleLowerCase().includes(query));
      count.textContent=`${matches.length} суроо`;
      list.replaceChildren();
      if(!matches.length){list.append(makeElement('p','app-empty-state','Бул издөө боюнча суроо табылган жок.'));return;}
      for(const item of matches){
        const entry=makeElement('details','app-question-entry');
        entry.append(makeElement('summary','',item.question),makeElement('p','app-question-answer',item.answer));
        list.append(entry);
      }
    };
    search.addEventListener('input',renderList);renderList();
  } else if(tab==='Rating'){
    const attempts=Array.isArray(progress.attempts)?progress.attempts:[];
    addViewHeading(page,'Личные результаты','Результаты сохранены только в этом браузере.');
    if(!attempts.length){
      const previousBest=Number(progress.best)||0;
      if(previousBest){
        const previousCard=makeElement('article','app-highlight-card');previousCard.append(makeElement('span','app-stat-label','Лучший результат'),makeElement('strong','app-stat-value',`${previousBest}%`));page.append(previousCard);
        page.append(makeElement('p','app-empty-state','Подробная история начнёт сохраняться после следующего теста.'));
      }else page.append(makeElement('p','app-empty-state','Здесь появятся результаты завершённых тестов.'));
      const action=makeElement('button','app-primary-action','Начать тест');action.type='button';action.addEventListener('click',()=>startQuiz(false));page.append(action);
    }else{
      const best=Math.max(Number(progress.best)||0,...attempts.map(item=>Number(item.percent)||0));
      const bestCard=makeElement('article','app-highlight-card');bestCard.append(makeElement('span','app-stat-label','Лучший результат'),makeElement('strong','app-stat-value',`${best}%`));page.append(bestCard);
      const list=makeElement('ol','app-attempt-list');
      [...attempts].sort((a,b)=>(Number(b.percent)||0)-(Number(a.percent)||0)||String(b.completedAt||'').localeCompare(String(a.completedAt||''))).forEach((attempt,index)=>{
        const row=makeElement('li','app-attempt');
        const date=attempt.completedAt?new Date(attempt.completedAt):null;
        const dateLabel=date&&!Number.isNaN(date.valueOf())?new Intl.DateTimeFormat('ru-RU',{dateStyle:'medium'}).format(date):'Дата не указана';
        row.append(makeElement('span','app-attempt-rank',String(index+1).padStart(2,'0')),makeElement('span','app-attempt-date',dateLabel),makeElement('strong','app-attempt-score',`${attempt.score} / ${attempt.total} · ${attempt.percent}%`));list.append(row);
      });
      page.append(list);
    }
  } else if(tab==='Statistic'){
    addViewHeading(page,'Статистика','Только ваши результаты на этом устройстве.');
    const cards=makeElement('div','app-stats-grid');
    addStatCard(cards,'Завершено тестов',rounds);addStatCard(cards,'Отвечено вопросов',total);addStatCard(cards,'Правильных ответов',`${accuracy}%`);addStatCard(cards,'Лучший результат',`${Number(progress.best)||0}%`);
    page.append(cards);
    if(!rounds)page.append(makeElement('p','app-empty-state','Пройди первый тест, чтобы здесь появились данные.'));
  } else if(tab==='Profile'){
    addViewHeading(page,'Профиль','Локальные данные Manas Quiz');
    const card=makeElement('article','app-profile-card');
    card.append(makeElement('h2','','Асман'),makeElement('p','','Прогресс хранится в памяти этого браузера и не синхронизируется с другими устройствами.'));
    const stats=makeElement('div','app-profile-summary');
    stats.append(makeElement('span','',`${rounds} завершённых тестов`),makeElement('span','',`${accuracy}% правильных ответов`));
    card.append(stats);page.append(card);
  }
  scroll.scrollTop=0;
  page.focus({preventScroll:true});
}
window.addEventListener('manas-tab-change',(event)=>showAppTab(event.detail));

async function loadScene(file, supplementalFile = null, transition = null) {
  const [model, supplemental] = await Promise.all([
    fetch(versionedUrl(file)).then(response=>{if(!response.ok)throw new Error(`${file}: ${response.status}`);return response.json()}),
    supplementalFile ? fetch(versionedUrl(supplementalFile)).then(response=>response.ok?response.json():null) : Promise.resolve(null),
  ]);
  const host=file.includes('splash-screen')?document.querySelector('#splash-host'):document.querySelector('#scene-host');
  const renderer=new GodotSceneRenderer(host,model,supplemental||{});renderer.build();currentRenderer=renderer;
  if(file.includes('main-menu'))hideUnbuiltPlaceholders(renderer);
  renderer.playAutoplay((animationName)=>{
    const finishedConnection=(model.connections||[]).find(connection=>connection.signal==='animation_finished'&&connection.method==='_on_animation_player_animation_finished');
    if(finishedConnection&&file.includes('splash-screen')){
      host.hidden=true;
      loadScene('./scenes/main-menu.json','./styles/panel-bg-style.json').then(updateHomeProgress);
    }
  });
  return renderer;
}

async function boot() {
  const questions=loadQuestionBank();
  await loadScene('./scenes/splash-screen.json');
  await questions;
  updateHomeProgress();
  if('serviceWorker' in navigator && location.protocol.startsWith('http')){
    navigator.serviceWorker.register('./sw.js').catch(()=>{});
  }
}
async function loadQuestionBank() {
  questionBankReady=false;questionBankError=false;updateHomeProgress();
  try{
    const response=await fetch(versionedUrl('./questions.json'));
    if(!response.ok)throw new Error(`questions.json: ${response.status}`);
    const data=await response.json();
    questionBank=Array.isArray(data)?data:[data];questionBankReady=true;
  }catch(error){questionBankError=true;console.error('Question data could not be loaded',error);}
  updateHomeProgress();
}
boot().catch(error=>{console.error(error);document.querySelector('#splash-host').hidden=true;document.querySelector('#scene-host').textContent='Не удалось загрузить сцену Godot.'});
