// Unit tests for one decision in the render path: whether a Blazor render that changes a declared view value is a
// navigation at all.
//
// A declared change the view cannot act on — a zoom on a `SceneView`, a numeric zoom the page stopped declaring, an
// elevation it stopped declaring — used to run inside `withProgrammaticNavigation`, which marks the view as changing
// and mutes its extent reports for the settle window even though nothing was assigned. The view then reported nothing
// while it looked like the code was moving it.
//
// `updateView` lives in `arcGisJsInterop.ts`, which imports the ArcGIS SDK at module load, so the real function is
// sliced out of the source and run in a sandbox with SDK doubles; the same pattern `mapRenderRoot.test.ts` uses.
// Only the view classes and `withProgrammaticNavigation` are doubled, and the latter records whether it was entered.

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { it } from 'node:test';
import { runInNewContext } from 'node:vm';
import {
    anyViewParameterChanged,
    rememberDeclaredViewParameters,
    takeDeclaredViewParameterChanges
} from '../declaredViewParameters.ts';

const source: string = readFileSync(new URL('../arcGisJsInterop.ts', import.meta.url), 'utf8');
const updateViewSource: string = source
    .slice(source.indexOf('export async function updateView('), source.indexOf('export function setExtent('))
    .replace('export ', '');

type Harness = {
    context: any;
    MapView: any;
    SceneView: any;
    Point: any;
    Camera: any;
    navigations: any[];
    projected: any[];
    hasProjectionLoad: () => boolean;
    releaseProjection: () => void;
};

function buildHarness(options: {deferProjectionLoad?: boolean} = {}): Harness {
    // The two views are unrelated classes, as they are in the SDK: a SceneView is not a MapView.
    class MapView {
        center: any = {latitude: 46, longitude: 2};
        zoom: number | null = 6;
        rotation: number = 0;
        extent: any = {xmin: 1};
        scale: number = 1;

        constructor(options: any = {}) {
            Object.assign(this, options);
        }
    }

    class SceneView {
        camera: any = null;
        extent: any = {xmin: 1};
        scale: number = 1;
        zoom: number | null = 6;

        constructor(options: any = {}) {
            Object.assign(this, options);
        }
    }

    class Point {
        [member: string]: any;

        constructor(options: any = {}) {
            Object.assign(this, options);
        }

        clone(): any {
            return new Point({...this});
        }
    }

    class Camera {
        [member: string]: any;

        constructor(options: any = {}) {
            Object.assign(this, options);
        }

        clone(): any {
            const copy = new Camera({
                position: null,
                tilt: this.tilt,
                heading: this.heading,
                fieldOfView: this.fieldOfView
            });
            copy.position = this.position?.clone?.() ?? this.position;

            return copy;
        }
    }

    const navigations: any[] = [];
    const projected: any[] = [];
    let releaseProjection: (() => void) | null = null;

    const context: any = {
        arcGisObjectRefs: {},
        MapView,
        SceneView,
        Point,
        Camera,
        hasValue: (value: any): boolean => value !== undefined && value !== null,
        withAwaitedProgrammaticNavigation: async (view: any, operation: () => Promise<any>): Promise<any> => {
            navigations.push(view);

            return await operation();
        },
        projectOperator: {
            isLoaded: (): boolean => !options.deferProjectionLoad,
            load: (): Promise<void> => {
                if (!options.deferProjectionLoad) {
                    return Promise.resolve();
                }

                return new Promise<void>(resolve => {
                    releaseProjection = resolve;
                });
            },
            execute: (point: any, spatialReference: any): any => {
                projected.push({point, spatialReference});

                return new Point({
                    x: point.longitude * 1000,
                    y: point.latitude * 1000,
                    z: point.z,
                    spatialReference
                });
            }
        },
        buildDotNetExtent: (extent: any): any => extent,
        buildDotNetPoint: (point: any): any => point,
        takeDeclaredViewParameterChanges,
        anyViewParameterChanged
    };

    runInNewContext(stripTypeScriptTypes(updateViewSource), context);

    return {
        context,
        MapView,
        SceneView,
        Point,
        Camera,
        navigations,
        projected,
        hasProjectionLoad: (): boolean => releaseProjection !== null,
        releaseProjection: (): void => releaseProjection?.()
    };
}

