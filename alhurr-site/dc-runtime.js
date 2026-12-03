/*
 * Alhurr site runtime — renders a design template (<template id="dc-tpl">)
 * with the page's Component class, using Preact (MIT, vendor/preact.min.js).
 * Template syntax: {{ path }} holes, <sc-for list as>, <sc-if value>.
 */
(function () {
  'use strict';
  var P = window.preact, h = P.h, Fragment = P.Fragment;

  var WHOLE = /^\{\{\s*([^}]+?)\s*\}\}$/;
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;

  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (path === 'null') return null;
    if (/^-?\d+(\.\d+)?$/.test(path)) return parseFloat(path);
    if (/^'.*'$|^".*"$/.test(path)) return path.slice(1, -1);
    var parts = path.split('.');
    var v = scope[parts[0]];
    for (var i = 1; i < parts.length; i++) v = v == null ? undefined : v[parts[i]];
    return v;
  }
  function interp(str, scope) {
    return str.replace(HOLE, function (_, p) { var v = lookup(p, scope); return v == null ? '' : String(v); });
  }

  // compile template DOM once into a light tree
  function compile(node) {
    if (node.nodeType === 3) {
      var t = node.nodeValue;
      return { k: 't', v: t, hole: t.indexOf('{{') >= 0 };
    }
    if (node.nodeType !== 1) return null;
    var tag = node.localName;
    var kids = [];
    var src = tag === 'template' ? node.content : node;
    for (var c = src.firstChild; c; c = c.nextSibling) { var cc = compile(c); if (cc) kids.push(cc); }
    if (tag === 'sc-for') return { k: 'for', list: node.getAttribute('list'), as: node.getAttribute('as') || 'item', kids: kids };
    if (tag === 'sc-if') return { k: 'if', value: node.getAttribute('value'), kids: kids };
    var attrs = [];
    for (var i = 0; i < node.attributes.length; i++) {
      var a = node.attributes[i];
      if (a.name.indexOf('hint-') === 0) continue;
      attrs.push([a.name, a.value, a.value.indexOf('{{') >= 0]);
    }
    return { k: 'e', tag: tag, attrs: attrs, kids: kids };
  }

  function attrValue(raw, scope) {
    var m = raw.match(WHOLE);
    if (m) return lookup(m[1], scope);
    return interp(raw, scope);
  }

  function build(n, scope) {
    if (n.k === 't') return n.hole ? interp(n.v, scope) : n.v;
    if (n.k === 'for') {
      var m = n.list.match(WHOLE);
      var list = m ? lookup(m[1], scope) : null;
      if (!Array.isArray(list)) return null;
      return list.map(function (item, i) {
        var s = Object.create(scope); s[n.as] = item; s.$index = i;
        return n.kids.map(function (k) { return build(k, s); });
      });
    }
    if (n.k === 'if') {
      var mv = n.value.match(WHOLE);
      var on = mv ? lookup(mv[1], scope) : !!n.value;
      return on ? n.kids.map(function (k) { return build(k, scope); }) : null;
    }
    var props = {};
    for (var i = 0; i < n.attrs.length; i++) {
      var a = n.attrs[i];
      var v = a[2] ? attrValue(a[1], scope) : a[1];
      if (v === undefined) continue;
      props[a[0]] = v;
    }
    var kids = n.kids.map(function (k) { return build(k, scope); });
    return h.apply(null, [n.tag, props].concat(kids));
  }

  var tree = null;
  function ensureTree() {
    if (tree) return tree;
    var tpl = document.getElementById('dc-tpl');
    var roots = [];
    for (var c = tpl.content.firstChild; c; c = c.nextSibling) { var cc = compile(c); if (cc && !(cc.k === 't' && !cc.v.trim())) roots.push(cc); }
    tree = roots;
    return tree;
  }

  window.DCLogic = class extends P.Component {
    render() {
      var vals = this.renderVals ? this.renderVals() || {} : {};
      var roots = ensureTree();
      return h.apply(null, [Fragment, null].concat(roots.map(function (r) { return build(r, vals); })));
    }
  };

  window.DCRuntime = {
    mount: function (Comp, defaults) {
      var props = {};
      Object.keys(defaults || {}).forEach(function (k) {
        if (k.charAt(0) !== '$' && defaults[k] && 'default' in defaults[k]) props[k] = defaults[k]['default'];
      });
      P.render(h(Comp, props), document.getElementById('app'));
    }
  };
})();
