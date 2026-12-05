const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// Run the real browser script against a small DOM model so motion preferences,
// filtered cards and keyboard focus can be checked without changing OS settings.
module.exports = () => {
  const source = fs.readFileSync(path.join(__dirname, '../public/premium.js'), 'utf8');
  function setup({reduced = false, supported = true} = {}) {
    const observers = [], animations = [];
    let preferenceChanged;
    const preference = {matches: reduced, addEventListener: (type, listener) => {preferenceChanged = listener;}};
    class Panel {
      constructor({top = 1000, hidden = false, focused = false, nested = false} = {}) {
        this.top = top; this.hidden = hidden; this.focused = focused;
        this.parentElement = {closest: () => nested ? {} : null};
      }
      getClientRects() {return this.hidden ? [] : [{}];}
      getBoundingClientRect() {return {top: this.top};}
      contains() {return this.focused;}
      animate(keyframes, options) {
        const listeners = {};
        const animation = {keyframes, options, cancelled: false,
          addEventListener: (type, listener) => {listeners[type] = listener;},
          cancel() {this.cancelled = true; listeners.cancel?.();}};
        animations.push(animation);
        return animation;
      }
    }
    const above = new Panel({top: 100}), below = new Panel(), jumped = new Panel();
    const filtered = new Panel({top: 0, hidden: true}), focused = new Panel({focused: true});
    const nested = new Panel({nested: true});
    const panels = [above, below, filtered, focused, nested, jumped];
    class Observer {
      constructor(callback, options) {this.callback = callback; this.options = options; this.targets = new Set(); observers.push(this);}
      observe(element) {this.targets.add(element);}
      unobserve(element) {this.targets.delete(element);}
      disconnect() {this.targets.clear();}
      enter(elements) {this.callback(elements.map(target => ({target, isIntersecting: true})));}
    }
    vm.runInNewContext(source, {
      window: {location: {pathname: '/hostinger'}, innerHeight: 800,
        matchMedia: () => preference, Element: Panel,
        IntersectionObserver: supported ? Observer : undefined},
      document: {activeElement: {}, querySelector: selector => selector === '#hosting-glass-page [data-page]:not([hidden])' ? {querySelectorAll: () => panels} : null}
    });
    return {above, below, filtered, focused, nested, jumped, observers, animations,
      setReduced(value) {preference.matches = value; preferenceChanged();}};
  }

  const page = setup();
  const observer = page.observers[0];
  assert.ok(!observer.targets.has(page.above), 'Keep the initial viewport static');
  assert.ok(!observer.targets.has(page.nested), 'Avoid animating nested panels twice');
  assert.ok(observer.targets.has(page.filtered), 'Cards hidden by a filter can enter later');
  assert.ok(Number.parseFloat(observer.options.rootMargin.split(/\s+/)[2]) > 0, 'Begin entrances before cards reach the viewport');
  page.filtered.hidden = false;
  page.filtered.top = 900;
  page.jumped.top = 200;
  observer.enter([page.below, page.filtered, page.focused, page.jumped]);
  assert.equal(page.animations.length, 2, 'Animate entering panels while keeping focused content still');
  assert.ok(!observer.targets.has(page.jumped), 'Do not fade cards already in the reading area after a fast scroll');
  assert.ok(!observer.targets.has(page.below), 'Stop observing a panel after its first entrance');
  observer.enter([page.below]);
  assert.equal(page.animations.length, 2, 'Scrolling back must not replay entrances');
  page.setReduced(true);
  assert.ok(page.animations.every(animation => animation.cancelled), 'Cancel active motion when the preference changes');
  assert.equal(observer.targets.size, 0, 'Disconnect scrolling observations for reduced motion');
  observer.enter([page.nested]);
  assert.equal(page.animations.length, 2, 'Ignore callbacks queued before reduced motion was enabled');
  page.setReduced(false);
  page.observers[1].enter([page.below]);
  assert.equal(page.animations.length, 2, 'Completed entrances must remain completed after changing preferences');
  assert.equal(setup({reduced: true}).observers.length, 0, 'Reduced motion must work on the first load');
  assert.equal(setup({supported: false}).observers.length, 0, 'Unsupported browsers keep the static page');
  console.log('Motion checks passed: static initial view, one-time entrances, filtered cards, keyboard focus, reduced motion and fallback.');
};
