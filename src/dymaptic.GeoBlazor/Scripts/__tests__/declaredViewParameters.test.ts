// Unit tests for the per-view memory of declared view parameters. No ArcGIS SDK and no browser: the module takes any
// object as the view key, so a plain object stands in for a MapView or SceneView.
//
// Runs under `npm test` with the other Scripts tests (Node 24 strips the type annotations itself).
//
// The first test is the regression guard for the "Group Layers" sample: a page re-render hands MapView a freshly
// constructed Point for Center, and the render must not be read as a request to move the view back to it.

import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
    anyViewParameterChanged,
    rememberDeclaredViewParameters,
    takeDeclaredViewParameterChanges
} from '../declaredViewParameters.ts';

test('a re-render that re-sends the same declared values changes nothing', () => {
    const view = {};
    rememberDeclaredViewParameters(view, { latitude: 46, longitude: 2, zoom: 6 });

    // A fresh payload object with equal values: what a re-render produces when the page builds a new Point.
    const first = takeDeclaredViewParameterChanges(view, { latitude: 46, longitude: 2, zoom: 6 });
    assert.equal(anyViewParameterChanged(first), false,
        'unchanged declared values must not be applied again, or a goTo would be undone by the next render');

    const second = takeDeclaredViewParameterChanges(view, { latitude: 46, longitude: 2, zoom: 6 });
    assert.equal(anyViewParameterChanged(second), false, 'and it stays unchanged however many renders follow');
});

test('the build recording the declared values keeps the first render after it from applying them again', () => {
    // This is what the build does once it has given the view the page's declared values. The first render that
    // follows must not read them as new, or a goTo made before that render — from OnViewRendered, for instance —
    // would be undone.
    const view = {};
    rememberDeclaredViewParameters(view, { latitude: 46, longitude: 2, zoom: 6 });

    assert.equal(anyViewParameterChanged(
        takeDeclaredViewParameterChanges(view, { latitude: 46, longitude: 2, zoom: 6 })), false);
});

test('a view with no memory takes everything it is told', () => {
    const view = {};

    const first = takeDeclaredViewParameterChanges(view, { latitude: 46, longitude: 2, zoom: 6 });

    assert.equal(first.center, true);
    assert.equal(first.zoom, true);
});

test('a changed declared center is reported as a center change only', () => {
    const view = {};
    rememberDeclaredViewParameters(view, { latitude: 46, longitude: 2, zoom: 6 });

    const moved = takeDeclaredViewParameterChanges(view, { latitude: 51.2, longitude: 10.4, zoom: 6 });

    assert.equal(moved.center, true);
    assert.equal(moved.zoom, false, 'an unchanged zoom is not a request');
    assert.equal(moved.rotation, false);
    assert.equal(anyViewParameterChanged(moved), true);
});

test('a changed longitude alone still counts as a center change', () => {
    const view = {};
    rememberDeclaredViewParameters(view, { latitude: 46, longitude: 2 });

    const moved = takeDeclaredViewParameterChanges(view, { latitude: 46, longitude: 4 });

    assert.equal(moved.center, true, 'latitude and longitude describe one point, so either one moves it');
});

test('a changed declared zoom is reported as a zoom change only', () => {
    const view = {};
    rememberDeclaredViewParameters(view, { latitude: 46, longitude: 2, zoom: 6 });

    const zoomed = takeDeclaredViewParameterChanges(view, { latitude: 46, longitude: 2, zoom: 8 });

    assert.equal(zoomed.zoom, true);
    assert.equal(zoomed.center, false);
});

test('a changed rotation is applied on its own, without a center or zoom change', () => {
    const view = {};
    rememberDeclaredViewParameters(view, { rotation: 0 });

    assert.equal(takeDeclaredViewParameterChanges(view, { rotation: 45 }).rotation, true);
    assert.equal(takeDeclaredViewParameterChanges(view, { rotation: 45 }).rotation, false);
});

test('a SceneView camera change is reported for center, tilt, or elevation', () => {
    const view = {};
    rememberDeclaredViewParameters(view, { latitude: 46, longitude: 2, tilt: 0, zIndex: 1000 });

    assert.equal(takeDeclaredViewParameterChanges(view, { latitude: 47, longitude: 2, tilt: 0, zIndex: 1000 }).center,
        true);
    assert.equal(takeDeclaredViewParameterChanges(view, { latitude: 47, longitude: 2, tilt: 30, zIndex: 1000 }).tilt,
        true);
    assert.equal(takeDeclaredViewParameterChanges(view, { latitude: 47, longitude: 2, tilt: 30, zIndex: 2000 }).zIndex,
        true);
    assert.equal(anyViewParameterChanged(
        takeDeclaredViewParameterChanges(view, { latitude: 47, longitude: 2, tilt: 30, zIndex: 2000 })), false);
});

test('each view keeps its own memory', () => {
    const first = {};
    const second = {};

    rememberDeclaredViewParameters(first, { latitude: 46, longitude: 2, zoom: 6 });

    // The second view has never been told anything, so it takes the same values the first one already has.
    assert.equal(anyViewParameterChanged(
        takeDeclaredViewParameterChanges(second, { latitude: 46, longitude: 2, zoom: 6 })), true);

    // And the first is still settled: a render of one map must not make another map re-apply its markup.
    assert.equal(anyViewParameterChanged(
        takeDeclaredViewParameterChanges(first, { latitude: 46, longitude: 2, zoom: 6 })), false);
});

test('a value the page stops declaring is a change, and declaring it again is a change back', () => {
    const view = {};
    rememberDeclaredViewParameters(view, { latitude: 46, longitude: 2, zoom: 6 });

    assert.equal(takeDeclaredViewParameterChanges(view, { latitude: 46, longitude: 2, zoom: null }).zoom, true,
        'the page stopped declaring a zoom');
    assert.equal(takeDeclaredViewParameterChanges(view, { latitude: 46, longitude: 2, zoom: 6 }).zoom, true,
        'and declaring it again is a new request');
});

test('an absent key and a null key describe the same thing', () => {
    const view = {};
    rememberDeclaredViewParameters(view, { latitude: 46, longitude: 2 });

    // C# sends null for a value the page does not declare, and a payload may also leave the key out.
    assert.equal(anyViewParameterChanged(
        takeDeclaredViewParameterChanges(view, { latitude: 46, longitude: 2, zoom: null })), false);
    assert.equal(anyViewParameterChanged(
        takeDeclaredViewParameterChanges(view, { latitude: 46, longitude: 2 })), false);
});
