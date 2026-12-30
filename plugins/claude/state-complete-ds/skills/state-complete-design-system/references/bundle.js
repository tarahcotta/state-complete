/* @ds-bundle: {"format":4,"namespace":"StateKit","components":[{"name":"Button"},{"name":"TextField"},{"name":"Checkbox"},{"name":"Toggle"},{"name":"Badge"},{"name":"Alert"},{"name":"Tabs"},{"name":"Card"},{"name":"Icon"},{"name":"Select"},{"name":"Combobox"},{"name":"Modal"},{"name":"Table"},{"name":"ButtonGroup"},{"name":"Divider"},{"name":"Container"},{"name":"MediaObject"},{"name":"ListContainer"},{"name":"PageHeading"},{"name":"AppShell"},{"name":"DropdownMenu"},{"name":"RadioGroup"},{"name":"Textarea"},{"name":"ActionPanel"},{"name":"FormSection"},{"name":"Avatar"},{"name":"AvatarGroup"},{"name":"ListItem"},{"name":"DataList"},{"name":"DescriptionList"},{"name":"Feed"},{"name":"GridList"},{"name":"Stat"},{"name":"StatGroup"},{"name":"Calendar"},{"name":"ProgressBar"},{"name":"Steps"},{"name":"Notification"},{"name":"NotificationStack"},{"name":"Drawer"},{"name":"CommandPalette"},{"name":"Breadcrumbs"},{"name":"Pagination"},{"name":"Navbar"},{"name":"VerticalNav"},{"name":"Sidebar"}]} */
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

  /* Error messages start with the word "Error:", so the meaning never rests on color or an icon alone. errorPrefix translates it; '' turns it off. */
  function errorText(msg, prefix) {
    var p = prefix === undefined ? 'Error:' : prefix;
    if (!p || (typeof msg === 'string' && msg.indexOf(p) === 0)) return msg;
    return h('span', null, h('span', { className: 'sk-field__err-word' }, p + ' '), msg);
  }

  /* Button — stays focusable when disabled (aria-disabled), so assistive tech can still find it and read its reason. */
  function Button(props) {
    var variant = props.variant || 'primary';
    var blocked = props.disabled || props.loading;
    /* Keep the width the button had before loading, so swapping the label to "Saving…" doesn't move the layout. */
    var ref = React.useRef(null); var width = React.useRef(0);
    React.useEffect(function () { if (!props.loading && ref.current) width.current = ref.current.getBoundingClientRect().width; });
    function onClick(e) { if (blocked) { e.preventDefault(); return; } if (props.onClick) props.onClick(e); }
    return h('button', {
      ref: ref, type: props.type || 'button',
      style: props.loading && width.current ? { minWidth: width.current } : undefined,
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
      msg ? h('p', { id: helpId, className: 'sk-field__help' }, invalid ? errorText(msg, props.errorPrefix) : msg) : null);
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
    /* A label around the switch makes the whole row the target. The name still comes from aria-labelledby alone. */
    return h('label', { className: cx('sk-toggle', props.disabled && 'is-disabled', props.state && 'is-' + props.state) },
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
  function fieldHelp(helpId, invalid, msg, prefix) { return msg ? h('p', { id: helpId, className: 'sk-field__help' }, invalid ? errorText(msg, prefix) : msg) : null; }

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
      fieldHelp(helpId, invalid, msg, props.errorPrefix));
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
    var us = React.useState(false); var unmatched = us[0];
    var inputRef = React.useRef(null); var keepText = React.useRef(false); var reported = React.useRef(false);
    React.useEffect(function () { if (keepText.current && !selected) { keepText.current = false; return; } keepText.current = false; us[1](false); if (!os[0]) qs[1](selected ? textOf(selected.label) : ''); }, [value]);
    React.useEffect(function () { if (open && active >= 0) { var el = document.getElementById(id + '-o' + active); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' }); } }, [active, open]);
    var typed = selected ? query !== textOf(selected.label) : query !== '';
    var q = query.trim().toLowerCase();
    var filtered = !typed || !q ? opts : opts.filter(function (o) { return textOf(o.label).toLowerCase().indexOf(q) !== -1; });
    var unmatchedMsg = unmatched ? (props.unmatchedText || 'Choose an option from the list, or clear this field.') : '';
    /* Native validity: a form's own submit stops here and moves focus to this input. Forms with noValidate can read it with checkValidity(). */
    React.useEffect(function () { if (inputRef.current) inputRef.current.setCustomValidity(unmatchedMsg); }, [unmatchedMsg]);
    var error = props.error || unmatchedMsg;
    var invalid = !!error; var msg = error || props.helper;
    function commit(o) { reported.current = false; us[1](false); if (!controlled) vs[1](o ? o.value : null); if (props.onChange) props.onChange(o ? o.value : null, o); qs[1](o ? textOf(o.label) : ''); os[1](false); as[1](-1); }
    function onKey(e) {
      var n = filtered.length;
      if (e.key === 'ArrowDown') { e.preventDefault(); if (!open) { os[1](true); as[1](n ? 0 : -1); } else as[1](n ? (active + 1) % n : -1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (!open) { os[1](true); as[1](n - 1); } else as[1](n ? (active - 1 + n) % n : -1); }
      else if (e.key === 'Enter') { if (open && active >= 0 && filtered[active]) { e.preventDefault(); commit(filtered[active]); } else if (typed) { e.preventDefault(); settle(); } }
      else if (e.key === 'Escape') { if (open) { e.preventDefault(); os[1](false); as[1](-1); } else if (query) { e.preventDefault(); commit(null); } }
      else if (e.key === 'Tab') { os[1](false); as[1](-1); }
    }
    /* Runs on blur, and on Enter so a form can't submit text that hasn't been checked. It never throws typed text away: an exact match is chosen, an emptied field is cleared, anything else stays with an error and no value, and onChange is told the text so a form can tell it from a blank. */
    function settle() {
      os[1](false); as[1](-1);
      if (!typed && !reported.current) return;
      if (!q) { commit(null); return; }
      if (unmatched) return;
      var exact = opts.filter(function (o) { return textOf(o.label).trim().toLowerCase() === q; })[0];
      if (exact) { commit(exact); return; }
      us[1](true); reported.current = true;
      if (value !== null) { keepText.current = true; if (!controlled) vs[1](null); }
      if (props.onChange) props.onChange(null, null, { unmatched: query.trim() });
    }
    var count = filtered.length;
    var status = open ? (count ? count + (count === 1 ? ' result' : ' results') : (props.emptyText || 'No matches')) : unmatched && !props.error ? textOf(msg) : '';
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
          onChange: function (e) { qs[1](e.target.value); us[1](false); os[1](true); as[1](-1); },
          onKeyDown: onKey, onBlur: settle,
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
      fieldHelp(helpId, invalid, msg, props.errorPrefix));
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
    /* A stray click must not lose typed input or dismiss a destructive question, so by default the backdrop only closes dialogs with neither. */
    function backdropCloses() { return props.closeOnBackdrop === undefined ? !ref.current.querySelector('input, select, textarea, [contenteditable="true"], .sk-btn--danger') : props.closeOnBackdrop; }
    function onMouseDown(e) { if (e.target === ref.current && dismissible && props.onClose && backdropCloses()) props.onClose('backdrop'); }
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

  /* ================= Added in 0.3.0: the 24 components that were Figma-only ================= */

  function useControlled(value, initial) {
    var st = React.useState(initial);
    var controlled = value !== undefined;
    return [controlled ? value : st[0], function (v) { if (!controlled) st[1](v); }];
  }
  function headingTag(level, fallback) { var n = level || fallback; return 'h' + Math.min(6, Math.max(1, n)); }
  /* A polite live region that keeps its node, so screen readers announce text set into it later. */
  function Live(props) { return h('div', { role: 'status', className: 'sk-sr' }, props.text || ''); }

  /* ---------- Layout primitives ---------- */

  /* Divider — decorative by default (aria-hidden). Set decorative={false} when the break carries meaning (role="separator"). */
  function Divider(props) {
    if (props.label || props.action) {
      return h('div', { className: cx('sk-divider', 'sk-divider--inline', props.className) },
        h('span', { className: 'sk-divider__line', 'aria-hidden': 'true' }),
        props.label ? h('span', { className: 'sk-divider__label' }, props.label) : props.action,
        h('span', { className: 'sk-divider__line', 'aria-hidden': 'true' }));
    }
    return h('hr', { className: cx('sk-divider', props.className), 'aria-hidden': props.decorative === false ? undefined : 'true' });
  }

  /* Container — caps line length: narrow 640 (forms, reading), default 1024, wide 1280 (data). */
  function Container(props) {
    return h(props.as || 'div', { className: cx('sk-container', 'sk-container--' + (props.width || 'default'), props.className) }, props.children);
  }

  /* MediaObject — an avatar or thumbnail beside text. Top-aligned by default, so media stays with the first line. */
  function MediaObject(props) {
    return h('div', { className: cx('sk-media', 'sk-media--' + (props.align || 'top'), props.className) },
      h('div', { className: 'sk-media__media' }, props.media),
      h('div', { className: 'sk-media__body' },
        props.title ? h('p', { className: 'sk-media__title' }, props.title) : null,
        props.children ? h('div', { className: 'sk-media__text' }, props.children) : null));
  }

  /* ListContainer — wraps list items. card on a plain page, flush inside a card, separated for standalone objects. */
  function ListContainer(props) {
    return h('ul', { className: cx('sk-lc', 'sk-lc--' + (props.type || 'card'), props.className), 'aria-label': props.label },
      React.Children.map(props.children, function (c, i) { return c == null ? null : h('li', { key: i, className: 'sk-lc__item' }, c); }));
  }

  /* PageHeading — the page or section title with its breadcrumbs, description, meta, actions and tabs. Real heading levels, none skipped. */
  function PageHeading(props) {
    var lvl = props.level || 'page';
    var Hn = headingTag(props.headingLevel, lvl === 'page' ? 1 : lvl === 'section' ? 2 : 3);
    return h('header', { className: cx('sk-heading', 'sk-heading--' + lvl, props.className) },
      props.breadcrumbs ? h('div', { className: 'sk-heading__crumbs' }, props.breadcrumbs) : null,
      h('div', { className: 'sk-heading__row' },
        h('div', { className: 'sk-heading__text' },
          h(Hn, { className: 'sk-heading__title' }, props.title),
          props.description ? h('p', { className: 'sk-heading__desc' }, props.description) : null,
          props.meta ? h('div', { className: 'sk-heading__meta' }, props.meta) : null),
        props.actions ? h('div', { className: 'sk-heading__actions' }, props.actions) : null),
      props.tabs ? h('div', { className: 'sk-heading__tabs' }, props.tabs) : null);
  }

  /* AppShell — header, nav, main and footer landmarks, with a skip link first. Below 768px the sidebar becomes a menu the header button opens. */
  function AppShell(props) {
    var id = useId(); var mainId = id + '-main'; var navId = id + '-side';
    var layout = props.layout || (props.sidebar ? 'sidebar' : 'stacked');
    var os = React.useState(false); var open = os[0];
    var btn = React.useRef(null);
    React.useEffect(function () {
      if (!open) return;
      function onKey(e) { if (e.key === 'Escape') { os[1](false); if (btn.current) btn.current.focus(); } }
      document.addEventListener('keydown', onKey); return function () { document.removeEventListener('keydown', onKey); };
    }, [open]);
    var hasSide = !!props.sidebar && layout !== 'stacked';
    return h('div', { className: cx('sk-shell', 'sk-shell--' + layout, open && 'is-nav-open', props.className) },
      h('a', { className: 'sk-shell__skip', href: '#' + mainId }, props.skipLinkLabel || 'Skip to main content'),
      props.header || hasSide ? h('header', { className: 'sk-shell__header' },
        hasSide ? h('button', { ref: btn, type: 'button', className: 'sk-shell__menu', 'aria-expanded': open ? 'true' : 'false', 'aria-controls': navId, onClick: function () { os[1](!open); } },
          h(Icon, { name: open ? 'close' : 'menu' }), h('span', { className: 'sk-sr' }, props.sidebarLabel || 'Navigation')) : null,
        props.header) : null,
      h('div', { className: 'sk-shell__body' },
        hasSide ? h('div', { id: navId, className: 'sk-shell__sidebar' }, props.sidebar) : null,
        h('main', { id: mainId, tabIndex: -1, className: 'sk-shell__main' }, props.children),
        props.aside && layout === 'multi-column' ? h('aside', { className: 'sk-shell__aside', 'aria-label': props.asideLabel }, props.aside) : null),
      props.footer ? h('footer', { className: 'sk-shell__footer' }, props.footer) : null);
  }

  /* ---------- Actions ---------- */

  /* DropdownMenu — WAI-ARIA menu button. Arrows move, Home/End jump, a letter jumps to the next item starting with it, Esc closes and returns focus.
     Opens below, or above when there isn't room. */
  function DropdownMenu(props) {
    var id = useId(); var items = props.items || [];
    var os = React.useState(false); var open = os[0];
    var as = React.useState(0); var active = as[0];
    var up = React.useState(false);
    var trig = React.useRef(null); var menu = React.useRef(null); var refs = React.useRef([]);
    function focusItem(i) { as[1](i); if (refs.current[i]) refs.current[i].focus(); }
    function openAt(i) { os[1](true); as[1](i); }
    function close(refocus) { os[1](false); if (refocus !== false && trig.current) trig.current.focus(); }
    React.useEffect(function () {
      if (!open) return;
      var t = trig.current.getBoundingClientRect(), m = menu.current.getBoundingClientRect();
      up[1](t.bottom + m.height + 8 > window.innerHeight && t.top > m.height + 8);
      if (refs.current[active]) refs.current[active].focus();
      function onDown(e) { if (!menu.current.contains(e.target) && !trig.current.contains(e.target)) os[1](false); }
      document.addEventListener('mousedown', onDown); return function () { document.removeEventListener('mousedown', onDown); };
    }, [open]);
    function run(it) { if (it.disabled) return; close(); if (it.onSelect) it.onSelect(it); if (props.onSelect) props.onSelect(it.value, it); }
    function onTrigKey(e) {
      if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openAt(0); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); openAt(items.length - 1); }
    }
    function onMenuKey(e) {
      var n = items.length;
      if (e.key === 'ArrowDown') { e.preventDefault(); focusItem((active + 1) % n); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); focusItem((active - 1 + n) % n); }
      else if (e.key === 'Home') { e.preventDefault(); focusItem(0); }
      else if (e.key === 'End') { e.preventDefault(); focusItem(n - 1); }
      else if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'Tab') { close(false); }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); run(items[active]); }
      else if (e.key.length === 1 && /\S/.test(e.key)) {
        var ch = e.key.toLowerCase();
        for (var k = 1; k <= n; k++) { var j = (active + k) % n; if (textOf(items[j].label).toLowerCase().charAt(0) === ch) { focusItem(j); break; } }
      }
    }
    return h('div', { className: cx('sk-menu-wrap', props.className) },
      h('button', {
        ref: trig, id: id + '-b', type: 'button', className: cx('sk-btn', 'sk-btn--' + (props.variant || 'secondary')),
        'aria-haspopup': 'menu', 'aria-expanded': open ? 'true' : 'false', 'aria-controls': id + '-m', 'aria-label': props['aria-label'],
        onClick: function () { if (open) os[1](false); else openAt(0); }, onKeyDown: onTrigKey
      }, props.leading, props.label !== undefined ? h('span', null, props.label) : null, h(Icon, { name: props.icon || 'chevron-down' })),
      h('ul', {
        ref: menu, id: id + '-m', role: 'menu', 'aria-labelledby': id + '-b', hidden: !open, onKeyDown: onMenuKey,
        className: cx('sk-menu', up[0] && 'is-up', props.align === 'end' && 'is-end')
      }, items.map(function (it, i) {
        var role = it.checked !== undefined ? 'menuitemcheckbox' : 'menuitem';
        return h('li', {
          key: it.value || i, role: role, tabIndex: i === active ? 0 : -1,
          ref: function (el) { refs.current[i] = el; },
          'aria-disabled': it.disabled ? 'true' : undefined,
          'aria-checked': it.checked !== undefined ? (it.checked ? 'true' : 'false') : undefined,
          className: cx('sk-menu__item', it.destructive && 'is-destructive', i === active && 'is-active'),
          onClick: function () { run(it); }, onMouseEnter: function () { if (open) focusItem(i); }
        },
          it.checked !== undefined ? h('span', { className: 'sk-menu__check', 'aria-hidden': 'true' }, it.checked ? h(Icon, { name: 'check' }) : null)
            : it.icon ? h('span', { className: 'sk-menu__icon', 'aria-hidden': 'true' }, typeof it.icon === 'string' ? h(Icon, { name: it.icon }) : it.icon) : null,
          h('span', { className: 'sk-menu__label' }, it.label),
          it.shortcut ? h('kbd', { className: 'sk-menu__kbd', 'aria-hidden': 'true' }, it.shortcut) : null);
      })));
  }
  /* ---------- Forms ---------- */

  /* RadioGroup — a fieldset of native radios: Tab enters and leaves, arrows move the choice, the browser handles it all. */
  function RadioGroup(props) {
    var id = useId(); var name = props.name || id + '-n'; var helpId = id + '-help';
    var cv = useControlled(props.value, props.defaultValue === undefined ? null : props.defaultValue);
    var invalid = !!props.error; var msg = props.error || props.helper;
    return h('fieldset', {
      className: cx('sk-radios', invalid && 'is-error', props.disabled && 'is-disabled', props.orientation === 'horizontal' && 'is-horizontal', props.className),
      role: 'radiogroup', 'aria-describedby': msg ? helpId : undefined, 'aria-invalid': invalid ? 'true' : undefined, 'aria-required': props.required ? 'true' : undefined, disabled: props.disabled
    },
      h('legend', { className: 'sk-field__label' }, props.label, props.required ? h('span', { className: 'sk-field__opt' }, ' (required)') : null),
      msg ? h('p', { id: helpId, className: 'sk-field__help' }, invalid ? errorText(msg, props.errorPrefix) : msg) : null,
      h('div', { className: 'sk-radios__list' }, (props.options || []).map(function (o) {
        var on = cv[0] === o.value; var did = id + '-' + o.value + '-d';
        return h('label', { key: o.value, className: cx('sk-radio', o.disabled && 'is-disabled') },
          h('input', {
            type: 'radio', className: 'sk-radio__input', name: name, value: o.value, checked: on, disabled: o.disabled,
            'aria-describedby': o.description ? did : undefined,
            onChange: function () { cv[1](o.value); if (props.onChange) props.onChange(o.value, o); }
          }),
          h('span', { className: 'sk-radio__dot', 'aria-hidden': 'true' }),
          h('span', { className: 'sk-check__text' },
            h('span', { className: 'sk-check__label' }, o.label),
            o.description ? h('span', { id: did, className: 'sk-check__desc' }, o.description) : null));
      })));
  }

  /* Textarea — the limit is stated before typing; the count is announced at 20 and 10 left and when over, not on every keystroke. */
  function Textarea(props) {
    var id = useId(); var helpId = id + '-help'; var countId = id + '-count';
    var cv = useControlled(props.value, props.defaultValue || '');
    var len = (cv[0] || '').length; var max = props.maxLength;
    var left = max ? max - len : null; var over = max ? left < 0 : false;
    var band = !max ? 'none' : over ? 'over' : left <= 10 ? '10' : left <= 20 ? '20' : 'ok';
    var ann = React.useState(''); var lastBand = React.useRef(band);
    React.useEffect(function () {
      if (band !== lastBand.current) { lastBand.current = band; ann[1](band === 'ok' || band === 'none' ? '' : countText()); }
    }, [band]);
    function countText() { return over ? (-left) + ' characters over the limit' : left + ' characters left'; }
    var error = props.error || (over ? 'Shorten this to ' + max + ' characters. It’s ' + (-left) + ' over.' : null);
    var invalid = !!error; var msg = error || props.helper;
    var describedBy = [msg ? helpId : null, max ? countId : null].filter(Boolean).join(' ') || undefined;
    return h('div', { className: cx('sk-field', 'sk-textarea', invalid && 'is-error', props.disabled && 'is-disabled', props.state && 'is-' + props.state, props.className) },
      fieldLabel(id, props),
      max ? h('p', { className: 'sk-textarea__limit' }, 'Up to ' + max + ' characters') : null,
      h('div', { className: 'sk-field__control sk-textarea__control' },
        h('textarea', {
          id: id, className: 'sk-field__input sk-textarea__input', rows: props.rows || 4, value: cv[0], placeholder: props.placeholder,
          disabled: props.disabled, readOnly: props.readOnly, required: props.required, name: props.name,
          'aria-invalid': invalid ? 'true' : undefined, 'aria-describedby': describedBy,
          onChange: function (e) { cv[1](e.target.value); if (props.onChange) props.onChange(e); }
        })),
      h('div', { className: 'sk-textarea__foot' },
        fieldHelp(helpId, invalid, msg, props.errorPrefix) || h('span'),
        max ? h('span', { id: countId, className: cx('sk-textarea__count', over && 'is-over'), 'aria-hidden': 'true' }, len + ' / ' + max) : null),
      h(Live, { text: ann[0] }));
  }

  /* ActionPanel — one consequential action, its heading naming what it does. A blocked action says what to change; success is announced, focus stays put. */
  function ActionPanel(props) {
    var Hn = headingTag(props.headingLevel, 3); var id = useId();
    return h('section', { className: cx('sk-apanel', props.tone === 'destructive' && 'sk-apanel--destructive', props.className), 'aria-labelledby': id + '-t' },
      h('div', { className: 'sk-apanel__text' },
        h(Hn, { id: id + '-t', className: 'sk-apanel__title' }, props.title),
        props.description ? h('p', { className: 'sk-apanel__desc' }, props.description) : null,
        props.blockedReason ? h('p', { className: 'sk-apanel__blocked', id: props.blockedReasonId }, h(Icon, { name: 'info' }), props.blockedReason) : null),
      h('div', { className: 'sk-apanel__action' }, props.action,
        h('div', { role: 'status', className: 'sk-apanel__status' }, props.success ? [h(Icon, { key: 'i', name: 'check-circle' }), h('span', { key: 't' }, props.success)] : null)));
  }

  /* FormSection — a titled group of fields. Pass errors after a submit: the summary at the top links to each field and takes focus.
     status="saving" | "saved" is announced politely. */
  function FormSection(props) {
    var Hn = headingTag(props.headingLevel, 2);
    var errs = props.errors || [];
    var sumRef = React.useRef(null); var hid = useId();
    React.useEffect(function () { if (errs.length && sumRef.current) sumRef.current.focus(); }, [props.submitCount, errs.length]);
    var statusText = props.status === 'saving' ? (props.savingText || 'Saving…') : props.status === 'saved' ? (props.savedText || 'Saved') : '';
    function go(e, fid) { e.preventDefault(); var el = document.getElementById(fid); if (el) { el.focus(); if (el.scrollIntoView) el.scrollIntoView({ block: 'center' }); } }
    var Tag = props.onSubmit ? 'form' : 'section';
    return h(Tag, { className: cx('sk-form', props.className), 'aria-labelledby': hid + '-t', noValidate: props.onSubmit ? true : undefined, onSubmit: props.onSubmit },
      h('div', { className: 'sk-form__head' },
        h(Hn, { id: hid + '-t', className: 'sk-form__title' }, props.title),
        props.description ? h('p', { className: 'sk-form__desc' }, props.description) : null),
      errs.length ? h('div', { ref: sumRef, tabIndex: -1, className: 'sk-form__summary', 'aria-labelledby': hid + '-s' },
        h('p', { id: hid + '-s', className: 'sk-form__summary-title' }, errs.length === 1 ? 'Fix 1 problem to continue' : 'Fix ' + errs.length + ' problems to continue'),
        h('ul', null, errs.map(function (er) { return h('li', { key: er.fieldId }, h('a', { href: '#' + er.fieldId, onClick: function (e) { go(e, er.fieldId); } }, er.message)); }))) : null,
      h('div', { className: 'sk-form__fields' }, props.children),
      props.actions || statusText ? h('div', { className: 'sk-form__foot' },
        h('span', { role: 'status', className: cx('sk-form__status', props.status === 'saved' && 'is-saved') }, props.status === 'saved' ? h(Icon, { name: 'check' }) : props.status === 'saving' ? h(Spinner) : null, statusText),
        props.actions) : h('span', { role: 'status', className: 'sk-sr' }));
  }

  /* ---------- Data display ---------- */

  function initialsOf(name) {
    var parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    return parts.length ? (parts[0].charAt(0) + (parts.length > 1 ? parts[parts.length - 1].charAt(0) : '')).toUpperCase() : '';
  }
  var STATUS_TEXT = { online: 'online', away: 'away', busy: 'busy', offline: 'offline' };

  /* Avatar — photo, then initials, then a generic glyph. alt is the name, or empty (nameShown) when the name is printed beside it.
     Status is a dot plus words for screen readers. */
  function Avatar(props) {
    var size = [24, 32, 48].indexOf(props.size) >= 0 ? props.size : 32;
    var bad = React.useState(false);
    React.useEffect(function () { bad[1](false); }, [props.src]);
    var name = props.name || '';
    var label = props.nameShown ? '' : name;
    var content;
    if (props.loading) content = h('span', { className: 'sk-avatar__skel', 'aria-hidden': 'true' });
    else if (props.src && !bad[0]) content = h('img', { className: 'sk-avatar__img', src: props.src, alt: label, onError: function () { bad[1](true); } });
    else if (name) content = h('span', { className: 'sk-avatar__initials', role: label ? 'img' : undefined, 'aria-label': label || undefined, 'aria-hidden': label ? undefined : 'true' }, h('span', { 'aria-hidden': 'true' }, initialsOf(name)));
    else content = h('span', { className: 'sk-avatar__initials', role: 'img', 'aria-label': props.fallbackLabel || 'Unknown person' }, h(Icon, { name: 'user', size: size === 48 ? 24 : 16 }));
    return h('span', { className: cx('sk-avatar', 'sk-avatar--' + size, props.className), 'aria-busy': props.loading ? 'true' : undefined },
      content,
      props.status ? h('span', { className: cx('sk-avatar__status', 'is-' + props.status), 'aria-hidden': 'true' }) : null,
      props.status ? h('span', { className: 'sk-sr' }, ', ' + (STATUS_TEXT[props.status] || props.status)) : null,
      props.loading ? h('span', { className: 'sk-sr' }, 'Loading') : null);
  }

  /* AvatarGroup — overlapping avatars; "+3" is named "3 more people". */
  function AvatarGroup(props) {
    var people = props.people || []; var max = props.max || 3;
    var shown = people.slice(0, max); var rest = people.length - shown.length;
    return h('ul', { className: cx('sk-avatars', props.className), 'aria-label': props.label || people.length + ' people' },
      shown.map(function (p, i) { return h('li', { key: p.id || i }, h(Avatar, { name: p.name, src: p.src, size: props.size })); }),
      rest > 0 ? h('li', null, h('span', { className: cx('sk-avatar', 'sk-avatar--' + (props.size || 32), 'sk-avatar--more'), role: 'img', 'aria-label': rest + ' more ' + (rest === 1 ? 'person' : 'people') }, h('span', { 'aria-hidden': 'true' }, '+' + rest))) : null);
  }

  /* ListItem — a row for DataList: leading avatar, title (a real link when href is set), meta and trailing actions that are always in the Tab order. */
  function ListItem(props) {
    return h('div', { className: cx('sk-item', props.selected && 'is-selected', props.className) },
      props.leading !== undefined ? h('span', { className: 'sk-item__lead' }, props.leading) : props.avatar ? h(Avatar, { name: props.avatar, nameShown: true, size: 32 }) : null,
      h('div', { className: 'sk-item__text' },
        props.href ? h('a', { className: 'sk-item__title sk-item__link', href: props.href, 'aria-current': props.selected ? 'true' : undefined }, props.title) : h('span', { className: 'sk-item__title' }, props.title),
        props.meta ? h('span', { className: 'sk-item__meta' }, props.meta) : null),
      props.trailing ? h('div', { className: 'sk-item__trail' }, props.trailing) : null);
  }

  /* DataList — a list with every state: loading, empty (first use or no results), error with retry, partial (some rows failed), success. */
  function DataList(props) {
    var Hn = headingTag(props.headingLevel, 2); var id = useId();
    var kids = React.Children.toArray(props.children);
    var body;
    if (props.loading) body = h('ul', { className: 'sk-dlist__list', 'aria-busy': 'true', 'aria-labelledby': props.title ? id + '-t' : undefined },
      Array.apply(null, Array(props.loadingRows || 3)).map(function (_, i) { return h('li', { key: i, className: 'sk-dlist__row' }, h('div', { className: 'sk-item' }, h('span', { className: 'sk-avatar sk-avatar--32' }, h('span', { className: 'sk-avatar__skel' })), h('div', { className: 'sk-item__text' }, h('span', { className: 'sk-skel sk-skel--title' }), h('span', { className: 'sk-skel' })))); }),
      h('li', { className: 'sk-sr' }, 'Loading'));
    else if (props.error) body = h('div', { className: 'sk-dlist__state', role: 'alert' },
      h(Icon, { name: 'alert-circle', size: 24 }), h('p', { className: 'sk-dlist__state-title' }, props.error),
      props.onRetry ? h(Button, { variant: 'secondary', onClick: props.onRetry, leading: h(Icon, { name: 'refresh' }) }, props.retryLabel || 'Try again') : null);
    else if (!kids.length) body = h('div', { className: 'sk-dlist__state' }, props.empty || h('p', { className: 'sk-dlist__state-title' }, 'Nothing here yet.'));
    else body = h('ul', { className: 'sk-dlist__list', 'aria-labelledby': props.title ? id + '-t' : undefined, 'aria-label': props.title ? undefined : props.label },
      kids.map(function (c, i) { return h('li', { key: c.key || i, className: 'sk-dlist__row' }, c); }));
    return h('section', { className: cx('sk-dlist', props.className), 'aria-labelledby': props.title ? id + '-t' : undefined },
      props.title || props.actions ? h('div', { className: 'sk-dlist__head' }, props.title ? h(Hn, { id: id + '-t', className: 'sk-dlist__title' }, props.title) : h('span'), props.actions) : null,
      props.partial && !props.loading && !props.error ? h(Alert, { tone: 'warning', actions: props.onRetry ? h(Button, { variant: 'secondary', onClick: props.onRetry }, props.retryLabel || 'Try again') : null }, props.partial) : null,
      body);
  }

  /* DescriptionList — dl/dt/dd. Two-column turns into stacked under 480px; long values wrap. onEdit adds an "Edit <term>" button per row. */
  function DescriptionList(props) {
    var items = props.items || [];
    return h('dl', { className: cx('sk-desc', 'sk-desc--' + (props.layout || 'two-column'), props.className), 'aria-busy': props.loading ? 'true' : undefined },
      props.loading ? Array.apply(null, Array(props.loadingRows || 3)).map(function (_, i) { return h('div', { key: i, className: 'sk-desc__row' }, h('dt', null, h('span', { className: 'sk-skel' }), h('span', { className: 'sk-sr' }, 'Loading')), h('dd', null, h('span', { className: 'sk-skel' }))); })
      : items.map(function (it, i) {
        return h('div', { key: it.key || i, className: 'sk-desc__row' },
          h('dt', { className: 'sk-desc__term' }, it.term),
          h('dd', { className: 'sk-desc__detail' }, it.detail === undefined || it.detail === null || it.detail === '' ? h('span', { className: 'sk-desc__none' }, props.emptyText || 'Not set') : it.detail),
          it.onEdit ? h('dd', { className: 'sk-desc__edit' }, h('button', { type: 'button', className: 'sk-link-btn', onClick: it.onEdit }, 'Edit', h('span', { className: 'sk-sr' }, ' ' + textOf(it.term)))) : null);
      }));
  }

  /* Feed — a list of activity. Unread shows a dot, bold and "Unread" for screen readers. New items are announced as one batch. */
  function Feed(props) {
    var items = props.items || [];
    var seen = React.useRef(null); var ann = React.useState('');
    React.useEffect(function () {
      var ids = items.map(function (it) { return it.id; });
      if (seen.current) { var fresh = ids.filter(function (x) { return seen.current.indexOf(x) < 0; }).length; if (fresh) ann[1](fresh === 1 ? '1 new update' : fresh + ' new updates'); }
      seen.current = ids;
    }, [items.map(function (it) { return it.id; }).join('|')]);
    return h('div', { className: cx('sk-feed', props.className) },
      h('ol', { className: 'sk-feed__list', 'aria-label': props.label || 'Activity' }, items.map(function (it) {
        var type = it.type || 'event';
        return h('li', { key: it.id, className: cx('sk-feed__item', 'sk-feed__item--' + type, it.unread && 'is-unread') },
          h('div', { className: 'sk-feed__lead' }, type === 'system' ? h('span', { className: 'sk-feed__sys' }, h(Icon, { name: it.icon || 'info' })) : h(Avatar, { name: it.actor, src: it.avatar, size: 32, nameShown: true })),
          h('div', { className: 'sk-feed__main' },
            h('p', { className: 'sk-feed__line' },
              it.unread ? h('span', { className: 'sk-feed__dot', 'aria-hidden': 'true' }) : null,
              it.unread ? h('span', { className: 'sk-sr' }, 'Unread: ') : null,
              it.actor && type !== 'system' ? h('strong', { className: 'sk-feed__actor' }, it.actor) : null,
              it.actor && type !== 'system' ? ' ' : null, it.text,
              it.count > 1 ? h('span', { className: 'sk-feed__count' }, ' (' + it.count + ')') : null),
            it.time ? h('time', { className: 'sk-feed__time', dateTime: it.datetime }, it.time) : null,
            it.body ? h('div', { className: 'sk-feed__body' }, it.body) : null));
      })),
      h(Live, { text: ann[0] }));
  }

  /* GridList — cards in a responsive grid, one column at 320px. The title link stretches over the card; selection is a named checkbox. */
  function GridList(props) {
    var items = props.items || []; var sel = props.selected || []; var selectable = !!props.onSelectionChange;
    function toggle(k) { props.onSelectionChange(sel.indexOf(k) >= 0 ? sel.filter(function (x) { return x !== k; }) : sel.concat([k])); }
    if (props.loading) return h('ul', { className: cx('sk-grid', props.className), 'aria-busy': 'true', 'aria-label': props.label },
      Array.apply(null, Array(props.loadingCount || 4)).map(function (_, i) { return h('li', { key: i, className: 'sk-grid__card' }, h('span', { className: 'sk-grid__thumb sk-skel' }), h('span', { className: 'sk-skel sk-skel--title' }), h('span', { className: 'sk-skel' })); }),
      h('li', { className: 'sk-sr' }, 'Loading'));
    if (!items.length) return h('div', { className: 'sk-dlist__state' }, props.empty || h('p', { className: 'sk-dlist__state-title' }, 'Nothing here yet.'));
    return h('ul', { className: cx('sk-grid', props.className), 'aria-label': props.label, style: props.minColumnWidth ? { '--sk-grid-min': props.minColumnWidth + 'px' } : undefined },
      items.map(function (it) {
        var on = sel.indexOf(it.id) >= 0;
        return h('li', { key: it.id, className: cx('sk-grid__card', on && 'is-selected', it.href && 'is-link') },
          it.image ? h('img', { className: 'sk-grid__thumb', src: it.image, alt: it.imageAlt || '' }) : h('span', { className: 'sk-grid__thumb', 'aria-hidden': 'true' }, h(Icon, { name: it.icon || 'image', size: 24 })),
          h('div', { className: 'sk-grid__text' },
            it.href ? h('a', { className: 'sk-grid__title sk-grid__link', href: it.href }, it.title) : h('span', { className: 'sk-grid__title' }, it.title),
            it.meta ? h('span', { className: 'sk-grid__meta' }, it.meta) : null),
          selectable ? h('div', { className: 'sk-grid__select' }, h(Checkbox, { label: h('span', { className: 'sk-sr' }, 'Select ' + textOf(it.title)), checked: on, onChange: function () { toggle(it.id); } })) : null);
      }));
  }

  /* Stat — a labeled number. The trend reads as words plus an arrow ("Up 12%"); sentiment colors it, never alone. */
  function Stat(props) {
    var trend = props.trend; var sentiment = props.sentiment || (trend === 'up' ? 'good' : trend === 'down' ? 'bad' : 'neutral');
    var noData = !props.loading && (props.value === undefined || props.value === null || props.value === '');
    return h('dl', { className: cx('sk-stat', props.className), 'aria-busy': props.loading ? 'true' : undefined },
      h('dt', { className: 'sk-stat__label' }, props.label),
      h('dd', { className: 'sk-stat__value' }, props.loading ? [h('span', { key: 's', className: 'sk-skel sk-skel--title' }), h('span', { key: 't', className: 'sk-sr' }, 'Loading')]
        : noData ? [h('span', { key: 'd', 'aria-hidden': 'true' }, '—'), h('span', { key: 't', className: 'sk-sr' }, props.noDataText || 'No data yet')] : props.value),
      !props.loading && !noData && trend ? h('dd', { className: cx('sk-stat__trend', 'is-' + sentiment) },
        h(Icon, { name: trend === 'up' ? 'trend-up' : trend === 'down' ? 'trend-down' : 'minus' }),
        h('span', null, (trend === 'up' ? 'Up ' : trend === 'down' ? 'Down ' : 'No change ') + (props.change || '')),
        props.period ? h('span', { className: 'sk-stat__period' }, ' ' + props.period) : null) : null,
      !props.loading && noData && props.noDataText ? h('dd', { className: 'sk-stat__period' }, props.noDataText) : null,
      props.summary ? h('dd', { className: 'sk-sr' }, props.summary) : null);
  }
  function StatGroup(props) { return h('div', { className: cx('sk-stats', props.className), role: 'group', 'aria-label': props.label }, props.children); }

  /* Calendar — role="grid", one Tab stop. Arrows move by day and week, PageUp/PageDown by month, Home/End to the week's edges.
     mode="range": first pick is the start, second the end; a day before the start moves the start. Changes are announced. A typed date field sits beside it. */
  function dkey(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function dparse(s) { var m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(String(s || '').trim()); if (!m) return null; var d = new Date(+m[1], +m[2] - 1, +m[3]); return d.getMonth() === +m[2] - 1 ? d : null; }
  function dadd(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function dsame(a, b) { return !!a && !!b && dkey(a) === dkey(b); }
  function Calendar(props) {
    var range = props.mode === 'range';
    var today = props.today || new Date(); today = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    var cv = useControlled(props.value, props.defaultValue === undefined ? (range ? { start: null, end: null } : null) : props.defaultValue);
    var val = cv[0] || (range ? { start: null, end: null } : null);
    var start = range ? val.start : val; var end = range ? val.end : null;
    var fs = React.useState(start || today); var focus = fs[0];
    var hov = React.useState(null);
    var ann = React.useState('');
    var refs = React.useRef({}); var moved = React.useRef(false);
    var id = useId(); var wk = props.weekStartsOn || 0;
    var fmt = function (d, o) { return d.toLocaleDateString(props.locale, o); };
    function disabled(d) { return (props.min && d < props.min) || (props.max && d > props.max) || (props.isDateDisabled && props.isDateDisabled(d)); }
    React.useEffect(function () { if (moved.current && refs.current[dkey(focus)]) refs.current[dkey(focus)].focus(); moved.current = false; }, [dkey(focus)]);
    function move(d) { moved.current = true; fs[1](d); }
    function choose(d) {
      if (disabled(d)) return;
      var next, msg;
      if (!range) { next = d; msg = fmt(d, { weekday: 'long', month: 'long', day: 'numeric' }) + ' selected'; }
      else if (!start || (start && end)) { next = { start: d, end: null }; msg = 'Start set to ' + fmt(d, { month: 'short', day: 'numeric' }) + '. Choose an end date.'; }
      else if (d < start) { next = { start: d, end: null }; msg = 'Start moved to ' + fmt(d, { month: 'short', day: 'numeric' }) + '. Choose an end date.'; }
      else { next = { start: start, end: d }; msg = fmt(start, { month: 'short', day: 'numeric' }) + ' to ' + fmt(d, { month: 'short', day: 'numeric' }) + ' selected'; }
      cv[1](next); ann[1](msg); if (props.onChange) props.onChange(next);
    }
    function onKey(e, d) {
      var k = e.key, n = null;
      if (k === 'ArrowLeft') n = dadd(d, -1); else if (k === 'ArrowRight') n = dadd(d, 1);
      else if (k === 'ArrowUp') n = dadd(d, -7); else if (k === 'ArrowDown') n = dadd(d, 7);
      else if (k === 'PageUp' || k === 'PageDown') { var m = d.getMonth() + (k === 'PageUp' ? -1 : 1) + (e.shiftKey ? (k === 'PageUp' ? -11 : 11) : 0); n = new Date(d.getFullYear(), m, Math.min(d.getDate(), new Date(d.getFullYear(), m + 1, 0).getDate())); }
      else if (k === 'Home') n = dadd(d, -((d.getDay() - wk + 7) % 7)); else if (k === 'End') n = dadd(d, 6 - ((d.getDay() - wk + 7) % 7));
      else if (k === 'Enter' || k === ' ') { e.preventDefault(); choose(d); return; }
      if (!n) return; e.preventDefault(); move(n); if (range && start && !end) hov[1](n);
    }
    var first = new Date(focus.getFullYear(), focus.getMonth(), 1);
    var lead = (first.getDay() - wk + 7) % 7; var gridStart = dadd(first, -lead);
    var weeks = []; for (var w = 0; w < 6; w++) { var row = []; for (var i = 0; i < 7; i++) row.push(dadd(gridStart, w * 7 + i)); weeks.push(row); if (dadd(gridStart, w * 7 + 7).getMonth() !== focus.getMonth() && w >= 3) break; }
    var preview = range && start && !end && hov[0] && hov[0] > start ? hov[0] : null;
    var monthLabel = fmt(focus, { month: 'long', year: 'numeric' });
    function navMonth(delta) { fs[1](new Date(focus.getFullYear(), focus.getMonth() + delta, 1)); }
    var typed = React.useState(['', '']); var typedErr = React.useState('');
    React.useEffect(function () { typed[1]([start ? dkey(start) : '', end ? dkey(end) : '']); }, [start && dkey(start), end && dkey(end)]);
    function commitTyped(i, s) {
      if (!s) return; var d = dparse(s);
      if (!d || disabled(d)) { typedErr[1]('Enter a date as YYYY-MM-DD' + (props.min || props.max ? ' within the allowed range' : '') + '.'); return; }
      typedErr[1]('');
      var next = !range ? d : i === 0 ? { start: d, end: end && end >= d ? end : null } : { start: start, end: start && d >= start ? d : null };
      if (range && i === 1 && (!start || d < start)) { typedErr[1]('The end date must be on or after the start date.'); return; }
      cv[1](next); fs[1](d); if (props.onChange) props.onChange(next);
    }
    var inputs = props.showInput === false ? null : h('div', { className: 'sk-cal__inputs' },
      (range ? [0, 1] : [0]).map(function (i) {
        return h(TextField, { key: i, label: range ? (i === 0 ? 'Start date' : 'End date') : (props.inputLabel || 'Date'), helper: i === 0 || range ? 'YYYY-MM-DD' : undefined,
          value: typed[0][i], error: i === (range ? 1 : 0) ? typedErr[0] || undefined : undefined,
          onChange: function (e) { var t = typed[0].slice(); t[i] = e.target.value; typed[1](t); } , autoComplete: 'off' });
      }));
    return h('div', { className: cx('sk-cal', props.className), onBlur: function (e) { var inp = e.target.closest && e.target.closest('.sk-cal__inputs input'); if (inp) { var idx = Array.prototype.indexOf.call(e.currentTarget.querySelectorAll('.sk-cal__inputs input'), inp); commitTyped(idx, inp.value); } } },
      inputs,
      h('div', { className: 'sk-cal__panel' },
        h('div', { className: 'sk-cal__head' },
          h('button', { type: 'button', className: 'sk-cal__nav', 'aria-label': 'Previous month', onClick: function () { navMonth(-1); } }, h(Icon, { name: 'chevron-left' })),
          h('div', { id: id + '-m', className: 'sk-cal__month', 'aria-live': 'polite' }, monthLabel),
          h('button', { type: 'button', className: 'sk-cal__nav', 'aria-label': 'Next month', onClick: function () { navMonth(1); } }, h(Icon, { name: 'chevron-right' }))),
        h('table', { role: 'grid', className: 'sk-cal__grid', 'aria-labelledby': id + '-m', onMouseLeave: function () { hov[1](null); } },
          h('thead', null, h('tr', null, [0, 1, 2, 3, 4, 5, 6].map(function (i) { var d = dadd(gridStart, i); return h('th', { key: i, scope: 'col', abbr: fmt(d, { weekday: 'long' }) }, fmt(d, { weekday: 'narrow' })); }))),
          h('tbody', null, weeks.map(function (row, wi) {
            return h('tr', { key: wi }, row.map(function (d) {
              var k = dkey(d), out = d.getMonth() !== focus.getMonth(), dis = disabled(d);
              var isStart = dsame(d, start), isEnd = dsame(d, end);
              var inRange = range && start && end && d > start && d < end;
              var inPrev = preview && d > start && d <= preview;
              var sel = isStart || isEnd || inRange;
              var name = fmt(d, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }) + (range && isStart ? ', start of range' : '') + (range && isEnd ? ', end of range' : '') + (dis ? ', unavailable' : '');
              return h('td', { key: k, role: 'gridcell', 'aria-selected': sel ? 'true' : 'false' },
                h('button', {
                  type: 'button', ref: function (el) { refs.current[k] = el; }, tabIndex: dsame(d, focus) ? 0 : -1,
                  className: cx('sk-day', out && 'is-outside', dis && 'is-disabled', dsame(d, today) && 'is-today', (isStart || isEnd || (!range && sel)) && 'is-selected', inRange && 'is-in-range', inPrev && 'is-preview', isStart && range && 'is-start', (isEnd || (inPrev && dsame(d, preview))) && range && 'is-end'),
                  'aria-label': name, 'aria-current': dsame(d, today) ? 'date' : undefined, 'aria-disabled': dis ? 'true' : undefined,
                  onClick: function () { fs[1](d); choose(d); }, onKeyDown: function (e) { onKey(e, d); },
                  onMouseEnter: function () { if (range && start && !end) hov[1](d); }, onFocus: function () { if (!dsame(d, focus)) fs[1](d); }
                }, d.getDate()));
            }));
          }))),
        range && start && !end ? h('p', { className: 'sk-cal__hint' }, 'Choose an end date.') : null),
      h(Live, { text: ann[0] }));
  }

  /* ---------- Feedback ---------- */

  /* ProgressBar — role="progressbar" with a label and value; indeterminate drops the value and sets aria-busy. Complete and error are announced. */
  function ProgressBar(props) {
    var id = useId(); var max = props.max || 100;
    var status = props.status || 'active'; var ind = props.indeterminate && status === 'active';
    var pct = Math.max(0, Math.min(100, Math.round(((props.value || 0) / max) * 100)));
    if (status === 'complete') pct = 100;
    var valueText = props.valueText || (status === 'complete' ? 'Complete' : status === 'paused' ? pct + '%, paused' : status === 'error' ? pct + '%, failed' : pct + '%');
    var announce = status === 'complete' ? (props.completeText || textOf(props.label) + ' complete') : status === 'error' ? (props.error || textOf(props.label) + ' failed') : '';
    return h('div', { className: cx('sk-progress', 'is-' + status, ind && 'is-indeterminate', props.className) },
      h('div', { className: 'sk-progress__top' },
        h('span', { id: id + '-l', className: 'sk-progress__label' }, props.label),
        ind ? null : h('span', { className: 'sk-progress__value', 'aria-hidden': 'true' },
          status === 'complete' ? h(Icon, { name: 'check-circle' }) : status === 'error' ? h(Icon, { name: 'alert-circle' }) : status === 'paused' ? h(Icon, { name: 'clock' }) : null,
          status === 'complete' ? 'Done' : status === 'paused' ? 'Paused · ' + pct + '%' : pct + '%')),
      h('div', {
        className: 'sk-progress__track', role: 'progressbar', 'aria-labelledby': id + '-l',
        'aria-valuemin': ind ? undefined : 0, 'aria-valuemax': ind ? undefined : 100, 'aria-valuenow': ind ? undefined : pct,
        'aria-valuetext': ind ? undefined : valueText, 'aria-busy': ind ? 'true' : undefined,
        'aria-describedby': props.helper || props.error ? id + '-h' : undefined
      }, h('span', { className: 'sk-progress__fill', style: ind ? undefined : { width: pct + '%' } })),
      props.helper || (status === 'error' && props.error) ? h('p', { id: id + '-h', className: 'sk-progress__help' }, status === 'error' && props.error ? props.error : props.helper) : null,
      h(Live, { text: announce }));
  }

  var STEP_TEXT = { complete: 'Completed', current: 'Current step', upcoming: 'Not started', error: 'Needs attention' };
  /* Steps — ordered progress through a flow. Each step shows an icon and a word for its state; the current one has aria-current="step". */
  function Steps(props) {
    var items = props.items || [];
    var err = items.filter(function (s) { return s.status === 'error'; })[0];
    return h('nav', { className: cx('sk-steps-wrap', props.className), 'aria-label': props.label || 'Progress' },
      h('ol', { className: cx('sk-steps', props.orientation === 'vertical' && 'is-vertical') }, items.map(function (s, i) {
        var st = s.status || 'upcoming';
        return h('li', { key: i, className: cx('sk-step', 'is-' + st), 'aria-current': st === 'current' ? 'step' : undefined },
          h('span', { className: 'sk-step__mark', 'aria-hidden': 'true' }, st === 'complete' ? h(Icon, { name: 'check' }) : st === 'error' ? '!' : i + 1),
          h('span', { className: 'sk-step__text' },
            s.href && st === 'complete' ? h('a', { href: s.href, className: 'sk-step__label' }, s.label) : h('span', { className: 'sk-step__label' }, s.label),
            h('span', { className: 'sk-step__state' }, s.description || STEP_TEXT[st])));
      })),
      h(Live, { text: err ? err.label + ': ' + (err.description || STEP_TEXT.error) : '' }));
  }

  /* Notification — a toast. Polite (never takes focus). Auto-dismiss only without an action, paused while hovered or focused. Put toasts in a NotificationStack. */
  function Notification(props) {
    var type = props.type || 'success';
    var hasAction = !!props.action;
    var duration = props.duration === undefined ? (hasAction || type === 'error' || type === 'progress' ? 0 : 6000) : props.duration;
    var paused = React.useState(false); var left = React.useRef(duration); var started = React.useRef(0);
    var dismissRef = React.useRef(props.onDismiss); dismissRef.current = props.onDismiss;
    React.useEffect(function () {
      if (!duration || paused[0] || !dismissRef.current) return;
      started.current = Date.now();
      var t = setTimeout(function () { dismissRef.current('timeout'); }, left.current);
      return function () { clearTimeout(t); left.current -= Date.now() - started.current; };
    }, [paused[0], duration]);
    var icon = type === 'error' ? 'alert-circle' : type === 'progress' ? null : type === 'undo' ? 'trash' : 'check-circle';
    function pause() { paused[1](true); } function resume(e) { if (!e || !e.currentTarget.contains(e.relatedTarget)) paused[1](false); }
    return h('div', { role: type === 'error' ? 'alert' : undefined, className: cx('sk-toast', 'sk-toast--' + type, props.className), onMouseEnter: pause, onMouseLeave: function (e) { if (!e.currentTarget.contains(document.activeElement)) paused[1](false); }, onFocus: pause, onBlur: resume },
      type === 'progress' ? h(Spinner) : h(Icon, { name: icon, className: 'sk-toast__icon' }),
      h('div', { className: 'sk-toast__body' },
        h('p', { className: 'sk-toast__title' }, props.title),
        props.children ? h('div', { className: 'sk-toast__text' }, props.children) : null,
        type === 'progress' && props.progress !== undefined ? h(ProgressBar, { label: h('span', { className: 'sk-sr' }, textOf(props.title)), value: props.progress }) : null),
      hasAction ? h('button', { type: 'button', className: 'sk-toast__action', onClick: props.action.onClick }, props.action.label) : null,
      props.onDismiss ? h('button', { type: 'button', className: 'sk-toast__close', 'aria-label': props.dismissLabel || 'Dismiss notification', onClick: function () { props.onDismiss('close'); } }, h(CloseIcon)) : null);
  }
  /* NotificationStack — the persistent live region toasts render into, bottom-right (bottom on narrow screens), newest last. */
  function NotificationStack(props) {
    return h('section', { className: cx('sk-toasts', props.className), 'aria-label': props.label || 'Notifications' },
      h('div', { role: 'status', 'aria-live': 'polite', className: 'sk-toasts__list' }, props.children));
  }

  /* ---------- Overlays ---------- */

  /* Shared by Drawer and CommandPalette: native <dialog>, focus in on open and back to the trigger on close, Tab wraps when modal. */
  function useDialog(ref, open, modal, onEsc, initial) {
    var last = React.useRef(null); var escRef = React.useRef(onEsc); escRef.current = onEsc;
    React.useEffect(function () {
      var d = ref.current; if (!d) return;
      function onCancel(e) { e.preventDefault(); if (escRef.current) escRef.current(); }
      function onKey(e) { if (!modal && e.key === 'Escape') { e.preventDefault(); if (escRef.current) escRef.current(); } }
      d.addEventListener('cancel', onCancel); d.addEventListener('keydown', onKey);
      return function () { d.removeEventListener('cancel', onCancel); d.removeEventListener('keydown', onKey); };
    }, [modal]);
    React.useEffect(function () {
      var d = ref.current; if (!d) return;
      if (open && !d.open) {
        last.current = document.activeElement;
        if (modal && d.showModal) { d.showModal(); document.documentElement.classList.add('sk-modal-open'); } else d.show ? d.show() : d.setAttribute('open', '');
        var t = (initial && initial()) || d.querySelector('[data-autofocus]') || d.querySelector('input, select, textarea, button, [href]');
        if (t && t.focus) t.focus();
      } else if (!open && d.open) {
        d.close(); document.documentElement.classList.remove('sk-modal-open');
        if (last.current && last.current.focus) last.current.focus();
      }
    }, [open]);
    React.useEffect(function () { return function () { document.documentElement.classList.remove('sk-modal-open'); }; }, []);
    return function trapTab(e) {
      if (!modal || e.key !== 'Tab') return;
      var f = Array.prototype.filter.call(ref.current.querySelectorAll('a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'), function (el) { return !el.disabled && el.tabIndex !== -1 && el.getClientRects().length; });
      if (!f.length) return; var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
  }

  /* Drawer — a side panel dialog named by its heading. Modal by default; modal={false} leaves the page usable and doesn't trap focus.
     dirty: closing first asks to discard unsaved changes, inside the drawer. Full width under 480px. */
  function Drawer(props) {
    var ref = React.useRef(null); var id = useId(); var modal = props.modal !== false;
    var confirm = React.useState(false);
    React.useEffect(function () { if (!props.open) confirm[1](false); }, [props.open]);
    function requestClose(reason) { if (props.dirty && !confirm[0]) { confirm[1](true); return; } if (props.onClose) props.onClose(reason); }
    var trap = useDialog(ref, props.open, modal, function () { if (confirm[0]) confirm[1](false); else requestClose('escape'); });
    React.useEffect(function () { if (confirm[0] && ref.current) { var b = ref.current.querySelector('.sk-drawer__confirm button'); if (b) b.focus(); } }, [confirm[0]]);
    return h('dialog', {
      ref: ref, className: cx('sk-drawer', 'sk-drawer--' + (props.side || 'right'), !modal && 'is-nonmodal', props.className),
      'aria-labelledby': id + '-t', 'aria-describedby': props.description ? id + '-d' : undefined, onKeyDown: trap,
      onMouseDown: function (e) { if (modal && e.target === ref.current && props.closeOnBackdrop !== false) requestClose('backdrop'); }
    },
      h('div', { className: 'sk-drawer__panel', 'aria-busy': props.loading ? 'true' : undefined },
        h('header', { className: 'sk-drawer__header' },
          h('div', null, h('h2', { id: id + '-t', className: 'sk-modal__title' }, props.title),
            props.description ? h('p', { id: id + '-d', className: 'sk-drawer__desc' }, props.description) : null),
          h('button', { type: 'button', className: 'sk-modal__close', 'aria-label': props.closeLabel || 'Close', onClick: function () { requestClose('close'); } }, h(CloseIcon))),
        confirm[0] ? h('div', { className: 'sk-drawer__confirm', role: 'alert' },
          h('p', null, props.discardText || 'Discard your unsaved changes?'),
          h('div', { className: 'sk-drawer__confirm-actions' },
            h(Button, { variant: 'secondary', onClick: function () { confirm[1](false); } }, props.keepLabel || 'Keep editing'),
            h(Button, { variant: 'danger', onClick: function () { confirm[1](false); if (props.onClose) props.onClose('discard'); } }, props.discardLabel || 'Discard changes'))) : null,
        h('div', { className: 'sk-drawer__body' }, props.loading ? [h('span', { key: 1, className: 'sk-skel sk-skel--title' }), h('span', { key: 2, className: 'sk-skel' }), h('span', { key: 3, className: 'sk-skel' }), h('span', { key: 4, className: 'sk-sr' }, 'Loading')] : props.children),
        props.footer ? h('footer', { className: 'sk-modal__footer sk-drawer__footer' }, props.footer) : null));
  }

  /* CommandPalette — a modal dialog holding a combobox and a listbox of commands. Arrows move, Enter runs, Esc closes and returns focus.
     The result count is announced. Always pair the shortcut with a visible button that opens it. */
  function CommandPalette(props) {
    var ref = React.useRef(null); var inputRef = React.useRef(null); var id = useId();
    var qs = React.useState(''); var q = qs[0].trim().toLowerCase();
    var as = React.useState(0); var active = as[0];
    var cmds = props.commands || [];
    var recent = props.recent ? props.recent.map(function (rid) { return cmds.filter(function (c) { return c.id === rid; })[0]; }).filter(Boolean) : [];
    var list = q ? cmds.filter(function (c) { return (textOf(c.label) + ' ' + (c.keywords || '')).toLowerCase().indexOf(q) !== -1; }) : (recent.length ? recent : cmds);
    React.useEffect(function () { if (!props.open) { qs[1](''); as[1](0); } }, [props.open]);
    React.useEffect(function () { as[1](0); }, [q]);
    React.useEffect(function () { var el = document.getElementById(id + '-o' + active); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' }); }, [active]);
    var trap = useDialog(ref, props.open, true, function () { if (props.onClose) props.onClose('escape'); }, function () { return inputRef.current; });
    function run(c) { if (!c) return; if (props.onClose) props.onClose('run'); if (c.onRun) c.onRun(c); if (props.onRun) props.onRun(c.id, c); }
    function onKey(e) {
      var n = list.length;
      if (e.key === 'ArrowDown') { e.preventDefault(); if (n) as[1]((active + 1) % n); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); if (n) as[1]((active - 1 + n) % n); }
      else if (e.key === 'Enter') { e.preventDefault(); run(list[active]); }
    }
    var status = props.loading ? 'Loading results' : list.length ? list.length + (list.length === 1 ? ' result' : ' results') : (props.emptyText || 'No results');
    return h('dialog', { ref: ref, className: 'sk-modal sk-cmdk', 'aria-label': props.label || 'Command palette', onKeyDown: trap, onMouseDown: function (e) { if (e.target === ref.current && props.onClose) props.onClose('backdrop'); } },
      h('div', { className: 'sk-cmdk__panel' },
        h('div', { className: 'sk-cmdk__search' },
          h(Icon, { name: 'search' }),
          h('input', {
            ref: inputRef, type: 'text', role: 'combobox', className: 'sk-cmdk__input', value: qs[0], placeholder: props.placeholder || 'Type a command or search…',
            'aria-label': props.label || 'Command palette', 'aria-expanded': 'true', 'aria-controls': id + '-l', 'aria-autocomplete': 'list',
            'aria-activedescendant': list.length && !props.loading ? id + '-o' + active : undefined, autoComplete: 'off',
            onChange: function (e) { qs[1](e.target.value); if (props.onQueryChange) props.onQueryChange(e.target.value); }, onKeyDown: onKey
          }),
          h('kbd', { className: 'sk-menu__kbd', 'aria-hidden': 'true' }, 'Esc')),
        !q && recent.length ? h('p', { className: 'sk-cmdk__group', 'aria-hidden': 'true' }, props.recentLabel || 'Recent') : null,
        h('ul', { id: id + '-l', role: 'listbox', className: 'sk-cmdk__list', 'aria-label': !q && recent.length ? (props.recentLabel || 'Recent') : 'Results', 'aria-busy': props.loading ? 'true' : undefined },
          props.loading ? [0, 1, 2].map(function (i) { return h('li', { key: i, className: 'sk-cmdk__item', role: 'presentation' }, h('span', { className: 'sk-skel' })); })
          : list.length ? list.map(function (c, i) {
            return h('li', {
              key: c.id, id: id + '-o' + i, role: 'option', 'aria-selected': i === active ? 'true' : 'false', className: cx('sk-cmdk__item', i === active && 'is-active'),
              onMouseDown: function (e) { e.preventDefault(); }, onClick: function () { run(c); }, onMouseMove: function () { if (active !== i) as[1](i); }
            },
              c.icon ? h('span', { className: 'sk-menu__icon', 'aria-hidden': 'true' }, typeof c.icon === 'string' ? h(Icon, { name: c.icon }) : c.icon) : null,
              h('span', { className: 'sk-cmdk__text' }, h('span', null, c.label), c.hint ? h('span', { className: 'sk-combo__desc' }, c.hint) : null),
              c.shortcut ? h('kbd', { className: 'sk-menu__kbd' }, c.shortcut) : null);
          }) : h('li', { role: 'presentation', className: 'sk-cmdk__empty' }, props.emptyText || 'No results', q ? ' for “' + qs[0].trim() + '”' : null)),
        h('div', { role: 'status', className: 'sk-sr' }, props.open ? status : '')));
  }

  /* ---------- Navigation ---------- */

  /* Breadcrumbs — nav > ol, the current page has aria-current="page" and isn't a link. Over maxItems, the middle collapses behind a named button. */
  function Breadcrumbs(props) {
    var items = props.items || []; var max = props.maxItems || 4;
    var ex = React.useState(false);
    var collapse = !ex[0] && items.length > max;
    var shown = collapse ? [items[0], null].concat(items.slice(items.length - (max - 2))) : items;
    var hidden = items.length - (max - 1);
    var firstHiddenRef = React.useRef(null);
    React.useEffect(function () { if (ex[0] && firstHiddenRef.current) firstHiddenRef.current.focus(); }, [ex[0]]);
    return h('nav', { className: cx('sk-crumbs', props.className), 'aria-label': props.label || 'Breadcrumb' },
      h('ol', null, shown.map(function (it, i) {
        if (!it) return h('li', { key: 'more' }, h('button', { type: 'button', className: 'sk-crumbs__more', 'aria-expanded': 'false', 'aria-label': 'Show ' + hidden + ' more breadcrumbs', onClick: function () { ex[1](true); } }, '…'));
        var last = it === items[items.length - 1];
        var idx = items.indexOf(it);
        return h('li', { key: idx },
          last ? h('span', { 'aria-current': 'page', className: 'sk-crumbs__current' }, it.label)
            : h('a', { href: it.href, className: 'sk-crumbs__link', ref: idx === 1 ? firstHiddenRef : undefined, onClick: it.onClick }, it.label));
      })));
  }

  /* Pagination — nav with Previous, page numbers (current has aria-current="page") and Next. Pass getHref for links, or onChange for buttons. */
  function pageList(page, count, sib) {
    var out = []; var lo = Math.max(2, page - sib), hi = Math.min(count - 1, page + sib);
    if (page - sib <= 3) { lo = 2; hi = Math.max(hi, Math.min(count - 1, 3 + sib * 2)); }
    if (page + sib >= count - 2) { hi = count - 1; lo = Math.min(lo, Math.max(2, count - 2 - sib * 2)); }
    out.push(1); if (lo > 2) out.push('…a'); for (var i = lo; i <= hi; i++) out.push(i); if (hi < count - 1) out.push('…b'); if (count > 1) out.push(count);
    return out;
  }
  function Pagination(props) {
    var count = Math.max(1, props.pageCount || 1); var page = Math.min(count, Math.max(1, props.page || 1));
    function ctl(p, content, extra) {
      var dis = p < 1 || p > count;
      var a = Object.assign({ className: cx('sk-page', extra.className), 'aria-label': extra.label, 'aria-current': extra.current ? 'page' : undefined }, dis ? { 'aria-disabled': 'true' } : {});
      if (props.getHref && !dis) return h('a', Object.assign(a, { href: props.getHref(p), onClick: props.onChange ? function (e) { e.preventDefault(); props.onChange(p); } : undefined }), content);
      return h('button', Object.assign(a, { type: 'button', onClick: function () { if (!dis && !extra.current && props.onChange) props.onChange(p); } }), content);
    }
    return h('nav', { className: cx('sk-pagination', props.className), 'aria-label': props.label || 'Pagination' },
      h('ul', null,
        h('li', null, ctl(page - 1, [h(Icon, { key: 'i', name: 'chevron-left' }), h('span', { key: 't', className: 'sk-page__word' }, 'Previous')], { className: 'sk-page--prev', label: 'Previous page' })),
        pageList(page, count, props.siblingCount === undefined ? 1 : props.siblingCount).map(function (p) {
          if (typeof p === 'string') return h('li', { key: p, className: 'sk-page__gap', 'aria-hidden': 'true' }, '…');
          return h('li', { key: p }, ctl(p, p, { current: p === page, label: 'Page ' + p }));
        }),
        h('li', null, ctl(page + 1, [h('span', { key: 't', className: 'sk-page__word' }, 'Next'), h(Icon, { key: 'i', name: 'chevron-right' })], { className: 'sk-page--next', label: 'Next page' }))),
      props.summary ? h('p', { className: 'sk-pagination__summary' }, props.summary) : null);
  }

  /* Navbar — header nav landmark. Below breakpoint (768px of its own width) the links move into a menu button with aria-expanded; Esc closes it. */
  function Navbar(props) {
    var wrap = React.useRef(null); var width = useWidth(wrap);
    var mobile = width > 0 && width < (props.breakpoint || 768);
    var os = React.useState(false); var open = os[0] && mobile;
    var id = useId(); var btn = React.useRef(null);
    React.useEffect(function () { if (!mobile) os[1](false); }, [mobile]);
    function onKey(e) { if (e.key === 'Escape' && open) { os[1](false); if (btn.current) btn.current.focus(); } }
    var links = h('ul', { className: 'sk-navbar__links', id: id + '-l' }, (props.links || []).map(function (l, i) {
      return h('li', { key: l.href || i }, h('a', { href: l.href, className: cx('sk-navbar__link', l.current && 'is-current'), 'aria-current': l.current ? 'page' : undefined, onClick: l.onClick }, l.label));
    }));
    return h('header', { ref: wrap, className: cx('sk-navbar', mobile && 'is-mobile', open && 'is-open', props.sticky && 'is-sticky', props.className), onKeyDown: onKey },
      h('div', { className: 'sk-navbar__bar' },
        props.brand ? h('div', { className: 'sk-navbar__brand' }, props.brand) : null,
        h('nav', { className: 'sk-navbar__nav', 'aria-label': props.label || 'Main' },
          mobile ? h('button', { ref: btn, type: 'button', className: 'sk-navbar__menu', 'aria-expanded': open ? 'true' : 'false', 'aria-controls': id + '-l', onClick: function () { os[1](!open); } },
            h(Icon, { name: open ? 'close' : 'menu' }), h('span', null, props.menuLabel || 'Menu')) : null,
          !mobile || open ? links : null),
        props.actions ? h('div', { className: 'sk-navbar__actions' }, props.actions) : null));
  }

  var SidebarCtx = React.createContext({ collapsed: false });

  /* VerticalNav — a labeled nav. The current item has aria-current="page" plus a bar and weight. Collapsible sections expose aria-expanded.
     Inside a collapsed Sidebar the items go icon-only, keep their names, and show a tooltip on hover or focus (Esc hides it). */
  function VerticalNav(props) {
    var ctx = React.useContext(SidebarCtx); var collapsed = props.collapsed !== undefined ? props.collapsed : ctx.collapsed;
    var id = useId();
    var openSecs = React.useState(function () { return (props.sections || []).map(function (s) { return s.defaultExpanded !== false; }); });
    var tipOff = React.useState(null);
    return h('nav', { className: cx('sk-vnav', collapsed && 'is-collapsed', props.className), 'aria-label': props.label || 'Sidebar' },
      (props.sections || []).map(function (s, si) {
        var expanded = !s.collapsible || openSecs[0][si];
        var hid = id + '-s' + si;
        return h('div', { key: si, className: 'sk-vnav__section' },
          s.heading ? (s.collapsible && !collapsed
            ? h('button', { type: 'button', className: 'sk-vnav__heading sk-vnav__toggle', 'aria-expanded': expanded ? 'true' : 'false', 'aria-controls': hid + '-l', id: hid,
                onClick: function () { var n = openSecs[0].slice(); n[si] = !expanded; openSecs[1](n); } }, s.heading, h(Icon, { name: expanded ? 'chevron-up' : 'chevron-down' }))
            : h('p', { id: hid, className: cx('sk-vnav__heading', collapsed && 'sk-sr') }, s.heading)) : null,
          h('ul', { id: hid + '-l', className: 'sk-vnav__list', 'aria-labelledby': s.heading ? hid : undefined, hidden: !expanded && !collapsed },
            (s.items || []).map(function (it, ii) {
              var k = si + '-' + ii; var tip = collapsed && tipOff[0] !== k;
              var inner = [
                it.icon ? h('span', { key: 'i', className: 'sk-vnav__icon', 'aria-hidden': 'true' }, typeof it.icon === 'string' ? h(Icon, { name: it.icon }) : it.icon) : null,
                h('span', { key: 'l', className: collapsed ? 'sk-sr' : 'sk-vnav__label' }, it.label),
                it.count !== undefined && !collapsed ? h('span', { key: 'c', className: 'sk-vnav__count' }, it.count) : null,
                it.count !== undefined && collapsed ? h('span', { key: 'cs', className: 'sk-sr' }, ', ' + it.count) : null,
                collapsed ? h('span', { key: 't', className: cx('sk-vnav__tip', !tip && 'is-off'), 'aria-hidden': 'true' }, it.label) : null];
              var common = { className: cx('sk-vnav__item', it.current && 'is-current'), onKeyDown: function (e) { if (e.key === 'Escape') tipOff[1](k); }, onBlur: function () { tipOff[1](null); }, onMouseLeave: function () { if (tipOff[0] === k) tipOff[1](null); } };
              return h('li', { key: ii }, it.disabled
                ? h('span', Object.assign({}, common, { className: cx(common.className, 'is-disabled'), 'aria-disabled': 'true' }), inner)
                : it.href !== undefined ? h('a', Object.assign({}, common, { href: it.href, 'aria-current': it.current ? 'page' : undefined, onClick: it.onClick }), inner)
                : h('button', Object.assign({}, common, { type: 'button', 'aria-current': it.current ? 'page' : undefined, onClick: it.onClick }), inner));
            })));
      }));
  }

  /* Sidebar — an aside that collapses to icons. The collapse button exposes aria-expanded and names what it collapses. Children (VerticalNav) follow the state. */
  function Sidebar(props) {
    var cv = useControlled(props.collapsed, !!props.defaultCollapsed); var collapsed = cv[0];
    var id = useId();
    function toggle() { cv[1](!collapsed); if (props.onCollapsedChange) props.onCollapsedChange(!collapsed); }
    return h('aside', { className: cx('sk-sidebar', collapsed && 'is-collapsed', props.className), 'aria-label': props.label || 'Sidebar' },
      props.header ? h('div', { className: 'sk-sidebar__header' }, props.header) : null,
      h('div', { id: id + '-c', className: 'sk-sidebar__content' }, h(SidebarCtx.Provider, { value: { collapsed: collapsed } }, props.children)),
      h('div', { className: 'sk-sidebar__footer' }, props.footer,
        h('button', { type: 'button', className: 'sk-sidebar__collapse', 'aria-expanded': collapsed ? 'false' : 'true', 'aria-controls': id + '-c', onClick: toggle },
          h(Icon, { name: 'panel-left' }), h('span', { className: collapsed ? 'sk-sr' : undefined }, (collapsed ? 'Expand ' : 'Collapse ') + (props.collapseName || 'sidebar')))));
  }

  window.StateKit = { Button: Button, TextField: TextField, Checkbox: Checkbox, Toggle: Toggle, Badge: Badge, Alert: Alert, Tabs: Tabs, Card: Card, Icon: Icon, Select: Select, Combobox: Combobox, Modal: Modal, Table: Table, ButtonGroup: ButtonGroup,
    Divider: Divider, Container: Container, MediaObject: MediaObject, ListContainer: ListContainer, PageHeading: PageHeading, AppShell: AppShell, DropdownMenu: DropdownMenu, RadioGroup: RadioGroup, Textarea: Textarea, ActionPanel: ActionPanel, FormSection: FormSection, Avatar: Avatar, AvatarGroup: AvatarGroup, ListItem: ListItem, DataList: DataList, DescriptionList: DescriptionList, Feed: Feed, GridList: GridList, Stat: Stat, StatGroup: StatGroup, Calendar: Calendar, ProgressBar: ProgressBar, Steps: Steps, Notification: Notification, NotificationStack: NotificationStack, Drawer: Drawer, CommandPalette: CommandPalette, Breadcrumbs: Breadcrumbs, Pagination: Pagination, Navbar: Navbar, VerticalNav: VerticalNav, Sidebar: Sidebar };
})();