function register(harness: Harness, view: any): any {
    harness.context.arcGisObjectRefs['view-id'] = view;

    return view;
}

it('a declared zoom cannot move a SceneView, so that render is not a navigation', async () => {
    const harness = buildHarness();
    const view = register(harness, new harness.SceneView());
    rememberDeclaredViewParameters(view, {zoom: 6});

    const result = await harness.context.updateView({id: 'view-id', zoom: 8});

    assert.deepEqual(harness.navigations, [],
        'a SceneView has no zoom to assign, so the render assigned nothing and must not mute the view');
    assert.equal(result.zoom, 6, 'the render still reports the live view state back to .NET');
});

it('a zoom the page stopped declaring assigns nothing, so that render is not a navigation', async () => {
    const harness = buildHarness();
    const view = register(harness, new harness.MapView());
    rememberDeclaredViewParameters(view, {latitude: 46, longitude: 2, zoom: 6});

    const result = await harness.context.updateView({id: 'view-id', latitude: 46, longitude: 2, zoom: null});

    assert.deepEqual(harness.navigations, [],
        'a zoom of null is not a request to move the view, and muting its reports would be wrong');
    assert.equal(result.zoom, 6);
});

it('a declared zoom the live view already has is not a navigation', async () => {
    const harness = buildHarness();
    const view = register(harness, new harness.MapView({zoom: 6}));
    rememberDeclaredViewParameters(view, {zoom: 5});

    const result = await harness.context.updateView({id: 'view-id', zoom: 6});

    assert.deepEqual(harness.navigations, [], 'the assignment would change nothing, so it is not a navigation');
    assert.equal(result.zoom, 6);
});

it('a changed declared zoom is a navigation', async () => {
    const harness = buildHarness();
    const view = register(harness, new harness.MapView({zoom: 6}));
    rememberDeclaredViewParameters(view, {latitude: 46, longitude: 2, zoom: 6});

    await harness.context.updateView({id: 'view-id', latitude: 46, longitude: 2, zoom: 8});

    assert.deepEqual(harness.navigations, [view], 'the value is assigned, so the change is a navigation');
    assert.equal(view.zoom, 8);
});

it('a re-render that declares nothing new is not a navigation', async () => {
    const harness = buildHarness();
    const view = register(harness, new harness.MapView({zoom: 6}));
    rememberDeclaredViewParameters(view, {latitude: 46, longitude: 2, zoom: 6});

    await harness.context.updateView({id: 'view-id', latitude: 46, longitude: 2, zoom: 6});

    assert.deepEqual(harness.navigations, []);
});

it('a changed scene tilt is a navigation', async () => {
    const harness = buildHarness();
    const position = new harness.Point({latitude: 46, longitude: 2, z: 900});
    const camera = new harness.Camera({position, tilt: 45, heading: 12});
    const view = register(harness, new harness.SceneView({camera}));
    rememberDeclaredViewParameters(view, {latitude: 46, longitude: 2, tilt: 45, zIndex: 900});

    await harness.context.updateView({id: 'view-id', latitude: 46, longitude: 2, tilt: 50, zIndex: 900});

    assert.deepEqual(harness.navigations, [view]);
    assert.equal(view.camera.tilt, 50);
    assert.equal(view.camera.heading, 12, 'the heading a goTo gave the scene survives a tilt change');
});

