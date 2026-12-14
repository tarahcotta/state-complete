/* @ds-bundle: {"format":4,"namespace":"StateKit","components":[{"name":"Button"},{"name":"TextField"},{"name":"Checkbox"},{"name":"Toggle"},{"name":"Badge"},{"name":"Alert"},{"name":"Tabs"},{"name":"Card"},{"name":"Icon"},{"name":"Select"},{"name":"Combobox"},{"name":"Modal"},{"name":"Table"},{"name":"ButtonGroup"}]} */
(function () {
  var React = window.React;
  var h = React.createElement;
  var useId = React.useId || function () { var r = React.useRef(null); if (!r.current) r.current = 'sk-' + Math.random().toString(36).slice(2, 9); return r.current; };

  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }

  function Spinner() {
    return h('svg', { className: 'sk-spinner', viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': 'true' },
      h('circle', { cx: 8, cy: 8, r: 6, fill: 'none', stroke: 'currentColor', strokeOpacity: 0.3, strokeWidth: 2 }),
      h('path', { d: 'M14 8a6 6 0 0 0-6-6', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' }));
  }

  function CloseIcon() {
    return h('svg', { viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': 'true' },
      h('path', { d: 'M4 4l8 8M12 4l-8 8', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' }));
  }

  /* Button — stays focusable when disabled (aria-disabled), so assistive tech can still find it and read its reason. */
  function Button(props) {
    var variant = props.variant || 'primary';
    var blocked = props.disabled || props.loading;
    function onClick(e) { if (blocked) { e.preventDefault(); return; } if (props.onClick) props.onClick(e); }
    return h('button', {
      type: props.type || 'button',
      className: cx('sk-btn', 'sk-btn--' + variant, props.state && 'is-' + props.state, props.className),
      'aria-disabled': props.disabled ? 'true' : undefined,
      'aria-busy': props.loading ? 'true' : undefined,
      'aria-describedby': props.disabledReasonId,
      'aria-label': props['aria-label'],
      onClick: onClick
    },
      props.loading ? h(Spinner) : props.leading,
      h('span', null, props.children),
      !props.loading && props.trailing);
  }

  /* TextField — persistent label, helper text that becomes the error message, aria-invalid + aria-describedby wired. */
  function TextField(props) {
    var id = useId();
    var helpId = id + '-help';
    var invalid = !!props.error;
    var msg = props.error || props.helper;
    return h('div', { className: cx('sk-field', invalid && 'is-error', props.disabled && 'is-disabled', props.state && 'is-' + props.state) },
      h('label', { className: 'sk-field__label', htmlFor: id }, props.label, props.optional ? h('span', { className: 'sk-field__opt' }, ' (optional)') : null),
      h('div', { className: 'sk-field__control' },
        props.leading ? h('span', { className: 'sk-field__icon', 'aria-hidden': 'true' }, props.leading) : null,
        h('input', {
          id: id, type: props.type || 'text', className: 'sk-field__input',
          value: props.value, defaultValue: props.defaultValue, placeholder: props.placeholder,
          disabled: props.disabled, readOnly: props.readOnly, required: props.required,
          autoComplete: props.autoComplete,
          'aria-invalid': invalid ? 'true' : undefined,
          'aria-describedby': msg ? helpId : undefined,
          onChange: props.onChange
        }),
        props.trailing ? h('span', { className: 'sk-field__icon' }, props.trailing) : null),
      msg ? h('p', { id: helpId, className: 'sk-field__help' }, invalid ? h('span', { className: 'sk-field__err-mark', 'aria-hidden': 'true' }, '!') : null, msg) : null);
  }

  /* Checkbox — native input (keyboard + form submit for free), custom box, indeterminate support. */
  function Checkbox(props) {
    var ref = React.useRef(null);
    var mixed = props.checked === 'mixed';
    React.useEffect(function () { if (ref.current) ref.current.indeterminate = mixed; }, [mixed]);
    return h('label', { className: cx('sk-check', props.disabled && 'is-disabled', props.state && 'is-' + props.state) },
      h('input', {
        ref: ref, type: 'checkbox', className: 'sk-check__input',
        checked: props.checked === undefined ? undefined : props.checked === true,
        defaultChecked: props.defaultChecked, disabled: props.disabled,
        onChange: props.onChange
      }),
      h('span', { className: cx('sk-check__box', mixed && 'is-mixed'), 'aria-hidden': 'true' },
        h('svg', { viewBox: '0 0 16 16', width: 16, height: 16 },
          mixed ? h('path', { d: 'M4 8h8', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' })
                : h('path', { d: 'M3.5 8.5l3 3 6-7', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }))),
      h('span', { className: 'sk-check__text' },
        h('span', { className: 'sk-check__label' }, props.label),
        props.description ? h('span', { className: 'sk-check__desc' }, props.description) : null));
  }

  /* Toggle — role="switch" with aria-checked; takes effect immediately, so never put it inside a form that needs Save. */
  function Toggle(props) {
    var controlled = props.checked !== undefined;
    var st = React.useState(!!props.defaultChecked);
    var on = controlled ? props.checked : st[0];
    function flip() { if (props.disabled || props.loading) return; if (!controlled) st[1](!on); if (props.onChange) props.onChange(!on); }
    var id = useId();
    return h('div', { className: cx('sk-toggle', props.disabled && 'is-disabled', props.state && 'is-' + props.state) },
      h('span', { className: 'sk-toggle__text' },
        h('span', { id: id + '-l', className: 'sk-toggle__label' }, props.label),
        props.description ? h('span', { id: id + '-d', className: 'sk-toggle__desc' }, props.description) : null),
      h('button', {
        type: 'button', role: 'switch', className: cx('sk-toggle__track', on && 'is-on'),
        'aria-checked': on ? 'true' : 'false',
        'aria-labelledby': id + '-l',
        'aria-describedby': props.description ? id + '-d' : undefined,
        'aria-disabled': props.disabled ? 'true' : undefined,
        'aria-busy': props.loading ? 'true' : undefined,
        onClick: flip
      }, h('span', { className: 'sk-toggle__knob' }, props.loading ? h(Spinner) : null)));
  }

  /* Badge — status in words; tone adds color, never replaces the words. */
  function Badge(props) {
    return h('span', { className: cx('sk-badge', 'sk-badge--' + (props.tone || 'neutral')) },
      props.dot ? h('span', { className: 'sk-badge__dot', 'aria-hidden': 'true' }) : null,
      props.children);
  }

  var ALERT_ICON = {
    info: 'M8 7v4M8 5h.01',
    success: 'M5 8.5l2 2 4-4.5',
    warning: 'M8 5v3.5M8 11h.01',
    danger: 'M8 5v3.5M8 11h.01'
  };

  /* Alert — danger interrupts (role="alert"); other tones are polite (role="status"). Dismiss target is 24×24. */
  function Alert(props) {
    var tone = props.tone || 'info';
    return h('div', { className: cx('sk-alert', 'sk-alert--' + tone), role: tone === 'danger' ? 'alert' : 'status' },
      h('svg', { className: 'sk-alert__icon', viewBox: '0 0 16 16', width: 16, height: 16, 'aria-hidden': 'true' },
        h('circle', { cx: 8, cy: 8, r: 6.5, fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 }),
        h('path', { d: ALERT_ICON[tone], fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' })),
      h('div', { className: 'sk-alert__body' },
        props.title ? h('p', { className: 'sk-alert__title' }, props.title) : null,
        props.children ? h('div', { className: 'sk-alert__text' }, props.children) : null,
        props.actions ? h('div', { className: 'sk-alert__actions' }, props.actions) : null),
      props.onDismiss ? h('button', { type: 'button', className: 'sk-alert__close', 'aria-label': props.dismissLabel || 'Dismiss', onClick: props.onDismiss }, h(CloseIcon)) : null);
  }

  /* Tabs — WAI-ARIA tabs pattern: roving tabindex, arrow keys move, Home/End jump, selection follows focus. */
  function Tabs(props) {
    var controlled = props.selected !== undefined;
    var st = React.useState(props.defaultSelected || 0);
    var sel = controlled ? props.selected : st[0];
    var refs = React.useRef([]);
    var id = useId();
    var items = props.items || [];
    function choose(i) { if (!controlled) st[1](i); if (props.onChange) props.onChange(i); }
    function onKey(e, i) {
      var n = items.length, next = null;
      if (e.key === 'ArrowRight') next = (i + 1) % n;
      else if (e.key === 'ArrowLeft') next = (i - 1 + n) % n;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = n - 1;
      if (next === null) return;
      e.preventDefault(); choose(next);
      if (refs.current[next]) { refs.current[next].focus(); refs.current[next].scrollIntoView({ block: 'nearest', inline: 'nearest' }); }
    }
    return h('div', { className: 'sk-tabs' },
      h('div', { role: 'tablist', 'aria-label': props.label, className: 'sk-tabs__list' },
        items.map(function (it, i) {
          var on = i === sel;
          return h('button', {
            key: i, type: 'button', role: 'tab', id: id + '-t' + i,
            ref: function (el) { refs.current[i] = el; },
            className: cx('sk-tab', on && 'is-selected'),
            'aria-selected': on ? 'true' : 'false',
            'aria-controls': id + '-p' + i,
            tabIndex: on ? 0 : -1,
            onClick: function () { choose(i); },
            onKeyDown: function (e) { onKey(e, i); }
          }, it.label, it.count !== undefined ? h('span', { className: 'sk-tab__count' }, it.count) : null);
        })),
      items[sel] && items[sel].content !== undefined
        ? h('div', { role: 'tabpanel', id: id + '-p' + sel, 'aria-labelledby': id + '-t' + sel, tabIndex: 0, className: 'sk-tabs__panel' }, items[sel].content)
        : null);
  }

  /* Card — a surface with an optional heading and footer. The heading level is the consumer's call (headingLevel). */
  function Card(props) {
    var Hn = 'h' + (props.headingLevel || 2);
    return h('section', { className: 'sk-card', 'aria-label': props.title ? undefined : props.label },
      props.title ? h('header', { className: 'sk-card__header' }, h(Hn, { className: 'sk-card__title' }, props.title), props.actions || null) : null,
      h('div', { className: 'sk-card__body' }, props.children),
      props.footer ? h('footer', { className: 'sk-card__footer' }, props.footer) : null);
  }

  /* Icon — 57 outline glyphs on a 16px grid. Decorative by default (aria-hidden); pass label for a meaningful standalone icon. */
  var ICONS = {"chevron-down":"<path d=\"M4 6l4 4 4-4\"/>","chevron-up":"<path d=\"M4 10l4-4 4 4\"/>","chevron-left":"<path d=\"M10 4L6 8l4 4\"/>","chevron-right":"<path d=\"M6 4l4 4-4 4\"/>","chevrons-up-down":"<path d=\"M5 6l3-3 3 3\"/><path d=\"M5 10l3 3 3-3\"/>","arrow-left":"<path d=\"M13 8H3\"/><path d=\"M7 4L3 8l4 4\"/>","arrow-right":"<path d=\"M3 8h10\"/><path d=\"M9 4l4 4-4 4\"/>","arrow-up":"<path d=\"M8 13V3\"/><path d=\"M4 7l4-4 4 4\"/>","arrow-down":"<path d=\"M8 3v10\"/><path d=\"M4 9l4 4 4-4\"/>","trend-up":"<path d=\"M2 11.5l4-4 3 3 5-5\"/><path d=\"M10.5 5.5H14V9\"/>","trend-down":"<path d=\"M2 4.5l4 4 3-3 5 5\"/><path d=\"M10.5 10.5H14V7\"/>","plus":"<path d=\"M8 3v10\"/><path d=\"M3 8h10\"/>","minus":"<path d=\"M3 8h10\"/>","close":"<path d=\"M4 4l8 8\"/><path d=\"M12 4l-8 8\"/>","check":"<path d=\"M3 8.5l3 3 7-7\"/>","menu":"<path d=\"M2.5 4h11\"/><path d=\"M2.5 8h11\"/><path d=\"M2.5 12h11\"/>","more-horizontal":"<circle cx=\"3.5\" cy=\"8\" r=\"0.5\"/><circle cx=\"8\" cy=\"8\" r=\"0.5\"/><circle cx=\"12.5\" cy=\"8\" r=\"0.5\"/>","more-vertical":"<circle cx=\"8\" cy=\"3.5\" r=\"0.5\"/><circle cx=\"8\" cy=\"8\" r=\"0.5\"/><circle cx=\"8\" cy=\"12.5\" r=\"0.5\"/>","search":"<circle cx=\"7\" cy=\"7\" r=\"4.5\"/><path d=\"M10.5 10.5L14 14\"/>","filter":"<path d=\"M2.5 3.5h11l-4.25 5v4l-2.5 1.5v-5.5z\"/>","sort":"<path d=\"M5 13V3\"/><path d=\"M2.5 5.5L5 3l2.5 2.5\"/><path d=\"M11 3v10\"/><path d=\"M8.5 10.5L11 13l2.5-2.5\"/>","refresh":"<path d=\"M13.5 8a5.5 5.5 0 1 1-1.6-3.9\"/><path d=\"M12.5 1.75v2.75H9.75\"/>","external-link":"<path d=\"M9 2.5h4.5V7\"/><path d=\"M13.5 2.5l-6 6\"/><path d=\"M12 10v3.5H2.5V4H6\"/>","download":"<path d=\"M8 2.5v8\"/><path d=\"M4.5 7l3.5 3.5L11.5 7\"/><path d=\"M3 13.5h10\"/>","upload":"<path d=\"M8 10.5v-8\"/><path d=\"M4.5 6L8 2.5 11.5 6\"/><path d=\"M3 13.5h10\"/>","copy":"<rect x=\"5.5\" y=\"5.5\" width=\"8\" height=\"8\" rx=\"1.5\"/><path d=\"M10.5 5.5V3.5a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2\"/>","edit":"<path d=\"M11 2.5l2.5 2.5L6 12.5l-3.5 1 1-3.5z\"/><path d=\"M9.5 4l2.5 2.5\"/>","trash":"<path d=\"M2.5 4.5h11\"/><path d=\"M6 4.5V2.75h4V4.5\"/><path d=\"M4 4.5l.75 9h6.5l.75-9\"/><path d=\"M6.75 7v4\"/><path d=\"M9.25 7v4\"/>","settings":"<path d=\"M2.5 4.5h4\"/><path d=\"M9.5 4.5h4\"/><circle cx=\"8\" cy=\"4.5\" r=\"1.5\"/><path d=\"M2.5 11.5h6.5\"/><path d=\"M12 11.5h1.5\"/><circle cx=\"10.5\" cy=\"11.5\" r=\"1.5\"/>","bell":"<path d=\"M4 11V7a4 4 0 0 1 8 0v4l1.25 1.5H2.75z\"/><path d=\"M6.5 14h3\"/>","user":"<circle cx=\"8\" cy=\"5.5\" r=\"2.5\"/><path d=\"M3 13.5c.8-2.3 2.7-3.5 5-3.5s4.2 1.2 5 3.5\"/>","users":"<circle cx=\"6\" cy=\"5.5\" r=\"2.25\"/><path d=\"M1.75 13c.7-2 2.2-3 4.25-3s3.55 1 4.25 3\"/><path d=\"M10.5 3.5a2.25 2.25 0 0 1 0 4.25\"/><path d=\"M12 10.25c1.1.4 1.8 1.35 2.25 2.75\"/>","home":"<path d=\"M2 7.5L8 2.75l6 4.75\"/><path d=\"M3.75 6.5v7h8.5v-7\"/><path d=\"M6.75 13.5v-3.5h2.5v3.5\"/>","folder":"<path d=\"M2 4.5a1 1 0 0 1 1-1h3.25l1.5 1.5H13a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z\"/>","file":"<path d=\"M4 1.75h5l3.5 3.5v9H4z\"/><path d=\"M9 1.75v3.5h3.5\"/>","chart-bar":"<path d=\"M3 13.5V8.5\"/><path d=\"M8 13.5V3\"/><path d=\"M13 13.5V6\"/>","calendar":"<rect x=\"2.5\" y=\"3.5\" width=\"11\" height=\"10\" rx=\"1.5\"/><path d=\"M2.5 6.75h11\"/><path d=\"M5.5 2v3\"/><path d=\"M10.5 2v3\"/>","clock":"<circle cx=\"8\" cy=\"8\" r=\"6\"/><path d=\"M8 4.5V8l2.5 1.5\"/>","mail":"<rect x=\"2\" y=\"3.5\" width=\"12\" height=\"9\" rx=\"1.5\"/><path d=\"M2.5 4.5L8 9l5.5-4.5\"/>","lock":"<rect x=\"3\" y=\"7\" width=\"10\" height=\"7\" rx=\"1.5\"/><path d=\"M5.5 7V5a2.5 2.5 0 0 1 5 0v2\"/>","eye":"<path d=\"M1.5 8s2.5-4.5 6.5-4.5S14.5 8 14.5 8s-2.5 4.5-6.5 4.5S1.5 8 1.5 8z\"/><circle cx=\"8\" cy=\"8\" r=\"2\"/>","eye-off":"<path d=\"M1.5 8s2.5-4.5 6.5-4.5S14.5 8 14.5 8s-2.5 4.5-6.5 4.5S1.5 8 1.5 8z\"/><circle cx=\"8\" cy=\"8\" r=\"2\"/><path d=\"M2.5 2.5l11 11\"/>","link":"<path d=\"M7 9a2.5 2.5 0 0 0 3.5 0l2-2A2.5 2.5 0 0 0 9 3.5l-.75.75\"/><path d=\"M9 7a2.5 2.5 0 0 0-3.5 0l-2 2A2.5 2.5 0 0 0 7 12.5l.75-.75\"/>","info":"<circle cx=\"8\" cy=\"8\" r=\"6\"/><path d=\"M8 7.25V11\"/><circle cx=\"8\" cy=\"5\" r=\"0.25\"/>","check-circle":"<circle cx=\"8\" cy=\"8\" r=\"6\"/><path d=\"M5.5 8.25l1.75 1.75L10.5 6.5\"/>","alert-triangle":"<path d=\"M8 2.25L14.25 13H1.75z\"/><path d=\"M8 6.25v3\"/><circle cx=\"8\" cy=\"11.25\" r=\"0.25\"/>","alert-circle":"<circle cx=\"8\" cy=\"8\" r=\"6\"/><path d=\"M8 4.75V8.5\"/><circle cx=\"8\" cy=\"11\" r=\"0.25\"/>","help-circle":"<circle cx=\"8\" cy=\"8\" r=\"6\"/><path d=\"M6.25 6.25a1.75 1.75 0 1 1 2.5 1.6c-.5.25-.75.65-.75 1.15v.25\"/><circle cx=\"8\" cy=\"11.25\" r=\"0.25\"/>","star":"<path d=\"M8 2l1.8 3.9 4.2.5-3.1 2.9.8 4.2L8 11.4l-3.7 2.1.8-4.2L2 6.4l4.2-.5z\"/>","panel-left":"<rect x=\"2\" y=\"2.5\" width=\"12\" height=\"11\" rx=\"1.5\"/><path d=\"M6 2.5v11\"/>","log-out":"<path d=\"M6 13.5H3.5a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1H6\"/><path d=\"M10.5 11l3-3-3-3\"/><path d=\"M13.5 8H6\"/>","sun":"<circle cx=\"8\" cy=\"8\" r=\"2.75\"/><path d=\"M8 1.5V3\"/><path d=\"M8 13v1.5\"/><path d=\"M1.5 8H3\"/><path d=\"M13 8h1.5\"/><path d=\"M3.4 3.4l1.05 1.05\"/><path d=\"M11.55 11.55l1.05 1.05\"/><path d=\"M3.4 12.6l1.05-1.05\"/><path d=\"M11.55 4.45l1.05-1.05\"/>","moon":"<path d=\"M13.5 9.5A5.75 5.75 0 1 1 6.5 2.5a4.5 4.5 0 0 0 7 7z\"/>","grid":"<rect x=\"2.5\" y=\"2.5\" width=\"4.5\" height=\"4.5\" rx=\"1\"/><rect x=\"9\" y=\"2.5\" width=\"4.5\" height=\"4.5\" rx=\"1\"/><rect x=\"2.5\" y=\"9\" width=\"4.5\" height=\"4.5\" rx=\"1\"/><rect x=\"9\" y=\"9\" width=\"4.5\" height=\"4.5\" rx=\"1\"/>","list":"<path d=\"M6 4h7.5\"/><path d=\"M6 8h7.5\"/><path d=\"M6 12h7.5\"/><circle cx=\"2.75\" cy=\"4\" r=\"0.25\"/><circle cx=\"2.75\" cy=\"8\" r=\"0.25\"/><circle cx=\"2.75\" cy=\"12\" r=\"0.25\"/>","image":"<rect x=\"2\" y=\"3\" width=\"12\" height=\"10\" rx=\"1.5\"/><circle cx=\"5.75\" cy=\"6.25\" r=\"1.25\"/><path d=\"M14 10.5L10.5 7 4 13\"/>","send":"<path d=\"M14 2L7 9\"/><path d=\"M14 2L9.5 14 7 9 2 6.5z\"/>"};
  function Icon(props) {
    var size = props.size === 24 ? 24 : 16;
    var body = ICONS[props.name];
    if (!body) return null;
    var a11y = props.label ? { role: 'img', 'aria-label': props.label } : { 'aria-hidden': 'true', focusable: 'false' };
    return h('svg', Object.assign({
      className: cx('sk-icon', props.className), width: size, height: size, viewBox: '0 0 16 16', fill: 'none',
      stroke: 'currentColor', strokeWidth: size === 24 ? 1.333 : 1.5, strokeLinecap: 'round', strokeLinejoin: 'round',
      dangerouslySetInnerHTML: { __html: body }
    }, a11y));
  }
  Icon.names = Object.keys(ICONS);

  function textOf(node) { return typeof node === 'string' || typeof node === 'number' ? String(node) : ''; }
  function fieldLabel(id, p) { return h('label', { className: 'sk-field__label', htmlFor: id }, p.label, p.optional ? h('span', { className: 'sk-field__opt' }, ' (optional)') : null); }
  function fieldHelp(helpId, invalid, msg) { return msg ? h('p', { id: helpId, className: 'sk-field__help' }, invalid ? h('span', { className: 'sk-field__err-mark', 'aria-hidden': 'true' }, '!') : null, msg) : null; }

  /* Select — a native <select>: the platform picker on mobile, type-ahead and keyboard for free. Use Combobox when people need to search. */
  function Select(props) {
    var id = useId(); var helpId = id + '-help';
    var invalid = !!props.error; var msg = props.error || props.helper;
    var controlled = props.value !== undefined;
    return h('div', { className: cx('sk-field', 'sk-select', invalid && 'is-error', props.disabled && 'is-disabled') },
      fieldLabel(id, props),
      h('div', { className: 'sk-field__control' },
        h('select', {
          id: id, name: props.name, className: 'sk-field__input sk-select__input',
          value: controlled ? props.value : undefined,
          defaultValue: controlled ? undefined : (props.defaultValue !== undefined ? props.defaultValue : (props.placeholder ? '' : undefined)),
          disabled: props.disabled, required: props.required,
          'aria-invalid': invalid ? 'true' : undefined, 'aria-describedby': msg ? helpId : undefined,
          onChange: function (e) { if (props.onChange) props.onChange(e.target.value, e); }
        },
          props.placeholder ? h('option', { value: '', disabled: true }, props.placeholder) : null,
          (props.options || []).map(function (o) { return h('option', { key: o.value, value: o.value, disabled: o.disabled }, o.label); })),
        h(Icon, { name: 'chevron-down', className: 'sk-select__chevron' })),
      fieldHelp(helpId, invalid, msg));
  }

  /* Combobox — WAI-ARIA 1.2 combobox: type to filter, arrows move, Enter chooses, Esc closes then clears. The result count is announced politely. */
  function Combobox(props) {
    var id = useId(); var listId = id + '-list'; var helpId = id + '-help';
    var opts = props.options || [];
    var controlled = props.value !== undefined;
    var vs = React.useState(props.defaultValue === undefined ? null : props.defaultValue);
    var value = controlled ? props.value : vs[0];
    var selected = null; for (var i = 0; i < opts.length; i++) if (opts[i].value === value) selected = opts[i];
    var qs = React.useState(selected ? textOf(selected.label) : ''); var query = qs[0];
    var os = React.useState(false); var open = os[0] && !props.disabled;
    var as = React.useState(-1); var active = as[0];
    var inputRef = React.useRef(null);
    React.useEffect(function () { if (!os[0]) qs[1](selected ? textOf(selected.label) : ''); }, [value]);
    React.useEffect(function () { if (open && active >= 0) { var el = document.getElementById(id + '-o' + active); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' }); } }, [active, open]);
    var typed = selected ? query !== textOf(selected.label) : query !== '';
    var q = query.trim().toLowerCase();
    var filtered = !typed || !q ? opts : opts.filter(function (o) { return textOf(o.label).toLowerCase().indexOf(q) !== -1; });
    var invalid = !!props.error; var msg = props.error || props.helper;
    function commit(o) { if (!controlled) vs[1](o ? o.value : null); if (props.onChange) props.onChange(o ? o.value : null, o); qs[1](o ? textOf(o.label) : ''); os[1](false); as[1](-1); }
    function onKey(e) {
      var n = filtered.length;
      if (e.key === 'ArrowDown') { e.preventDefault(); if (!open) { os[1](true); as[1](n ? 0 : -1); } else as[1](n ? (active + 1) % n : -1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (!open) { os[1](true); as[1](n - 1); } else as[1](n ? (active - 1 + n) % n : -1); }
      else if (e.key === 'Enter') { if (open && active >= 0 && filtered[active]) { e.preventDefault(); commit(filtered[active]); } }
      else if (e.key === 'Escape') { if (open) { e.preventDefault(); os[1](false); as[1](-1); } else if (query) { e.preventDefault(); commit(null); } }
      else if (e.key === 'Tab') { os[1](false); as[1](-1); }
    }
    function onBlur() { os[1](false); as[1](-1); qs[1](selected ? textOf(selected.label) : ''); }
    var count = filtered.length;
    var status = open ? (count ? count + (count === 1 ? ' result' : ' results') : (props.emptyText || 'No matches')) : '';
    return h('div', { className: cx('sk-field', 'sk-combo', invalid && 'is-error', props.disabled && 'is-disabled', open && 'is-open') },
      fieldLabel(id, props),
      h('div', { className: 'sk-field__control' },
        h('span', { className: 'sk-field__icon', 'aria-hidden': 'true' }, h(Icon, { name: 'search' })),
        h('input', {
          ref: inputRef, id: id, type: 'text', role: 'combobox', className: 'sk-field__input',
          value: query, placeholder: props.placeholder, disabled: props.disabled, autoComplete: 'off',
          'aria-autocomplete': 'list', 'aria-expanded': open ? 'true' : 'false', 'aria-controls': listId,
          'aria-activedescendant': open && active >= 0 ? id + '-o' + active : undefined,
          'aria-invalid': invalid ? 'true' : undefined, 'aria-describedby': msg ? helpId : undefined,
          onChange: function (e) { qs[1](e.target.value); os[1](true); as[1](-1); },
          onKeyDown: onKey, onBlur: onBlur,
          onClick: function () { if (!props.disabled) os[1](true); }
        }),
        h('button', {
          type: 'button', tabIndex: -1, className: 'sk-combo__toggle', disabled: props.disabled,
          'aria-label': (open ? 'Hide ' : 'Show ') + 'options',
          onMouseDown: function (e) { e.preventDefault(); if (inputRef.current) inputRef.current.focus(); os[1](!open); }
        }, h(Icon, { name: 'chevron-down' }))),
      h('ul', { id: listId, role: 'listbox', 'aria-label': textOf(props.label), className: 'sk-combo__list', hidden: !open },
        count ? filtered.map(function (o, i) {
          var on = o.value === value;
          return h('li', {
            key: o.value, id: id + '-o' + i, role: 'option', 'aria-selected': on ? 'true' : 'false',
            className: cx('sk-combo__opt', i === active && 'is-active', on && 'is-selected'),
            onMouseDown: function (e) { e.preventDefault(); commit(o); },
            onMouseEnter: function () { as[1](i); }
          }, h('span', { className: 'sk-combo__text' }, h('span', { className: 'sk-combo__label' }, o.label), o.description ? h('span', { className: 'sk-combo__desc' }, o.description) : null),
            on ? h(Icon, { name: 'check' }) : null);
        }) : h('li', { className: 'sk-combo__empty', role: 'presentation' }, props.emptyText || 'No matches')),
      h('div', { role: 'status', className: 'sk-sr' }, status),
      fieldHelp(helpId, invalid, msg));
  }

  /* Modal — native <dialog> opened with showModal(): focus stays inside, the page behind is inert, Esc closes. Focus returns to the trigger. */
  function Modal(props) {
    var ref = React.useRef(null); var id = useId(); var last = React.useRef(null);
    var dismissible = props.dismissible !== false;
    var onCloseRef = React.useRef(props.onClose); onCloseRef.current = props.onClose;
    React.useEffect(function () {
      var d = ref.current; if (!d) return;
      function onCancel(e) { e.preventDefault(); if (dismissible && onCloseRef.current) onCloseRef.current('escape'); }
      d.addEventListener('cancel', onCancel);
      return function () { d.removeEventListener('cancel', onCancel); };
    }, [dismissible]);
    React.useEffect(function () {
      var d = ref.current; if (!d) return;
      if (props.open && !d.open) {
        last.current = document.activeElement;
        if (d.showModal) d.showModal(); else d.setAttribute('open', '');
        document.documentElement.classList.add('sk-modal-open');
        var target = (props.initialFocusRef && props.initialFocusRef.current) || d.querySelector('[data-autofocus]') ||
          d.querySelector('.sk-modal__body input, .sk-modal__body select, .sk-modal__body textarea, .sk-modal__body button, .sk-modal__body [href], .sk-modal__footer button') || d.querySelector('.sk-modal__close');
        if (target && target.focus) target.focus();
      } else if (!props.open && d.open) {
        d.close(); document.documentElement.classList.remove('sk-modal-open');
        if (last.current && last.current.focus) last.current.focus();
      }
    }, [props.open]);
    React.useEffect(function () { return function () { document.documentElement.classList.remove('sk-modal-open'); }; }, []);
    function onMouseDown(e) { if (e.target === ref.current && dismissible && props.closeOnBackdrop !== false && props.onClose) props.onClose('backdrop'); }
    /* A native modal dialog lets Tab leave for the browser's own toolbar; wrap it so focus stays in the dialog (WCAG 2.4.3, kit rule). */
    function onKeyDown(e) {
      if (e.key !== 'Tab') return;
      var f = Array.prototype.filter.call(ref.current.querySelectorAll('a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'),
        function (el) { return !el.disabled && el.tabIndex !== -1 && el.getClientRects().length; });
      if (!f.length) return;
      var firstEl = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && document.activeElement === firstEl) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
    }
    return h('dialog', {
      ref: ref, className: cx('sk-modal', 'sk-modal--' + (props.width || 'default')),
      'aria-labelledby': id + '-t', 'aria-describedby': props.description ? id + '-d' : undefined, onMouseDown: onMouseDown, onKeyDown: onKeyDown
    },
      h('div', { className: 'sk-modal__panel' },
        h('header', { className: 'sk-modal__header' },
          h('h2', { id: id + '-t', className: 'sk-modal__title' }, props.title),
          dismissible ? h('button', { type: 'button', className: 'sk-modal__close', 'aria-label': props.closeLabel || 'Close', onClick: function () { if (props.onClose) props.onClose('close'); } }, h(CloseIcon)) : null),
        props.description ? h('p', { id: id + '-d', className: 'sk-modal__desc' }, props.description) : null,
        props.children ? h('div', { className: 'sk-modal__body' }, props.children) : null,
        props.footer ? h('footer', { className: 'sk-modal__footer' }, props.footer) : null));
  }

  function useWidth(ref) {
    var s = React.useState(0);
    React.useEffect(function () {
      var el = ref.current; if (!el) return;
      s[1](el.getBoundingClientRect().width);
      if (typeof ResizeObserver === 'undefined') return;
      var ro = new ResizeObserver(function (en) { s[1](en[0].contentRect.width); });
      ro.observe(el); return function () { ro.disconnect(); };
    }, []);
    return s[0];
  }

  /* Table — sortable headers (aria-sort), row selection, loading and empty states. Below 640px of its own width it switches to
     narrowLayout: 'scroll' (columns kept, scrolls in a labeled region, first column sticky) or 'stacked' (a list of cards). */
  /* Scroll layout: when focus lands on a cell under the sticky columns or against the edge, scroll so the
     whole focus ring shows. The browser's own focus scrolling ignores sticky columns. */
  var RING = 8;
  function keepFocusVisible(e) {
    var region = e.currentTarget, el = e.target;
    if (el === region || el.closest('.sk-table__check, .is-first')) return;
    var r = region.getBoundingClientRect(), b = el.getBoundingClientRect();
    var sticky = r.left;
    var row = el.closest('tr');
    if (row) Array.prototype.forEach.call(row.querySelectorAll('.sk-table__check, .is-first'), function (c) { sticky = Math.max(sticky, c.getBoundingClientRect().right); });
    var right = r.left + region.clientWidth;
    if (b.left - RING < sticky) region.scrollLeft -= sticky - (b.left - RING);
    else if (b.right + RING > right) region.scrollLeft += (b.right + RING) - right;
  }

  function Table(props) {
    var cols = props.columns || []; var rows = props.rows || []; var keyOf = function (r) { return r[props.rowKey || 'id']; };
    var wrap = React.useRef(null); var width = useWidth(wrap);
    var layout = width > 0 && width < (props.breakpoint || 640) ? (props.narrowLayout || 'scroll') : 'wide';
    var id = useId(); var ann = React.useState('');
    var selectable = !!props.onSelectionChange; var sel = props.selected || [];
    var first = cols[0] || { key: '' };
    var rowName = function (r) { return props.rowLabel ? props.rowLabel(r) : textOf(r[first.key]) || 'row'; };
    var cell = function (c, r) { return c.render ? c.render(r) : r[c.key]; };
    var keys = rows.map(keyOf);
    var allOn = rows.length > 0 && keys.every(function (k) { return sel.indexOf(k) >= 0; });
    var someOn = !allOn && keys.some(function (k) { return sel.indexOf(k) >= 0; });
    function toggleRow(k) { props.onSelectionChange(sel.indexOf(k) >= 0 ? sel.filter(function (x) { return x !== k; }) : sel.concat([k])); }
    function toggleAll() { props.onSelectionChange(allOn ? sel.filter(function (k) { return keys.indexOf(k) < 0; }) : sel.concat(keys.filter(function (k) { return sel.indexOf(k) < 0; }))); }
    function setSort(key, dir) { props.onSortChange({ key: key, direction: dir }); var c = cols.filter(function (x) { return x.key === key; })[0]; ann[1]('Sorted by ' + textOf(c && c.header) + ', ' + dir); }
    function sortBy(c) { setSort(c.key, props.sort && props.sort.key === c.key && props.sort.direction === 'ascending' ? 'descending' : 'ascending'); }
    var check = function (label, checked, onChange) { return h(Checkbox, { label: h('span', { className: 'sk-sr' }, label), checked: checked, onChange: onChange }); };
    var skel = props.loadingRows || 3;
    var empty = props.empty || 'Nothing here yet.';
    var foot = props.footer ? h('p', { id: id + '-f', className: 'sk-table__footer' }, props.footer) : null;
    var live = h('div', { role: 'status', className: 'sk-sr' }, ann[0]);
    var body;
    if (layout === 'stacked') {
      var sortable = cols.filter(function (c) { return c.sortable; });
      body = h('div', { className: 'sk-table-stack' },
        h('p', { id: id + '-cap', className: props.captionHidden ? 'sk-sr' : 'sk-table__caption' }, props.caption),
        (selectable || (sortable.length && props.onSortChange)) ? h('div', { className: 'sk-table__toolbar' },
          selectable ? h(Checkbox, { label: 'Select all', checked: allOn ? true : someOn ? 'mixed' : false, onChange: toggleAll }) : h('span'),
          sortable.length && props.onSortChange ? h(Select, {
            label: 'Sort by', value: props.sort ? props.sort.key + ':' + props.sort.direction : '', placeholder: 'Choose',
            options: [].concat.apply([], sortable.map(function (c) { return [{ value: c.key + ':ascending', label: textOf(c.header) + ', ascending' }, { value: c.key + ':descending', label: textOf(c.header) + ', descending' }]; })),
            onChange: function (v) { var p = v.split(':'); setSort(p[0], p[1]); }
          }) : null) : null,
        h('ul', { className: 'sk-table__cards', 'aria-labelledby': id + '-cap', 'aria-busy': props.loading ? 'true' : undefined, 'aria-describedby': foot ? id + '-f' : undefined },
          props.loading ? Array.apply(null, Array(skel)).map(function (_, i) { return h('li', { key: i, className: 'sk-table__card' }, h('span', { className: 'sk-skel sk-skel--title' }), h('span', { className: 'sk-skel' }), h('span', { className: 'sk-skel' })); })
          : rows.length ? rows.map(function (r) {
            var k = keyOf(r); var on = sel.indexOf(k) >= 0;
            return h('li', { key: k, className: cx('sk-table__card', on && 'is-selected') },
              h('div', { className: 'sk-table__card-top' },
                selectable ? check('Select ' + rowName(r), on, function () { toggleRow(k); }) : null,
                h('div', { className: 'sk-table__card-title' }, cell(first, r)),
                props.rowActions ? h('div', { className: 'sk-table__actions' }, props.rowActions(r)) : null),
              h('dl', { className: 'sk-table__fields' }, cols.slice(1).map(function (c) { return h('div', { key: c.key, className: 'sk-table__field' }, h('dt', null, c.header), h('dd', null, cell(c, r))); })));
          }) : h('li', { className: 'sk-table__empty' }, empty)),
        foot);
    } else {
      var n = cols.length + (selectable ? 1 : 0) + (props.rowActions ? 1 : 0);
      var table = h('table', { className: cx('sk-table', layout === 'scroll' && 'sk-table--scroll', selectable && 'has-check'), 'aria-busy': props.loading ? 'true' : undefined, 'aria-describedby': foot ? id + '-f' : undefined },
        h('caption', { className: props.captionHidden ? 'sk-sr' : 'sk-table__caption' }, props.caption),
        h('thead', null, h('tr', null,
          selectable ? h('th', { scope: 'col', className: 'sk-table__check' }, check('Select all rows', allOn ? true : someOn ? 'mixed' : false, toggleAll)) : null,
          cols.map(function (c, i) {
            var dir = props.sort && props.sort.key === c.key ? props.sort.direction : null;
            return h('th', { key: c.key, scope: 'col', className: cx(c.align === 'end' && 'is-end', i === 0 && 'is-first'), 'aria-sort': c.sortable ? (dir || 'none') : undefined, style: c.width ? { width: c.width } : undefined },
              c.sortable && props.onSortChange
                ? h('button', { type: 'button', className: 'sk-table__sort', onClick: function () { sortBy(c); } }, c.header, h(Icon, { name: dir === 'ascending' ? 'chevron-up' : dir === 'descending' ? 'chevron-down' : 'chevrons-up-down' }))
                : c.header);
          }),
          props.rowActions ? h('th', { scope: 'col', className: 'sk-table__actions' }, h('span', { className: 'sk-sr' }, 'Actions')) : null)),
        h('tbody', null,
          props.loading ? Array.apply(null, Array(skel)).map(function (_, i) { return h('tr', { key: i }, Array.apply(null, Array(n)).map(function (_, j) { return h('td', { key: j }, h('span', { className: 'sk-skel' })); })); })
          : rows.length ? rows.map(function (r) {
            var k = keyOf(r); var on = sel.indexOf(k) >= 0;
            return h('tr', { key: k, className: on ? 'is-selected' : undefined },
              selectable ? h('td', { className: 'sk-table__check' }, check('Select ' + rowName(r), on, function () { toggleRow(k); })) : null,
              cols.map(function (c, i) { return i === 0 ? h('th', { key: c.key, scope: 'row', className: cx('is-first', c.align === 'end' && 'is-end') }, cell(c, r)) : h('td', { key: c.key, className: c.align === 'end' ? 'is-end' : undefined }, cell(c, r)); }),
              props.rowActions ? h('td', { className: 'sk-table__actions' }, props.rowActions(r)) : null);
          }) : h('tr', null, h('td', { colSpan: n, className: 'sk-table__empty' }, empty))));
      body = layout === 'scroll'
        ? h('div', null, h('div', { className: 'sk-table__scroll', role: 'region', 'aria-label': (textOf(props.caption) || 'Table') + ', scrolls sideways', tabIndex: 0, onFocus: keepFocusVisible }, table), h('p', { className: 'sk-table__hint' }, 'Scroll sideways to see all ' + cols.length + ' columns.'), foot)
        : h('div', null, h('div', { className: 'sk-table__wide' }, table), foot);
    }
    return h('div', { ref: wrap, className: cx('sk-table-wrap', 'is-' + layout) }, body, live);
  }

  /* ButtonGroup — a row of joined buttons.
     type="single" (default): one choice, built as a radio group. Arrow keys move and select, Tab leaves. Selected shows weight.
     type="multiple": independent toggles with aria-pressed, each in the Tab order. Selected shows a check plus weight.
     Neighbors share a border, so state is drawn inside each item (inset ring), never on the border a neighbor paints over. */
  function ButtonGroup(props) {
    var multi = props.type === 'multiple';
    var options = props.options || [];
    var indicator = props.indicator || (multi ? 'check' : 'weight');
    if (!multi && indicator === 'check') {
      if (window.console) console.warn('StateKit ButtonGroup: indicator="check" suggests several can be on; single-choice groups use weight.');
      indicator = 'weight';
    }
    var controlled = props.value !== undefined;
    var st = React.useState(props.defaultValue !== undefined ? props.defaultValue : (multi ? [] : null));
    var value = controlled ? props.value : st[0];
    var refs = React.useRef([]);
    var id = useId();
    function isOn(v) { return multi ? (value || []).indexOf(v) !== -1 : value === v; }
    function set(next, opt) { if (!controlled) st[1](next); if (props.onChange) props.onChange(next, opt); }
    function press(opt) {
      if (opt.disabled) return;
      if (multi) { var cur = (value || []).slice(); var i = cur.indexOf(opt.value); if (i === -1) cur.push(opt.value); else cur.splice(i, 1); set(cur, opt); }
      else if (value !== opt.value) set(opt.value, opt);
    }
    var enabled = options.map(function (o, i) { return o.disabled ? -1 : i; }).filter(function (i) { return i !== -1; });
    var selIndex = -1; options.forEach(function (o, i) { if (!multi && isOn(o.value) && !o.disabled) selIndex = i; });
    var tabStop = selIndex !== -1 ? selIndex : enabled[0];
    function onKey(e, i) {
      if (multi) return;
      var k = e.key, pos = enabled.indexOf(i), n = enabled.length, next = null;
      if (pos === -1 || !n) return;
      if (k === 'ArrowRight' || k === 'ArrowDown') next = enabled[(pos + 1) % n];
      else if (k === 'ArrowLeft' || k === 'ArrowUp') next = enabled[(pos - 1 + n) % n];
      else if (k === 'Home') next = enabled[0];
      else if (k === 'End') next = enabled[n - 1];
      else if (k === ' ' || k === 'Enter') { e.preventDefault(); press(options[i]); return; }
      if (next === null) return;
      e.preventDefault(); press(options[next]); if (refs.current[next]) refs.current[next].focus();
    }
    var labelId = id + '-l';
    return h('div', { className: cx('sk-bgroup-wrap', props.fill && 'sk-bgroup-wrap--fill', props.className) },
      props.labelHidden ? null : h('span', { id: labelId, className: 'sk-bgroup__label' }, props.label),
      h('div', {
        role: multi ? 'group' : 'radiogroup', className: cx('sk-bgroup', props.fill && 'sk-bgroup--fill'),
        'aria-labelledby': props.labelHidden ? undefined : labelId, 'aria-label': props.labelHidden ? props.label : undefined
      },
        options.map(function (o, i) {
          var on = isOn(o.value);
          var a = multi ? { 'aria-pressed': on ? 'true' : 'false' } : { role: 'radio', 'aria-checked': on ? 'true' : 'false', tabIndex: i === tabStop ? 0 : -1 };
          return h('button', Object.assign({
            key: o.value, type: 'button', disabled: o.disabled || undefined,
            ref: function (el) { refs.current[i] = el; },
            className: cx('sk-bgroup__item', on && 'is-selected'),
            onClick: function () { press(o); }, onKeyDown: function (e) { onKey(e, i); }
          }, a),
            indicator === 'check' && on ? h(Icon, { name: 'check', className: 'sk-bgroup__check' }) : null,
            h('span', { className: 'sk-bgroup__text', 'data-text': textOf(o.label) }, o.label));
        })));
  }

  window.StateKit = { Button: Button, TextField: TextField, Checkbox: Checkbox, Toggle: Toggle, Badge: Badge, Alert: Alert, Tabs: Tabs, Card: Card, Icon: Icon, Select: Select, Combobox: Combobox, Modal: Modal, Table: Table, ButtonGroup: ButtonGroup };
})();
