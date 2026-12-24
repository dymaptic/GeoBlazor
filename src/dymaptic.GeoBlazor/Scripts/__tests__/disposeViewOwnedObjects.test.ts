import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import {describe, it} from 'node:test';
import {runInNewContext} from 'node:vm';

// Runs the real disposeMapComponent from geoBlazor.ts against doubles. A live view owns its map, and the map owns
// its basemap and ground: View.destroy() destroys the map, Map.destroy() destroys both, and the <arcgis-map> or
// <arcgis-scene> element destroys its view after Blazor removes it. Blazor often delivers the child <Map>'s
// dispose before the view's, so destroying the map there pulled it out from under a SceneView that was still
// initializing, and the view threw reading `map.ground.undergroundColor` and `map.loaded`.
const geoBlazor: string = readFileSync(new URL('../geoBlazor.ts', import.meta.url), 'utf8');

// Slices a top-level declaration from `source`, from its signature to the brace that closes its body.
function extract(source: string, signature: string): string {
    const start: number = source.indexOf(signature);
    assert.notEqual(start, -1, `${signature} is still declared`);

    let depth = 0;

    for (let i = source.indexOf('{', start + signature.length - 1); i < source.length; i++) {
        if (source[i] === '{') depth++;
        else if (source[i] === '}' && --depth === 0) return source.slice(start, i + 1).replace(/^export /, '');
    }

    throw new Error(`${signature} has no closing brace`);
}

function extractLine(source: string, prefix: string): string {
    const line: string | undefined = source.split(/\r?\n/).find(l => l.startsWith(prefix));
    assert.ok(line, `${prefix} is still declared`);

    return line.replace(/^export /, '');
}

function arcGisObject(name: string, destroyed: string[], extra: any = {}): any {
    return {
        declaredClass: `esri.${name}`,
        destroyed: false,
        destroy(): void {
            this.destroyed = true;
            destroyed.push(name);
        },
        ...extra
    };
}

function harness(): {context: any, destroyed: string[], view: any, map: any} {
    const destroyed: string[] = [];
    const basemap = arcGisObject('Basemap', destroyed);
    const ground = arcGisObject('Ground', destroyed);
    const layer = arcGisObject('layers.GraphicsLayer', destroyed);
    const map = arcGisObject('Map', destroyed, {basemap, ground, layers: [layer]});
    const view = arcGisObject('views.SceneView', destroyed, {map, ui: {remove(): void {}}});

    const refs: any = {
        'view-1': view,
        'map-1': map,
        'basemap-1': basemap,
        'ground-1': ground,
        'layer-1': layer
    };
    const context: any = {
        arcGisObjectRefs: refs,
        cancelWidgetBuild: (): void => {},
        markGeoBlazorTeardown: (): void => {},
        hasLiveReadbackHolders: (): boolean => false,
        unwindMapComponentRegistrations: (): void => {},
        removeMapComponentObserverAndInterceptor: (): void => {},
        disposeGraphic: (): void => {},
        hasValue: (value: any): boolean => value !== undefined && value !== null,
        lookupGeoBlazorId: (jsObject: any): string | null => {
            for (const [id, registered] of Object.entries(refs)) {
                if (registered === jsObject) return id;
            }
            return null;
        },
        resolveArcGisComponentElement: (): null => null
    };

    runInNewContext(stripTypeScriptTypes(`${extractLine(geoBlazor, 'export const layerBuildsInFlight')}
        ${extractLine(geoBlazor, 'export const cancelledLayerBuilds')}
        ${extract(geoBlazor, 'export function isOwnedByLiveView(')}
        ${extract(geoBlazor, 'export function destroySupersededMapPart(')}
        ${extract(geoBlazor, 'export function replaceMapPart(')}
        ${extract(geoBlazor, 'export async function disposeMapComponent(')}
        this.disposeMapComponent = disposeMapComponent;
        this.replaceMapPart = replaceMapPart;`), context);

    return {context, destroyed, view, map};
}