it('an elevation the page stopped declaring assigns nothing, so that render is not a navigation', async () => {
    const harness = buildHarness();
    const position = new harness.Point({latitude: 46, longitude: 2, z: 900});
    const camera = new harness.Camera({position, tilt: 45});
    const view = register(harness, new harness.SceneView({camera}));
    rememberDeclaredViewParameters(view, {latitude: 46, longitude: 2, tilt: 45, zIndex: 900});

    await harness.context.updateView({id: 'view-id', latitude: 46, longitude: 2, tilt: 45, zIndex: null});

    assert.deepEqual(harness.navigations, [],
        'the camera is rebuilt from the live one, so a dropped elevation assigns nothing');
    assert.equal(view.camera.tilt, 45);
});

it('a scene with no camera and no declared position has nothing to assign', async () => {
    const harness = buildHarness();
    const view = register(harness, new harness.SceneView({camera: null}));
    rememberDeclaredViewParameters(view, {tilt: 45, zIndex: 900});

    await harness.context.updateView({id: 'view-id', tilt: 60, zIndex: 900});

    assert.deepEqual(harness.navigations, [],
        'a camera needs a declared position, so a tilt-only change cannot be applied');
});

it('a center change applies on a scene that declares no tilt', async () => {
    const harness = buildHarness();
    const position = new harness.Point({latitude: 46, longitude: 2, z: 900});
    const camera = new harness.Camera({position, tilt: 45});
    const view = register(harness, new harness.SceneView({camera}));
    rememberDeclaredViewParameters(view, {latitude: 46, longitude: 2});

    await harness.context.updateView({id: 'view-id', latitude: 51.2, longitude: 10.4});

    assert.deepEqual(harness.navigations, [view], 'a declared center is a request even when no tilt is declared');
    assert.equal(view.camera.position.latitude, 51.2);
    assert.equal(view.camera.tilt, 45, 'the tilt the camera already had is not the declaration to replace');
});

it('a center change keeps a tilt the page left alone', async () => {
    const harness = buildHarness();
    const position = new harness.Point({latitude: 46, longitude: 2, z: 900});
    // The user tilted the scene to 60 after the page declared 45.
    const camera = new harness.Camera({position, tilt: 60, heading: 12});
    const view = register(harness, new harness.SceneView({camera}));
    rememberDeclaredViewParameters(view, {latitude: 46, longitude: 2, tilt: 45, zIndex: 900});

    await harness.context.updateView({id: 'view-id', latitude: 51.2, longitude: 10.4, tilt: 45, zIndex: 900});

    assert.deepEqual(harness.navigations, [view]);
    assert.equal(view.camera.tilt, 60, 'an unchanged tilt declaration is not a request to put the tilt back');
    assert.equal(view.camera.heading, 12);
});

it('a center change keeps the live elevation when the page stopped declaring one', async () => {
    const harness = buildHarness();
    const position = new harness.Point({latitude: 46, longitude: 2, z: 900});
    const camera = new harness.Camera({position, tilt: 45});
    const view = register(harness, new harness.SceneView({camera}));
    rememberDeclaredViewParameters(view, {latitude: 46, longitude: 2, tilt: 45, zIndex: 900});

    await harness.context.updateView({id: 'view-id', latitude: 51.2, longitude: 10.4, tilt: 45, zIndex: null});

    assert.equal(view.camera.position.z, 900, 'a dropped elevation must not clear the live one');
});

it('an elevation change on a projected position keeps its spatial reference', async () => {
    const harness = buildHarness();
    const spatialReference = {wkid: 102100};
    const position = new harness.Point({x: 2500000, y: 6500000, z: 900, spatialReference});
    const camera = new harness.Camera({position, tilt: 45});
    const view = register(harness, new harness.SceneView({camera}));
    rememberDeclaredViewParameters(view, {zIndex: 900});

    await harness.context.updateView({id: 'view-id', tilt: 45, zIndex: 950});

    assert.deepEqual(harness.navigations, [view]);
    assert.equal(view.camera.position.z, 950);
    assert.equal(view.camera.position.spatialReference, spatialReference,
        'the cloned position keeps the camera in its projected spatial reference');
});

