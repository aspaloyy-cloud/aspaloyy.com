const APP_VERSION = '20261209-10';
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
      const labels = { Home: 'Главная', Glossary: 'Библиотека', Rating: 'Достижения', Statistic: 'Статистика', Profile: 'Профиль' };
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

const DAILY_GOAL_DEFAULT = 10;
const DAY_MS = 24 * 60 * 60 * 1000;
const REVIEW_INTERVAL_DAYS = [1, 3, 7, 14, 30];
const MODE_LABELS = {
  daily: 'План на сегодня',
  quick: 'Короткий раунд',
  new: 'Новые вопросы',
  review: 'Повторение',
  marathon: 'Вся база',
};
let currentRenderer;
let currentTab = 'Home';
let questionBank = [];
let questionBankReady = false;
let questionBankError = false;
let quizRound = [];
let quizMode = 'daily';
let questionIndex = 0;
let correctCount = 0;
let locked = false;
let selectedAnswer = null;
let quizOptions = [];
let memoryProgress = {};

function dayKey(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}
function russianPlural(value, one, few, many) {
  const number = Math.abs(Number(value)) % 100;
  const last = number % 10;
  if (number > 10 && number < 20) return many;
  if (last > 1 && last < 5) return few;
  if (last === 1) return one;
  return many;
}
function questionWord(value) {
  return russianPlural(value, 'вопрос', 'вопроса', 'вопросов');
}
function readProgress() {
  let progress = memoryProgress;
  try {
    const value = JSON.parse(localStorage.getItem('manas-quiz-progress') || 'null');
    if (value && typeof value === 'object') progress = value;
  } catch { /* Keep this tab playable when browser storage is unavailable. */ }
  if (!progress.roundSessions || typeof progress.roundSessions !== 'object') progress.roundSessions = {};
  if (!progress.questionProgress || typeof progress.questionProgress !== 'object') progress.questionProgress = {};
  if (!progress.dailyActivity || typeof progress.dailyActivity !== 'object') progress.dailyActivity = {};
  if (!Array.isArray(progress.bookmarks)) progress.bookmarks = [];
  if (![5, 10, 15].includes(Number(progress.dailyGoal))) progress.dailyGoal = DAILY_GOAL_DEFAULT;
  const legacy = validSession(progress.session) ? progress.session : null;
  if (legacy) {
    const inferred = legacy.mode || (legacy.round.length === 10 ? 'quick' : legacy.round.length === 160 ? 'marathon' : 'quick');
    legacy.mode = inferred;
    progress.roundSessions[inferred] ||= legacy;
  }
  for (const [key, value] of Object.entries(progress.roundSessions)) {
    if (!validSession(value)) continue;
    const inferred = key === '10' ? 'quick' : key === '160' ? 'marathon' : key === '20' ? 'quick' : key;
    if (inferred !== key && !progress.roundSessions[inferred]) {
      value.mode = inferred;
      progress.roundSessions[inferred] = value;
    }
  }
  memoryProgress = progress;
  return progress;
}
function writeProgress(progress) {
  memoryProgress = progress;
  try { localStorage.setItem('manas-quiz-progress', JSON.stringify(progress)); } catch { /* Playable without persistence. */ }
}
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
function roundSession(mode, progress = readProgress()) {
  const saved = progress.roundSessions?.[mode];
  if (validSession(saved)) return saved;
  const current = progress.session;
  return validSession(current) && (current.mode === mode || (!current.mode && mode === 'quick')) ? current : null;
}
function latestSession(progress = readProgress()) {
  const sessions = Object.entries(progress.roundSessions || {})
    .filter(([, session]) => validSession(session))
    .sort((a, b) => Number(b[1].updatedAt) - Number(a[1].updatedAt));
  if (validSession(progress.session)) return progress.session;
  return sessions[0]?.[1] || null;
}function questionRecord(item, progress = readProgress()) {
  return progress.questionProgress[item.question] || {};
}
function unseenQuestions(progress = readProgress()) {
  return questionBank.filter(item => !questionRecord(item, progress).seen);
}
function dueQuestions(progress = readProgress(), now = Date.now()) {
  return questionBank.filter(item => {
    const record = questionRecord(item, progress);
    return record.seen && Number(record.dueAt) <= now;
  }).sort((a, b) => Number(questionRecord(a, progress).dueAt) - Number(questionRecord(b, progress).dueAt));
}
function errorQuestions(progress = readProgress()) {
  return questionBank.filter(item => questionRecord(item, progress).lastCorrect === false);
}
function reviewQuestions(progress = readProgress()) {
  const included = new Set();
  return [...dueQuestions(progress), ...errorQuestions(progress)].filter(item => {
    if (included.has(item.question)) return false;
    included.add(item.question);
    return true;
  });
}
function uniqueQuestions(items) {
  const seen = new Set();
  return items.filter(item => {
    if (seen.has(item.question)) return false;
    seen.add(item.question);
    return true;
  });
}
function buildRound(mode, progress = readProgress()) {
  const all = [...questionBank];
  const unseen = shuffle(unseenQuestions(progress));
  const due = dueQuestions(progress);
  const reviews = reviewQuestions(progress);
  const weak = all.filter(item => questionRecord(item, progress).seen)
    .sort((a, b) => (Number(questionRecord(a, progress).mastery) - Number(questionRecord(b, progress).mastery)) ||
      (Number(questionRecord(a, progress).dueAt) - Number(questionRecord(b, progress).dueAt)));
  let pool;
  if (mode === 'new') pool = unseen;
  else if (mode === 'review') pool = shuffle(reviews);
  else if (mode === 'marathon') pool = shuffle(all);
  else if (mode === 'quick') pool = shuffle(all);
  else pool = uniqueQuestions([...due, ...unseen, ...shuffle(weak), ...shuffle(all)]);
  const goal = Number(progress.dailyGoal) || DAILY_GOAL_DEFAULT;
  const size = mode === 'marathon' ? pool.length : mode === 'quick' ? Math.min(10, pool.length) : Math.min(goal, pool.length);
  return pool.slice(0, size);
}
function todayActivity(progress = readProgress()) {
  const key = dayKey();
  if (!progress.dailyActivity[key]) progress.dailyActivity[key] = { answered: 0, correct: 0, sessions: 0 };
  return progress.dailyActivity[key];
}
function completedStreak(progress = readProgress()) {
  const goal = Number(progress.dailyGoal) || DAILY_GOAL_DEFAULT;
  let cursor = new Date();
  if ((Number(progress.dailyActivity[dayKey(cursor)]?.answered) || 0) < goal) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while ((Number(progress.dailyActivity[dayKey(cursor)]?.answered) || 0) >= goal) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
function bestStreak(progress = readProgress()) {
  const goal = Number(progress.dailyGoal) || DAILY_GOAL_DEFAULT;
  const dates = Object.keys(progress.dailyActivity).filter(key => Number(progress.dailyActivity[key]?.answered) >= goal).sort();
  let best = 0, run = 0, previous = null;
  for (const key of dates) {
    const date = new Date(key + 'T12:00:00');
    const expected = previous ? new Date(previous + 'T12:00:00') : null;
    if (expected && Math.round((date - expected) / DAY_MS) === 1) run++;
    else run = 1;
    best = Math.max(best, run);
    previous = key;
  }
  return best;
}
function masteryCount(progress = readProgress()) {
  return Object.values(progress.questionProgress).filter(record => Number(record.mastery) >= 3).length;
}
function updateHomeProgress() {
  const scroll = currentRenderer?.nodeElements.get('VBoxContainer/ScrollContainer');
  const quizScreen = document.querySelector('#quizScreen');
  if (!scroll || !scroll.querySelector(':scope > .home-dashboard')) return;
  if (currentTab === 'Home' && quizScreen?.hidden) renderHomeDashboard();
  else refreshHomeDashboard();
}
function saveSession() {
  if (!quizRound.length) return;
  const progress = readProgress();
  const session = { mode: quizMode, round: quizRound, index: questionIndex, correct: correctCount, selectedAnswer, options: quizOptions, updatedAt: Date.now() };
  progress.roundSessions[quizMode] = session;
  progress.session = session;
  progress.lastMode = quizMode;
  writeProgress(progress);
  updateHomeProgress();
}
function saveProgress(roundSize, score) {
  const progress = readProgress();
  progress.rounds = (Number(progress.rounds) || 0) + 1;
  progress.total = (Number(progress.total) || 0) + roundSize;
  progress.correct = (Number(progress.correct) || 0) + score;
  const percent = Math.round(score / roundSize * 100);
  progress.best = Math.max(Number(progress.best) || 0, percent);
  progress.attempts = [{ mode: quizMode, score, total: roundSize, percent, completedAt: new Date().toISOString() },
    ...(Array.isArray(progress.attempts) ? progress.attempts : [])].slice(0, 50);
  delete progress.roundSessions[quizMode];
  progress.session = null;
  progress.lastCompletedMode = quizMode;
  const activity = todayActivity(progress);
  activity.sessions = (Number(activity.sessions) || 0) + 1;
  writeProgress(progress);
  updateHomeProgress();
}
function shuffle(items) {
  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
function recordAnswer(item, isCorrect) {
  const progress = readProgress();
  const now = Date.now();
  const record = progress.questionProgress[item.question] || { seen: false, mastery: 0, asked: 0, correct: 0, wrong: 0 };
  const canAdvance = !record.seen || !Number(record.dueAt) || Number(record.dueAt) <= now || record.lastCorrect === false;
  record.seen = true;
  record.asked = (Number(record.asked) || 0) + 1;
  record.lastAnsweredAt = now;
  record.lastCorrect = isCorrect;
  if (isCorrect) {
    record.correct = (Number(record.correct) || 0) + 1;
    const level = Number(record.mastery) || 0;
    if (canAdvance) {
      record.mastery = Math.min(REVIEW_INTERVAL_DAYS.length, level + 1);
      record.intervalDays = REVIEW_INTERVAL_DAYS[record.mastery - 1];
      record.dueAt = now + record.intervalDays * DAY_MS;
    } else record.intervalDays = REVIEW_INTERVAL_DAYS[Math.max(0, level - 1)] || 1;
  } else {
    record.wrong = (Number(record.wrong) || 0) + 1;
    record.mastery = 0;
    record.intervalDays = 0;
    record.dueAt = now + 15 * 60 * 1000;
  }
  progress.questionProgress[item.question] = record;
  const activity = todayActivity(progress);
  activity.answered = (Number(activity.answered) || 0) + 1;
  if (isCorrect) activity.correct = (Number(activity.correct) || 0) + 1;
  writeProgress(progress);
  return record;
}
function renderQuestion() {
  const item = quizRound[questionIndex];
  if (!Array.isArray(quizOptions) || !quizOptions.includes(item.answer)) {
    const distractors = [...new Set(questionBank.map(question => question.answer).filter(answer => answer && answer !== item.answer))];
    quizOptions = shuffle([item.answer, ...shuffle(distractors).slice(0, 3)]);
  }
  locked = typeof selectedAnswer === 'string';
  document.querySelector('#quizModeLabel').textContent = MODE_LABELS[quizMode] || MODE_LABELS.daily;
  document.querySelector('#quizCounter').textContent = 'СУРОО ' + (questionIndex + 1) + ' / ' + quizRound.length;
  document.querySelector('#quizScore').textContent = correctCount + ' туура';
  document.querySelector('#quizProgress').style.width = ((questionIndex + (locked ? 1 : 0)) / quizRound.length * 100) + '%';
  document.querySelector('#question').textContent = item.question;
  const answers = document.querySelector('#answers');
  answers.replaceChildren();
  quizOptions.forEach((answer, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-option';
    const key = document.createElement('span');
    key.className = 'answer-key';
    key.textContent = String.fromCharCode(65 + index);
    const text = document.createElement('span');
    text.textContent = answer;
    button.append(key, text);
    if (locked) {
      button.disabled = true;
      if (answer === item.answer) button.classList.add('correct');
      if (answer === selectedAnswer && answer !== item.answer) button.classList.add('wrong');
    } else button.addEventListener('click', () => chooseAnswer(button, answer === item.answer, item.answer));
    answers.append(button);
  });
  const feedback = document.querySelector('#feedback');
  if (locked) {
    const record = questionRecord(item);
    const followUp = selectedAnswer === item.answer
      ? 'Следующее повторение — через ' + record.intervalDays + ' дн.'
      : 'Вопрос попадёт в очередь повторения.';
    feedback.textContent = (selectedAnswer === item.answer ? 'Туура жооп! ' : 'Туура жооп: ' + item.answer + '. ') + followUp;
  } else feedback.textContent = '';
  feedback.classList.toggle('show', locked);
  const next = document.querySelector('#nextQuestion');
  next.hidden = !locked;
  if (locked) next.textContent = questionIndex === quizRound.length - 1 ? 'Завершить занятие →' : 'К следующему вопросу →';
  saveSession();
}
function chooseAnswer(button, isCorrect, rightAnswer) {
  if (locked) return;
  locked = true;
  selectedAnswer = button.querySelector('span:last-child').textContent;
  const buttons = [...document.querySelectorAll('.answer-option')];
  buttons.forEach(item => { item.disabled = true; });
  button.classList.add(isCorrect ? 'correct' : 'wrong');
  if (isCorrect) correctCount++;
  else for (const item of buttons) if (item.textContent.trim().slice(1).trim() === rightAnswer) item.classList.add('correct');
  const item = quizRound[questionIndex];
  const record = recordAnswer(item, isCorrect);
  const feedback = document.querySelector('#feedback');
  const schedule = isCorrect ? 'Следующее повторение — через ' + record.intervalDays + ' дн.' : 'Вопрос попадёт в очередь повторения.';
  feedback.textContent = (isCorrect ? 'Правильно. ' : 'Правильный ответ: ' + rightAnswer + '. ') + schedule;
  feedback.classList.add('show');
  document.querySelector('#quizScore').textContent = correctCount + ' туура';
  document.querySelector('#quizProgress').style.width = ((questionIndex + 1) / quizRound.length * 100) + '%';
  const next = document.querySelector('#nextQuestion');
  next.hidden = false;
  next.textContent = questionIndex === quizRound.length - 1 ? 'Завершить занятие →' : 'К следующему вопросу →';
  saveSession();
}
function startQuiz(mode = 'daily', resume = true) {
  if (!questionBankReady) {
    loadQuestionBank().then(() => { if (questionBankReady) startQuiz(mode, resume); });
    return;
  }
  if (!questionBank.length) { showToast('База вопросов пока недоступна.'); return; }
  quizMode = MODE_LABELS[mode] ? mode : 'daily';
  const saved = resume ? roundSession(quizMode) : null;
  if (saved) {
    quizRound = saved.round;
    questionIndex = saved.index;
    correctCount = saved.correct;
    selectedAnswer = typeof saved.selectedAnswer === 'string' ? saved.selectedAnswer : null;
    quizOptions = Array.isArray(saved.options) ? saved.options : [];
  } else {
    quizRound = buildRound(quizMode);
    questionIndex = 0;
    correctCount = 0;
    selectedAnswer = null;
    quizOptions = [];
  }
  if (!quizRound.length) {
    showToast(quizMode === 'new' ? 'Новые вопросы закончились. Запусти повторение.' : 'Сейчас нет вопросов для этого режима.');
    return;
  }
  document.querySelector('#quizCard').hidden = false;
  document.querySelector('#quizResult').hidden = true;
  document.querySelector('#quizProgress').style.width = '0%';
  document.querySelector('#quizScreen').hidden = false;
  document.querySelector('#quizScreen').scrollTop = 0;
  renderQuestion();
}
function finishQuiz() {
  saveProgress(quizRound.length, correctCount);
  document.querySelector('#quizCard').hidden = true;
  document.querySelector('#quizResult').hidden = false;
  document.querySelector('#resultMedal').textContent = correctCount / quizRound.length >= .8 ? '🏆' : correctCount / quizRound.length >= .5 ? '🥇' : '📖';
  document.querySelector('#resultTitle').textContent = correctCount / quizRound.length >= .8 ? 'Мыкты жыйынтык!' : correctCount / quizRound.length >= .5 ? 'Хорошая работа!' : 'Продолжай учиться';
  document.querySelector('#resultText').textContent = quizRound.length + ' вопросов · ' + correctCount + ' правильных · ' +
    Math.round(correctCount / quizRound.length * 100) + '%. Сложные вопросы появятся в повторении.';
}
function showToast(message) {
  let toast = document.querySelector('.app-toast');
  if (!toast) {
    toast = makeElement('div', 'app-toast');
    toast.setAttribute('role', 'status');
    document.body.append(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 2800);
}
function closeQuiz() {
  saveSession();
  document.querySelector('#quizScreen').hidden = true;
  showAppTab(currentTab);
}
document.querySelector('#nextQuestion').addEventListener('click', () => {
  questionIndex++;
  if (questionIndex >= quizRound.length) finishQuiz();
  else { selectedAnswer = null; quizOptions = []; renderQuestion(); }
});
document.querySelector('#exitQuiz').addEventListener('click', closeQuiz);
document.querySelector('#returnHome').addEventListener('click', () => { document.querySelector('#quizScreen').hidden = true; navigateToTab('Home'); });
document.querySelector('#playAgain').addEventListener('click', () => startQuiz(quizMode, false));
window.addEventListener('manas-start-quiz', event => startQuiz(event.detail?.mode || 'daily', true));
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
function goalProgress(progress = readProgress()) {
  const activity = progress.dailyActivity[dayKey()] || {};
  const goal = Number(progress.dailyGoal) || DAILY_GOAL_DEFAULT;
  const answered = Number(activity.answered) || 0;
  return { goal, answered, percent: Math.min(100, Math.round(answered / goal * 100)) };
}
function modeButton(mode, title, description, countText, index) {
  const button = makeElement('button', 'mode-card mode-card-' + mode);
  button.type = 'button';
  button.dataset.startMode = mode;
  button.setAttribute('aria-label', title + '. ' + description + ' ' + countText);
  const copy = makeElement('span', 'mode-copy');
  copy.append(makeElement('strong', 'mode-title', title),
    makeElement('span', 'mode-description', description),
    makeElement('span', 'mode-count', countText));
  button.append(makeElement('span', 'mode-index', String(index).padStart(2, '0')),
    copy, makeElement('span', 'mode-arrow', '→'));
  button.addEventListener('click', () => startQuiz(mode, true));
  return button;
}
function renderHomeDashboard() {
  const scroll = currentRenderer?.nodeElements.get('VBoxContainer/ScrollContainer');
  if (!scroll) return;
  const progress = readProgress();
  const dashboard = makeElement('main', 'home-dashboard');
  dashboard.setAttribute('aria-labelledby', 'homeTitle');

  const header = makeElement('header', 'home-header');
  const identity = makeElement('div', 'home-identity');
  identity.append(makeElement('p', 'home-kicker', 'МАНАС ТААНУУ'), makeElement('h1', 'home-title', 'Привет, Асман'));
  identity.querySelector('h1').id = 'homeTitle';
  const profile = makeElement('button', 'home-profile-button');
  profile.type = 'button';
  profile.setAttribute('aria-label', 'Открыть профиль');
  const avatar = document.createElement('img');
  avatar.src = './assets/icon.png';
  avatar.alt = '';
  profile.append(avatar);
  profile.addEventListener('click', () => navigateToTab('Profile'));
  header.append(identity, profile);
  dashboard.append(header);

  const overview = makeElement('section', 'home-overview');
  overview.setAttribute('aria-label', 'План обучения');
  const daily = makeElement('article', 'daily-card');
  daily.append(makeElement('p', 'section-eyebrow', 'ТВОЙ ПЛАН'),
    makeElement('h2', 'daily-title', 'Занятие на сегодня'),
    makeElement('p', 'daily-description', 'Повтори то, что уже изучал, и добавь в память новые вопросы.'));
  const dailyTrack = makeElement('div', 'daily-progress-track');
  const dailyFill = makeElement('span', 'daily-progress-fill');
  dailyFill.dataset.dailyFill = '';
  dailyTrack.append(dailyFill);
  dailyTrack.setAttribute('role', 'progressbar');
  dailyTrack.setAttribute('aria-label', 'Выполнение дневной цели');
  dailyTrack.setAttribute('aria-valuemin', '0');
  dailyTrack.setAttribute('aria-valuemax', String(progress.dailyGoal || DAILY_GOAL_DEFAULT));
  const dailyMeta = makeElement('div', 'daily-progress-meta');
  dailyMeta.append(makeElement('strong', 'daily-progress-count'), makeElement('span', 'daily-progress-note'));
  const dailyAction = makeElement('button', 'daily-action', 'Начать занятие');
  dailyAction.type = 'button';
  dailyAction.addEventListener('click', () => startQuiz(latestSession()?.mode || 'daily', true));
  const lessonRule = makeElement('p', 'daily-rule', 'Ошибки возвращаются раньше. Верные ответы повторяются через 1, 3, 7, 14 и 30 дней.');
  daily.append(dailyTrack, dailyMeta, dailyAction, lessonRule);
  overview.append(daily);

  const snapshot = makeElement('aside', 'learning-snapshot');
  snapshot.append(makeElement('p', 'section-eyebrow', 'ТВОЙ ПРОГРЕСС'),
    makeElement('h2', 'snapshot-title', 'Память строится постепенно'),
    makeElement('p', 'snapshot-description', 'Здесь только твои ответы на этом устройстве.'));
  const snapshotStats = makeElement('div', 'snapshot-stats');
  [['home-streak', 'Серия дней'], ['home-studied', 'Изучено вопросов'], ['home-due', 'На повторение'], ['home-mastery', 'Усвоено']].forEach(([key, label]) => {
    const stat = makeElement('div', 'snapshot-stat');
    stat.dataset.metric = key;
    stat.append(makeElement('strong', 'snapshot-value', '0'), makeElement('span', 'snapshot-label', label));
    snapshotStats.append(stat);
  });
  const bankProgress = makeElement('div', 'bank-progress');
  bankProgress.append(makeElement('div', 'bank-progress-label', 'Пройдено вопросов'),
    makeElement('div', 'bank-progress-track', ''));
  const bankFill = makeElement('span', 'bank-progress-fill');
  bankFill.dataset.bankFill = '';
  bankProgress.querySelector('.bank-progress-track').append(bankFill);
  const bankCount = makeElement('span', 'bank-progress-count', '0 / 0');
  bankCount.dataset.bankCount = '';
  bankProgress.querySelector('.bank-progress-label').append(bankCount);
  snapshot.append(snapshotStats, bankProgress);
  overview.append(snapshot);
  dashboard.append(overview);

  const modesSection = makeElement('section', 'modes-section');
  const modesHeading = makeElement('div', 'section-heading');
  modesHeading.append(makeElement('div', '', ''));
  modesHeading.firstElementChild.append(makeElement('p', 'section-eyebrow', 'ВЫБЕРИ СВОЙ ТЕМП'),
    makeElement('h2', 'section-title', 'Другие занятия'));
  modesSection.append(modesHeading);
  const modes = makeElement('div', 'mode-grid');
  modes.append(
    modeButton('quick', 'Короткий раунд', 'Случайная подборка из всей базы.', '10 вопросов', 1),
    modeButton('new', 'Изучить новое', 'Только вопросы, на которые ты ещё не отвечал.', '0 новых', 2),
    modeButton('review', 'Повторить сложное', 'Ошибки и вопросы, которым пора вернуться.', '0 к повторению', 3),
    modeButton('marathon', 'Вся база', 'Большой раунд по всем вопросам о Манасе.', questionBank.length + ' вопросов', 4),
  );
  dashboard.append(modesSection);
  modesSection.append(modes);

  const method = makeElement('section', 'learning-method');
  method.append(makeElement('div', 'method-mark', '↻'));
  const methodCopy = makeElement('div', 'method-copy');
  methodCopy.append(makeElement('h2', '', 'Как устроено обучение'),
    makeElement('p', '', 'Каждый ответ меняет расписание следующего занятия. Незнакомые и сложные вопросы возвращаются чаще, освоенные — реже.'));
  method.append(methodCopy);
  dashboard.append(method);

  scroll.replaceChildren(dashboard);
  refreshHomeDashboard(dashboard);
}
function refreshHomeDashboard(root = document.querySelector('#scene-host .home-dashboard')) {
  if (!root) return;
  const progress = readProgress();
  const goal = goalProgress(progress);
  const activeSession = latestSession(progress);
  const due = reviewQuestions(progress).length;
  const fresh = unseenQuestions(progress).length;
  const studied = Object.values(progress.questionProgress).filter(record => record.seen).length;
  const learned = masteryCount(progress);
  const streak = completedStreak(progress);
  const dayLabel = new Intl.DateTimeFormat('ru-RU', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
  const date = root.querySelector('.home-kicker');
  if (date) date.textContent = dayLabel.toLocaleUpperCase('ru-RU');
  const fill = root.querySelector('[data-daily-fill]');
  if (fill) fill.style.width = goal.percent + '%';
  const track = root.querySelector('.daily-progress-track');
  if (track) track.setAttribute('aria-valuenow', String(Math.min(goal.answered, goal.goal)));
  const count = root.querySelector('.daily-progress-count');
  if (count) count.textContent = Math.min(goal.answered, goal.goal) + ' / ' + goal.goal + ' ' + questionWord(goal.goal);
  const note = root.querySelector('.daily-progress-note');
  if (note) note.textContent = !questionBankReady
    ? (questionBankError ? 'Не удалось загрузить базу' : 'Загружаем вопросы…')
    : goal.answered >= goal.goal ? 'Цель выполнена' : goal.goal - goal.answered + ' до дневной цели';
  const action = root.querySelector('.daily-action');
  if (action) {
    action.textContent = !questionBankReady && questionBankError ? 'Повторить загрузку'
      : activeSession ? 'Продолжить: ' + (MODE_LABELS[activeSession.mode] || 'занятие') : goal.answered >= goal.goal ? 'Закрепить результат' : 'Начать занятие';
    action.disabled = (!questionBankReady && !questionBankError) || (questionBankReady && !questionBank.length);
  }
  const metrics = {
    'home-streak': streak,
    'home-studied': studied,
    'home-due': due,
    'home-mastery': learned,
  };
  for (const [key, value] of Object.entries(metrics)) {
    const element = root.querySelector('[data-metric="' + key + '"] .snapshot-value');
    if (element) element.textContent = String(value);
  }
  const bankFill = root.querySelector('[data-bank-fill]');
  if (bankFill) bankFill.style.width = (questionBank.length ? Math.round(studied / questionBank.length * 100) : 0) + '%';
  const bankCount = root.querySelector('[data-bank-count]');
  if (bankCount) bankCount.textContent = studied + ' / ' + questionBank.length;
  const newCount = root.querySelector('.mode-card-new .mode-count');
  if (newCount) newCount.textContent = fresh + ' ' + russianPlural(fresh, 'новый вопрос', 'новых вопроса', 'новых вопросов');
  const reviewCount = root.querySelector('.mode-card-review .mode-count');
  if (reviewCount) reviewCount.textContent = due + ' ' + russianPlural(due, 'вопрос к повторению', 'вопроса к повторению', 'вопросов к повторению');
  const marathonCount = root.querySelector('.mode-card-marathon .mode-count');
  if (marathonCount) marathonCount.textContent = questionBank.length + ' вопросов';
  root.querySelectorAll('[data-start-mode]').forEach(button => {
    const mode = button.dataset.startMode;
    const available = mode === 'new' ? fresh : mode === 'review' ? due : questionBank.length;
    const saved = roundSession(mode, progress);
    const count = button.querySelector('.mode-count');
    if (saved && count) {
      const answered = Math.min(saved.index + (typeof saved.selectedAnswer === 'string' ? 1 : 0), saved.round.length);
      count.textContent = 'Продолжить · ' + answered + ' / ' + saved.round.length;
    } else if (mode === 'new' && count) count.textContent = fresh + ' ' + russianPlural(fresh, 'новый вопрос', 'новых вопроса', 'новых вопросов');
    else if (mode === 'review' && count) count.textContent = due + ' ' + russianPlural(due, 'вопрос к повторению', 'вопроса к повторению', 'вопросов к повторению');
    button.disabled = !questionBankReady || (available === 0 && !saved);
  });
}
function navigateToTab(tab) {
  const path = 'VBoxContainer/Nav-Bar/HBoxContainer/' + tab + '-Button';
  const button = currentRenderer?.nodeElements.get(path);
  if (button) currentRenderer.selectTab(button);
  window.dispatchEvent(new CustomEvent('manas-tab-change', { detail: tab }));
}
function addSectionHeading(parent, kicker, title, description) {
  const heading = makeElement('div', 'section-heading');
  const copy = makeElement('div', '');
  if (kicker) copy.append(makeElement('p', 'section-eyebrow', kicker));
  copy.append(makeElement('h2', 'section-title', title));
  if (description) copy.append(makeElement('p', 'app-view-description', description));
  heading.append(copy);
  parent.append(heading);
}
function toggleBookmark(question, button) {
  const progress = readProgress();
  const index = progress.bookmarks.indexOf(question);
  const saved = index < 0;
  if (saved) progress.bookmarks.push(question);
  else progress.bookmarks.splice(index, 1);
  writeProgress(progress);
  button.textContent = saved ? '★' : '☆';
  button.setAttribute('aria-pressed', String(saved));
  button.setAttribute('aria-label', saved ? 'Убрать из закладок' : 'Добавить в закладки');
  showToast(saved ? 'Вопрос сохранён.' : 'Вопрос удалён из закладок.');
}
function renderGlossary(page) {
  addViewHeading(page, 'Библиотека вопросов', questionBank.length + ' вопросов и ответов по эпосу «Манас»');
  const controls = makeElement('div', 'library-controls');
  const search = makeElement('input', 'app-search');
  search.type = 'search';
  search.id = 'questionSearch';
  search.placeholder = 'Найти вопрос или ответ';
  search.autocomplete = 'off';
  search.setAttribute('aria-label', 'Поиск по вопросам и ответам');
  const filters = makeElement('div', 'library-filters');
  const allButton = makeElement('button', 'library-filter is-active', 'Все вопросы');
  const savedButton = makeElement('button', 'library-filter', 'Закладки');
  allButton.type = savedButton.type = 'button';
  filters.append(allButton, savedButton);
  controls.append(search, filters);
  const count = makeElement('p', 'app-view-count');
  const list = makeElement('div', 'app-question-list');
  page.append(controls, count, list);
  let savedOnly = false;
  const renderList = () => {
    const query = search.value.trim().toLocaleLowerCase();
    const bookmarks = readProgress().bookmarks;
    const matches = questionBank.filter(item =>
      (!savedOnly || bookmarks.includes(item.question)) &&
      (!query || (item.question + ' ' + item.answer).toLocaleLowerCase().includes(query)));
    count.textContent = matches.length + ' ' + questionWord(matches.length);
    list.replaceChildren();
    if (!matches.length) {
      list.append(makeElement('p', 'app-empty-state', savedOnly ? 'Закладок пока нет. Нажми ☆ у вопроса, чтобы сохранить его для изучения.' : 'По этому запросу ничего не найдено.'));
      return;
    }
    for (const item of matches) {
      const entry = makeElement('article', 'app-question-entry');
      const head = makeElement('div', 'question-entry-head');
      const toggle = makeElement('button', 'question-toggle', item.question);
      toggle.type = 'button';
      toggle.setAttribute('aria-expanded', 'false');
      const answer = makeElement('div', 'app-question-answer', item.answer);
      answer.hidden = true;
      toggle.addEventListener('click', () => {
        answer.hidden = !answer.hidden;
        toggle.setAttribute('aria-expanded', String(!answer.hidden));
      });
      const bookmark = makeElement('button', 'bookmark-toggle', readProgress().bookmarks.includes(item.question) ? '★' : '☆');
      bookmark.type = 'button';
      const saved = readProgress().bookmarks.includes(item.question);
      bookmark.setAttribute('aria-pressed', String(saved));
      bookmark.setAttribute('aria-label', saved ? 'Убрать из закладок' : 'Добавить в закладки');
      bookmark.addEventListener('click', () => {
        toggleBookmark(item.question, bookmark);
        if (savedOnly && !readProgress().bookmarks.includes(item.question)) renderList();
      });
      head.append(toggle, bookmark);
      entry.append(head, answer);
      list.append(entry);
    }
  };
  allButton.addEventListener('click', () => {
    savedOnly = false;
    allButton.classList.add('is-active');
    savedButton.classList.remove('is-active');
    renderList();
  });
  savedButton.addEventListener('click', () => {
    savedOnly = true;
    savedButton.classList.add('is-active');
    allButton.classList.remove('is-active');
    renderList();
  });
  search.addEventListener('input', renderList);
  renderList();
}
function addStatCard(parent, label, value, note = '') {
  const card = makeElement('article', 'app-stat-card');
  card.append(makeElement('span', 'app-stat-label', label), makeElement('strong', 'app-stat-value', String(value)));
  if (note) card.append(makeElement('span', 'app-stat-note', note));
  parent.append(card);
}
function renderAchievements(page, progress) {
  const attempts = Array.isArray(progress.attempts) ? progress.attempts : [];
  const seen = Object.values(progress.questionProgress).filter(record => record.seen).length;
  const learned = masteryCount(progress);
  const definitions = [
    ['first-round', 'Первое занятие', 'Заверши свой первый раунд.', (Number(progress.rounds) || 0) >= 1],
    ['ten-questions', 'Первые десять', 'Ответь на десять разных вопросов.', seen >= 10],
    ['steady-week', 'Ритм учёбы', 'Выполняй дневную цель три дня подряд.', bestStreak(progress) >= 3],
    ['sharp-memory', 'Точная память', 'Получи 80% или выше хотя бы в одном раунде.', attempts.some(item => Number(item.percent) >= 80)],
    ['mastered', 'Уверенное знание', 'Усвой десять вопросов: трижды ответь верно с интервалами.', learned >= 10],
    ['collector', 'Вся база', 'Ответь на каждый вопрос из библиотеки.', questionBank.length > 0 && seen >= questionBank.length],
    ['bookmarks', 'Личная подборка', 'Сохрани десять вопросов в закладки.', progress.bookmarks.length >= 10],
  ];
  const unlocked = definitions.filter(item => item[3]).length;
  const intro = makeElement('section', 'achievement-overview');
  intro.append(makeElement('p', 'section-eyebrow', 'ТВОИ ВЕХИ'),
    makeElement('h2', 'section-title', 'Учёба складывается из маленьких побед'),
    makeElement('p', 'app-view-description', unlocked + ' из ' + definitions.length + ' достижений открыто'));
  const list = makeElement('div', 'achievement-grid');
  for (const [id, title, detail, earned] of definitions) {
    const badge = makeElement('article', 'achievement-card' + (earned ? ' is-earned' : ''));
    badge.dataset.achievement = id;
    badge.append(makeElement('span', 'achievement-mark', earned ? '✓' : '·'),
      makeElement('strong', 'achievement-title', title),
      makeElement('span', 'achievement-detail', detail),
      makeElement('span', 'achievement-state', earned ? 'Открыто' : 'Впереди'));
    list.append(badge);
  }
  page.append(intro, list);
  const historyTitle = makeElement('h2', 'section-title history-title', 'Последние результаты');
  page.append(historyTitle);
  if (!attempts.length) {
    page.append(makeElement('p', 'app-empty-state', 'Здесь появится история завершённых занятий.'));
    const action = makeElement('button', 'app-primary-action', 'Начать занятие');
    action.type = 'button';
    action.addEventListener('click', () => startQuiz('daily', true));
    page.append(action);
    return;
  }
  const history = makeElement('ol', 'app-attempt-list');
  attempts.slice(0, 10).forEach((attempt, index) => {
    const row = makeElement('li', 'app-attempt');
    const date = attempt.completedAt ? new Date(attempt.completedAt) : null;
    const dateLabel = date && !Number.isNaN(date.valueOf())
      ? new Intl.DateTimeFormat('ru-RU', { dateStyle: 'medium' }).format(date) : 'Дата не указана';
    const mode = MODE_LABELS[attempt.mode] || 'Занятие';
    row.append(makeElement('span', 'app-attempt-rank', String(index + 1).padStart(2, '0')),
      makeElement('span', 'app-attempt-date', dateLabel + ' · ' + mode),
      makeElement('strong', 'app-attempt-score', attempt.score + ' / ' + attempt.total + ' · ' + attempt.percent + '%'));
    history.append(row);
  });
  page.append(history);
}
function renderStatistics(page, progress) {
  const activity = progress.dailyActivity || {};
  const seen = Object.values(progress.questionProgress).filter(record => record.seen).length;
  const learned = masteryCount(progress);
  const due = reviewQuestions(progress).length;
  const newCount = unseenQuestions(progress).length;
  const total = Number(progress.total) || 0;
  const correct = Number(progress.correct) || 0;
  const accuracy = total ? Math.round(correct / total * 100) : 0;
  addViewHeading(page, 'Статистика', 'Измеримый прогресс по ответам, повторам и дневной цели.');
  const summary = makeElement('div', 'app-stats-grid');
  addStatCard(summary, 'Вопросов пройдено', seen, 'из ' + questionBank.length);
  addStatCard(summary, 'Усвоено', learned, 'верно с интервалами');
  addStatCard(summary, 'Точность', accuracy + '%', correct + ' верных ответов');
  addStatCard(summary, 'Серия дней', completedStreak(progress), 'лучший результат — ' + bestStreak(progress));
  page.append(summary);
  addSectionHeading(page, 'ПОСЛЕДНИЕ 7 ДНЕЙ', 'Ритм занятий', 'Количество вопросов, на которые ты ответил за день.');
  const chart = makeElement('div', 'activity-chart');
  chart.setAttribute('role', 'img');
  chart.setAttribute('aria-label', 'Количество ответов за последние семь дней');
  const bars = makeElement('div', 'activity-bars');
  const days = [];
  for (let offset = 6; offset >= 0; offset--) {
    const date = new Date();
    date.setDate(date.getDate() - offset);
    days.push({ key: dayKey(date), date });
  }
  const max = Math.max(1, ...days.map(item => Number(activity[item.key]?.answered) || 0));
  for (const item of days) {
    const count = Number(activity[item.key]?.answered) || 0;
    const column = makeElement('div', 'activity-day');
    const value = makeElement('span', 'activity-value', String(count));
    const bar = makeElement('div', 'activity-track');
    const fill = makeElement('span', 'activity-fill');
    fill.style.height = Math.max(count ? 8 : 0, count / max * 100) + '%';
    bar.append(fill);
    const label = makeElement('span', 'activity-label', new Intl.DateTimeFormat('ru-RU', { weekday: 'short' }).format(item.date).replace('.', ''));
    column.append(value, bar, label);
    bars.append(column);
  }
  chart.append(bars);
  page.append(chart);
  addSectionHeading(page, 'СОСТОЯНИЕ БАЗЫ', 'Что учить дальше');
  const next = makeElement('div', 'learning-queue');
  [['Новые вопросы', newCount], ['На повторение', due], ['В процессе усвоения', Math.max(0, seen - learned)], ['Завершённые занятия', Number(progress.rounds) || 0]].forEach(([label, value]) => {
    const row = makeElement('div', 'learning-queue-row');
    row.append(makeElement('span', '', label), makeElement('strong', '', String(value)));
    next.append(row);
  });
  page.append(next);
}
function exportProgress() {
  const payload = { format: 'manas-quiz-progress', version: 1, exportedAt: new Date().toISOString(), progress: readProgress() };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'manas-quiz-progress.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function renderProfile(page, progress) {
  addViewHeading(page, 'Профиль', 'Настройки обучения и перенос локального прогресса.');
  const card = makeElement('section', 'app-profile-card');
  card.append(makeElement('p', 'section-eyebrow', 'УЧАСТНИК'), makeElement('h2', '', 'Асман'),
    makeElement('p', '', 'Прогресс хранится в этом браузере. Резервная копия поможет перенести его на другое устройство.'));
  page.append(card);
  addSectionHeading(page, 'РИТМ', 'Дневная цель', 'Сколько вопросов включать в адаптивное занятие.');
  const goals = makeElement('div', 'goal-options');
  for (const value of [5, 10, 15]) {
    const button = makeElement('button', 'goal-option' + (Number(progress.dailyGoal) === value ? ' is-selected' : ''), value + ' вопросов');
    button.type = 'button';
    button.setAttribute('aria-pressed', String(Number(progress.dailyGoal) === value));
    button.addEventListener('click', () => {
      const latest = readProgress();
      latest.dailyGoal = value;
      writeProgress(latest);
      showAppTab('Profile');
    });
    goals.append(button);
  }
  page.append(goals);
  addSectionHeading(page, 'ДАННЫЕ', 'Резервная копия');
  const backup = makeElement('section', 'backup-panel');
  backup.append(makeElement('p', '', 'Файл содержит ответы, интервалы повторения, закладки и результаты. Он не отправляется на сервер.'));
  const actions = makeElement('div', 'backup-actions');
  const exportButton = makeElement('button', 'app-primary-action', 'Скачать копию');
  exportButton.type = 'button';
  exportButton.addEventListener('click', exportProgress);
  const importLabel = makeElement('label', 'app-secondary-action', 'Восстановить из файла');
  const importInput = document.createElement('input');
  importInput.type = 'file';
  importInput.accept = 'application/json,.json';
  importInput.className = 'backup-file-input';
  importInput.addEventListener('change', async () => {
    const file = importInput.files?.[0];
    if (!file) return;
    try {
      const payload = JSON.parse(await file.text());
      const candidate = payload.format === 'manas-quiz-progress' ? payload.progress : null;
      if (!candidate || typeof candidate !== 'object' || !candidate.dailyActivity || !candidate.rounds && !candidate.questionProgress) {
        throw new Error('Invalid backup');
      }
      writeProgress(candidate);
      showToast('Прогресс восстановлен.');
      showAppTab('Profile');
    } catch {
      showToast('Не удалось прочитать эту резервную копию.');
    }
    importInput.value = '';
  });
  importLabel.append(importInput);
  actions.append(exportButton, importLabel);
  backup.append(actions);
  page.append(backup);
  const reset = makeElement('button', 'reset-progress-button', 'Сбросить данные обучения');
  reset.type = 'button';
  reset.addEventListener('click', () => {
    if (!window.confirm('Удалить прогресс, историю и закладки в этом браузере?')) return;
    try { localStorage.removeItem('manas-quiz-progress'); } catch { /* Ignore unavailable storage. */ }
    memoryProgress = {};
    showToast('Локальный прогресс сброшен.');
    showAppTab('Profile');
  });
  page.append(reset);
}
function showAppTab(tab) {
  if (!currentRenderer) return;
  const scroll = currentRenderer.nodeElements.get('VBoxContainer/ScrollContainer');
  if (!scroll) return;
  currentTab = tab;
  let home = scroll.querySelector(':scope > .home-dashboard');
  let page = scroll.querySelector(':scope > .app-tab-view');
  if (tab === 'Home') {
    if (page) page.remove();
    if (!home) renderHomeDashboard();
    else { home.hidden = false; refreshHomeDashboard(home); }
    scroll.scrollTop = 0;
    return;
  }
  if (home) home.hidden = true;
  if (!page) {
    page = makeElement('main', 'app-tab-view');
    page.tabIndex = -1;
    scroll.append(page);
  }
  page.replaceChildren();
  const progress = readProgress();
  if (!questionBankReady) {
    addViewHeading(page, 'Загрузка библиотеки', 'Подготавливаем вопросы и сохранённый прогресс.');
    page.append(makeElement('p', 'app-empty-state', questionBankError ? 'Не удалось загрузить базу. Перезагрузи страницу, чтобы повторить попытку.' : 'Загрузка вопросов…'));
  } else if (tab === 'Glossary') renderGlossary(page);
  else if (tab === 'Rating') renderAchievements(page, progress);
  else if (tab === 'Statistic') renderStatistics(page, progress);
  else if (tab === 'Profile') renderProfile(page, progress);
  scroll.scrollTop = 0;
  page.focus({ preventScroll: true });
}
window.addEventListener('manas-tab-change',(event)=>showAppTab(event.detail));

async function loadScene(file, supplementalFile = null, transition = null) {
  const [model, supplemental] = await Promise.all([
    fetch(versionedUrl(file)).then(response=>{if(!response.ok)throw new Error(`${file}: ${response.status}`);return response.json()}),
    supplementalFile ? fetch(versionedUrl(supplementalFile)).then(response=>response.ok?response.json():null) : Promise.resolve(null),
  ]);
  const host=file.includes('splash-screen')?document.querySelector('#splash-host'):document.querySelector('#scene-host');
  const renderer=new GodotSceneRenderer(host,model,supplemental||{});renderer.build();currentRenderer=renderer;
  if(file.includes('main-menu'))renderHomeDashboard();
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