describe('disposeMapComponent and the objects a live view owns', () => {
    it('leaves the map of a live view to the view', async () => {
        const {context, destroyed, map} = harness();

        await context.disposeMapComponent('map-1', 'view-1');

        assert.deepEqual(destroyed, []);
        assert.equal(map.destroyed, false);
    });

    it('leaves the basemap and the ground of a live view\'s map to the view', async () => {
        const {context, destroyed} = harness();

        await context.disposeMapComponent('basemap-1', 'view-1');
        await context.disposeMapComponent('ground-1', 'view-1');

        assert.deepEqual(destroyed, []);
    });

    it('still drops the registry entry of a map it leaves alive', async () => {
        const {context} = harness();
        const unwound: string[] = [];
        context.unwindMapComponentRegistrations = (id: string): void => { unwound.push(id); };

        await context.disposeMapComponent('map-1', 'view-1');

        assert.deepEqual(unwound, ['map-1']);
    });

    it('destroys a map once its view is destroyed', async () => {
        const {context, destroyed, view} = harness();
        view.destroyed = true;

        await context.disposeMapComponent('map-1', 'view-1');

        assert.deepEqual(destroyed, ['Map']);
    });

    it('destroys a map whose view is no longer registered', async () => {
        const {context, destroyed} = harness();
        delete context.arcGisObjectRefs['view-1'];

        await context.disposeMapComponent('map-1', 'view-1');

        assert.deepEqual(destroyed, ['Map']);
    });

    it('destroys a map the live view no longer holds', async () => {
        const {context, destroyed, view} = harness();
        view.map = arcGisObject('Map', []);

        await context.disposeMapComponent('map-1', 'view-1');

        assert.deepEqual(destroyed, ['Map']);
    });

    it('still destroys a layer removed from a live view', async () => {
        const {context, destroyed} = harness();

        await context.disposeMapComponent('layer-1', 'view-1');

        assert.deepEqual(destroyed, ['layers.GraphicsLayer']);
    });

    it('destroys a superseded basemap and ground GeoBlazor no longer has registered', () => {
        const {context, destroyed} = harness();
        const oldBasemap = arcGisObject('Basemap', destroyed);
        const oldGround = arcGisObject('Ground', destroyed);
        const newBasemap = arcGisObject('Basemap', destroyed);
        const newGround = arcGisObject('Ground', destroyed);
        const map: any = {basemap: oldBasemap, ground: oldGround};

        context.replaceMapPart(map, 'basemap', newBasemap);
        context.replaceMapPart(map, 'ground', newGround);

        assert.deepEqual(destroyed, ['Basemap', 'Ground']);
        assert.equal(map.basemap, newBasemap);
        assert.equal(map.ground, newGround);
    });

    it('leaves a superseded part still registered to its C# object to that object\'s dispose', () => {
        const {context, destroyed} = harness();
        const oldBasemap = arcGisObject('Basemap', destroyed);
        const newBasemap = arcGisObject('Basemap', destroyed);
        context.arcGisObjectRefs['basemap-old'] = oldBasemap;
        const map: any = {basemap: oldBasemap};

        context.replaceMapPart(map, 'basemap', newBasemap);

        assert.deepEqual(destroyed, []);
        assert.equal(map.basemap, newBasemap);
        assert.equal(oldBasemap.destroyed, false);
    });

    it('does not destroy the replacement or a part already destroyed', () => {
        const {context, destroyed} = harness();
        const oldGround = arcGisObject('Ground', destroyed, {destroyed: true});
        const newGround = arcGisObject('Ground', destroyed);
        const map: any = {ground: oldGround};

        context.replaceMapPart(map, 'ground', newGround);
        context.replaceMapPart(map, 'ground', newGround);

        assert.deepEqual(destroyed, []);
        assert.equal(newGround.destroyed, false);
    });
});