it('a scene with no camera builds one from the declared position', async () => {
    const harness = buildHarness();
    const view = register(harness, new harness.SceneView({camera: null}));
    rememberDeclaredViewParameters(view, {latitude: 46, longitude: 2, tilt: 45, zIndex: 900});

    await harness.context.updateView({id: 'view-id', latitude: 51.2, longitude: 10.4, tilt: 45, zIndex: 900});

    assert.deepEqual(harness.navigations, [view]);
    assert.equal(view.camera.position.latitude, 51.2);
    assert.equal(view.camera.tilt, 45);
});

it('a center change on a projected scene camera projects the declared center into the camera spatial reference', async () => {
    const harness = buildHarness();
    const spatialReference = {wkid: 102003, isGeographic: false, isWebMercator: false};
    const position = new harness.Point({x: 100, y: 200, z: 900, spatialReference});
    const camera = new harness.Camera({position, tilt: 45});
    const view = register(harness, new harness.SceneView({camera}));
    rememberDeclaredViewParameters(view, {latitude: 46, longitude: 2});

    await harness.context.updateView({id: 'view-id', latitude: 51.2, longitude: 10.4});

    assert.deepEqual(harness.navigations, [view]);
    assert.equal(harness.projected.length, 1, 'the projected camera requires a projection of the declared center');
    assert.equal(harness.projected[0].point.latitude, 51.2);
    assert.equal(harness.projected[0].point.longitude, 10.4);
    assert.equal(harness.projected[0].spatialReference, spatialReference);
    assert.equal(view.camera.position.spatialReference, spatialReference);
    assert.equal(view.camera.position.x, 10400);
    assert.equal(view.camera.position.y, 51200);
    assert.equal(view.camera.tilt, 45);
});

it('a center change on a scene with no camera projects into the view spatial reference', async () => {
    const harness = buildHarness();
    const spatialReference = {wkid: 102003, isGeographic: false, isWebMercator: false};
    const view = register(harness, new harness.SceneView({camera: null, spatialReference}));
    rememberDeclaredViewParameters(view, {latitude: 46, longitude: 2, tilt: 45});

    await harness.context.updateView({id: 'view-id', latitude: 51.2, longitude: 10.4, tilt: 45});

    assert.deepEqual(harness.navigations, [view]);
    assert.equal(harness.projected.length, 1);
    assert.equal(view.camera.position.spatialReference, spatialReference);
    assert.equal(view.camera.position.x, 10400);
    assert.equal(view.camera.position.y, 51200);
});

it('a camera change made while the projection loads is kept', async () => {
    const harness = buildHarness({deferProjectionLoad: true});
    const spatialReference = {wkid: 102003, isGeographic: false, isWebMercator: false};
    const position = new harness.Point({x: 100, y: 200, z: 900, spatialReference});
    const camera = new harness.Camera({position, tilt: 45, heading: 12});
    const view = register(harness, new harness.SceneView({camera}));
    rememberDeclaredViewParameters(view, {latitude: 46, longitude: 2});

    const pending = harness.context.updateView({id: 'view-id', latitude: 51.2, longitude: 10.4});
    while (!harness.hasProjectionLoad()) {
        await Promise.resolve();
    }

    view.camera = new harness.Camera({
        position: new harness.Point({x: 500, y: 600, z: 900, spatialReference}),
        tilt: 60,
        heading: 33
    });
    harness.releaseProjection();
    await pending;

    assert.equal(view.camera.position.x, 10400, 'the declared center still applies');
    assert.equal(view.camera.position.y, 51200);
    assert.equal(view.camera.heading, 33, 'a heading changed during projection load is not reverted');
    assert.equal(view.camera.tilt, 60, 'a tilt changed during projection load is not reverted');
});
