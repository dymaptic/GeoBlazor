import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {stripTypeScriptTypes} from 'node:module';
import {describe, it} from 'node:test';
import {runInNewContext} from 'node:vm';
import {
    isGeneratedObjectLive,
    isGeneratedObjectLivenessError,
    isWidgetElementLive,
    registerWidgetElementLiveness
} from '../widgetElementLiveness.ts';

// The generated Editor and FeatureForm builders look up an element, await imports for nested properties and wrapper
// classes, then write properties and register the wrapper. Removing the widget during one of those awaits destroys
// the element, and the next touch threw "Cannot set properties of undefined (setting 'A')". These tests run the real
// generated functions over an element that throws on any ArcGIS property touch after it is destroyed.

function generatedFunction(file: string, name: string): string {
    const source: string = readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
    const start: number = source.indexOf(`export async function ${name}(`);
    assert.notEqual(start, -1, `${file} has no ${name}`);

    let depth: number = 0;

    for (let i: number = source.indexOf('{', start); i < source.length; i++) {
        if (source[i] === '{') {
            depth++;
        } else if (source[i] === '}' && --depth === 0) {
            return source.slice(start, i + 1);
        }
    }

    throw new Error(`${file} has no closing brace for ${name}`);
}

function makeWidgetElement(properties: Record<string, any> = {}, options: {accessorLifecycle?: number} = {}) {
    const state = {
        connected: true,
        destroyed: false,
        lifecycle: options.accessorLifecycle,
        writes: [] as string[],
        touchesAfterDestroy: [] as string[]
    };
    const base: any = {
        id: 'widget-component-widget-1',
        ...properties,
        get isConnected(): boolean {
            return state.connected;
        },
        get destroyed(): boolean {
            return state.destroyed;
        },
        get manager(): {destroyed: boolean} {
            return {destroyed: state.destroyed};
        },
        addEventListener(): void {},
        removeEventListener(): void {}
    };

    if (options.accessorLifecycle !== undefined) {
        base.__accessor__ = {lifecycle: options.accessorLifecycle};
    }
    const element: any = new Proxy(base, {
        get(target: any, property: string | symbol, receiver: any): any {
            // The liveness helper itself must be able to read these even after ArcGIS destroyed the element.
            if (property === 'isConnected' || property === 'destroyed' || property === 'manager'
                || property === 'addEventListener' || property === 'removeEventListener') {
                return Reflect.get(target, property, receiver);
            }

            if (state.destroyed) {
                state.touchesAfterDestroy.push(`read ${String(property)}`);
                throw new TypeError(`Cannot read properties of undefined (reading '${String(property)}')`);
            }

            return Reflect.get(target, property, receiver);
        },
        set(target: any, property: string | symbol, value: any, receiver: any): boolean {
            if (state.destroyed) {
                state.touchesAfterDestroy.push(`set ${String(property)}`);
                throw new TypeError(`Cannot set properties of undefined (setting '${String(property)}')`);
            }

            state.writes.push(String(property));
            return Reflect.set(target, property, value, receiver);
        }
    });

    return {
        element,
        state,
        destroy(): void {
            state.connected = false;
            state.destroyed = true;

            if (state.lifecycle !== undefined) {
                state.lifecycle = 4;
                base.__accessor__.lifecycle = 4;
            }
        }
    };
}

interface BuilderOptions {
    file: string;
    name: string;
    dotNetObject?: any;
    elementProperties?: Record<string, any>;
    accessorLifecycle?: number;
    loadModule: (path: string) => Promise<any>;
    requestAnimationFrame?: (callback: () => Promise<void>) => void;
    buildStream?: () => void;
    extra?: Record<string, any>;
}

function loadGeneratedBuilder(options: BuilderOptions) {
    const body: string = generatedFunction(options.file, options.name)
        .replace('export async function', 'async function')
        .replace(/await import\('([^']+)'\)/g, (_match: string, path: string): string =>
            `await loadModule('${path}')`);
    const fixture = makeWidgetElement(options.elementProperties, {accessorLifecycle: options.accessorLifecycle});
    const errors: string[] = [];
    const debugLogs: string[] = [];
    let rafCallback: (() => Promise<void>) | null = null;
    const context: any = {
        hasValue: (value: unknown): boolean => value !== undefined && value !== null,
        isWidgetElementLive,
        isGeneratedObjectLive,
        isGeneratedObjectLivenessError,
        registerWidgetElementLiveness,
        loadMapComponent: async (): Promise<void> => {},
        loadModule: options.loadModule,
        document: {
            getElementById: (): any => fixture.element,
            createElement: (): any => fixture.element
        },
        requestAnimationFrame: (callback: () => Promise<void>): void => {
            rafCallback = callback;
            options.requestAnimationFrame?.(callback);
        },
        jsObjectRefs: {},
        arcGisObjectRefs: {},
        resolveGraphicsLayerId: (): null => null,
        waitForGraphicsSync: async (): Promise<void> => {},
        buildSerializedEventArgument: (value: unknown): unknown => value,
        generateSerializableJson: (value: unknown): unknown => value,
        removeCircularReferences: (value: unknown): unknown => value,
        resolveGeoBlazorId: async (): Promise<null> => null,
        buildJsStreamReference: (value: unknown): unknown => {
            options.buildStream?.();
            return {stream: value};
        },
        DotNet: {createJSObjectReference: (value: unknown): object => ({ref: value})},
        console: {
            error: (...args: unknown[]): void => { errors.push(args.map(String).join(' ')); },
            debug: (...args: unknown[]): void => { debugLogs.push(args.map(String).join(' ')); }
        },
        ...options.extra
    };
    const callback = runInNewContext(stripTypeScriptTypes(`(${body})`), context) as
        (dotNetObject: any, layerId: string | null, viewId: string | null) => Promise<any>;

    return {
        fixture,
        errors,
        debugLogs,
        run: (dotNetObject: any = options.dotNetObject): Promise<any> => callback(dotNetObject, null, null),
        runRaf: async (): Promise<void> => {
            assert.ok(rafCallback, 'the builder did not schedule its readback');
            await rafCallback();
        }
    };
}

function makeWrapperClass(onConstructed: () => void): any {
    return class Wrapper {
        element: any;

        constructor(element: any) {
            onConstructed();
            this.element = element;
        }
    };
}

describe('generated widget builders stop after an await when the element is destroyed', () => {
    it('aborts after the Editor phase-1 import before writing a property', async () => {
        const builder = loadGeneratedBuilder({
            file: 'editorWidget.gb.ts',
            name: 'buildJsEditorWidgetGenerated',
            loadModule: async (path: string): Promise<any> => {
                if (path === './editorViewModel') {
                    builder.fixture.destroy();
                    return {buildJsEditorViewModel: async (): Promise<object> => ({id: 'vm-1'})};
                }

                throw new Error(`unexpected import ${path}`);
            }
        });

        const result = await builder.run({id: 'widget-1', viewModel: {id: 'vm-1'}});

        assert.equal(result, null);
        assert.deepEqual(builder.fixture.state.writes, []);
        assert.deepEqual(builder.fixture.state.touchesAfterDestroy, []);
        assert.deepEqual(builder.errors, []);
    });

    it('aborts after the FeatureForm phase-1 import before writing a property', async () => {
        const builder = loadGeneratedBuilder({
            file: 'featureFormWidget.gb.ts',
            name: 'buildJsFeatureFormWidgetGenerated',
            loadModule: async (path: string): Promise<any> => {
                if (path === './formTemplate') {
                    builder.fixture.destroy();
                    return {buildJsFormTemplate: async (): Promise<object> => ({id: 'template-1'})};
                }

                throw new Error(`unexpected import ${path}`);
            }
        });

        const result = await builder.run({id: 'widget-1', formTemplate: {id: 'template-1'}});

        assert.equal(result, null);
        assert.deepEqual(builder.fixture.state.writes, []);
        assert.deepEqual(builder.fixture.state.touchesAfterDestroy, []);
        assert.deepEqual(builder.errors, []);
    });

    for (const widget of [
        {file: 'editorWidget.gb.ts', name: 'buildJsEditorWidgetGenerated', wrapperPath: './editorWidget'},
        {file: 'featureFormWidget.gb.ts', name: 'buildJsFeatureFormWidgetGenerated',
            wrapperPath: './featureFormWidget'}
    ]) {
        it(`aborts after the ${widget.name} wrapper import before constructing the wrapper`, async () => {
            let wrapperConstructions = 0;
            const builder = loadGeneratedBuilder({
                file: widget.file,
                name: widget.name,
                loadModule: async (path: string): Promise<any> => {
                    if (path === widget.wrapperPath) {
                        builder.fixture.destroy();
                        return {default: makeWrapperClass(() => { wrapperConstructions++; })};
                    }

                    throw new Error(`unexpected import ${path}`);
                }
            });

            const result = await builder.run({id: 'widget-1'});

            assert.equal(result, null);
            assert.equal(wrapperConstructions, 0, 'the wrapper was built over a destroyed element');
            assert.deepEqual(builder.fixture.state.writes, []);
            assert.deepEqual(builder.fixture.state.touchesAfterDestroy, []);
            assert.deepEqual(builder.errors, []);
        });
    }

    for (const widget of [
        {
            file: 'editorWidget.gb.ts',
            name: 'buildJsEditorWidgetGenerated',
            wrapperPath: './editorWidget',
            readbackName: 'buildDotNetEditorWidget'
        },
        {
            file: 'featureFormWidget.gb.ts',
            name: 'buildJsFeatureFormWidgetGenerated',
            wrapperPath: './featureFormWidget',
            readbackName: 'buildDotNetFeatureFormWidget'
        }
    ]) {
        it(`skips the ${widget.name} readback when the wrapper import destroys the element`, async () => {
            let wrapperImports = 0;
            let readbackCalls = 0;
            let rafCallbacks = 0;
            const builder = loadGeneratedBuilder({
                file: widget.file,
                name: widget.name,
                requestAnimationFrame: () => { rafCallbacks++; },
                loadModule: async (path: string): Promise<any> => {
                    if (path !== widget.wrapperPath) {
                        throw new Error(`unexpected import ${path}`);
                    }

                    if (wrapperImports++ === 0) {
                        return {default: makeWrapperClass(() => {})};
                    }

                    // The readback import inside requestAnimationFrame.
                    builder.fixture.destroy();
                    return {[widget.readbackName]: async (): Promise<object> => {
                        readbackCalls++;
                        return {id: 'widget-1'};
                    }};
                }
            });

            const result = await builder.run({id: 'widget-1'});
            assert.notEqual(result, null, 'the live build should register its wrapper');
            assert.equal(rafCallbacks, 1, 'requestAnimationFrame is called at the end of the build');
            await builder.runRaf();

            assert.equal(readbackCalls, 0, 'the destroyed element was read back');
            assert.deepEqual(builder.fixture.state.writes, []);
            assert.deepEqual(builder.fixture.state.touchesAfterDestroy, []);
            assert.deepEqual(builder.errors, []);
        });

        it(`skips the ${widget.name} stream readback when the element dies during the readback`, async () => {
            let wrapperImports = 0;
            let readbackCalls = 0;
            let streamCalls = 0;
            const invocations: string[] = [];
            const builder = loadGeneratedBuilder({
                file: widget.file,
                name: widget.name,
                buildStream: () => { streamCalls++; },
                loadModule: async (path: string): Promise<any> => {
                    if (path !== widget.wrapperPath) {
                        throw new Error(`unexpected import ${path}`);
                    }

                    if (wrapperImports++ === 0) {
                        return {default: makeWrapperClass(() => {})};
                    }

                    return {[widget.readbackName]: async (): Promise<object> => {
                        readbackCalls++;
                        builder.fixture.destroy();
                        return {id: 'widget-1'};
                    }};
                }
            });

            await builder.run({
                id: 'widget-1',
                dotNetComponentReference: {
                    invokeMethodAsync: async (method: string): Promise<void> => { invocations.push(method); }
                }
            });
            await builder.runRaf();

            assert.equal(readbackCalls, 1);
            assert.equal(streamCalls, 0, 'the destroyed element was sent back to .NET');
            assert.deepEqual(invocations, []);
            assert.deepEqual(builder.fixture.state.touchesAfterDestroy, []);
            assert.deepEqual(builder.errors, []);
        });
    }

    it('aborts the .NET FeatureForm readback after an import destroys the element', async () => {
        let readCalls = 0;
        const builder = loadGeneratedBuilder({
            file: 'featureFormWidget.gb.ts',
            name: 'buildDotNetFeatureFormWidgetGenerated',
            elementProperties: {formTemplate: {id: 'template-1'}},
            loadModule: async (path: string): Promise<any> => {
                if (path === './formTemplate') {
                    builder.fixture.destroy();
                    return {buildDotNetFormTemplate: async (): Promise<object> => {
                        readCalls++;
                        return {id: 'template-1'};
                    }};
                }

                throw new Error(`unexpected import ${path}`);
            }
        });

        const result = await builder.run(builder.fixture.element);

        assert.equal(result, null);
        assert.equal(readCalls, 0, 'the destroyed element was read back');
        assert.deepEqual(builder.fixture.state.touchesAfterDestroy, []);
    });
});

const handMaintainedWidgets = [
    {
        file: 'basemapGalleryItemWidget.gb.ts',
        jsName: 'buildJsBasemapGalleryItemWidgetGenerated',
        dotNetName: 'buildDotNetBasemapGalleryItemWidgetGenerated',
        wrapperPath: './basemapGalleryItemWidget'
    },
    {
        file: 'measurementContentWidget.gb.ts',
        jsName: 'buildJsMeasurementContentWidgetGenerated',
        dotNetName: 'buildDotNetMeasurementContentWidgetGenerated',
        wrapperPath: './measurementContentWidget'
    },
    {
        file: 'versionManagementServiceItemWidget.gb.ts',
        jsName: 'buildJsVersionManagementServiceItemWidgetGenerated',
        dotNetName: 'buildDotNetVersionManagementServiceItemWidgetGenerated',
        wrapperPath: './versionManagementServiceItemWidget'
    },
    {
        file: 'versionManagementVersionListWidget.gb.ts',
        jsName: 'buildJsVersionManagementVersionListWidgetGenerated',
        dotNetName: 'buildDotNetVersionManagementVersionListWidgetGenerated',
        wrapperPath: './versionManagementVersionListWidget'
    },
    {
        file: 'versionManagementVersionPropertiesWidget.gb.ts',
        jsName: 'buildJsVersionManagementVersionPropertiesWidgetGenerated',
        dotNetName: 'buildDotNetVersionManagementVersionPropertiesWidgetGenerated',
        wrapperPath: './versionManagementVersionPropertiesWidget'
    }
];

describe('hand-maintained widget builders stop after an await when the element is destroyed', () => {
    it('keeps the hand-maintained header and liveness checks in both builders', () => {
        for (const widget of handMaintainedWidgets) {
            const source: string = readFileSync(new URL(`../${widget.file}`, import.meta.url), 'utf8');
            const headerLines: string[] = source.split('\n').slice(0, 5);
            assert.match(source,
                /^\/\/ Hand-maintained: @arcgis\/map-components 5\.1\.17 ships no type declaration/);
            assert.ok(headerLines.some((line: string): boolean =>
                line.includes('File auto-generated by dymaptic tooling')),
            `${widget.file} lost its generated-ownership marker`);
            assert.ok(source.includes(
                "import { isGeneratedObjectLivenessError, isWidgetElementLive } from './widgetElementLiveness';"),
            `${widget.file} does not import the liveness helpers`);
            const jsBody: string = generatedFunction(widget.file, widget.jsName);
            const dotNetBody: string = generatedFunction(widget.file, widget.dotNetName);
            assert.ok(jsBody.split('isWidgetElementLive(').length >= 3,
                `${widget.jsName} is missing a liveness check`);
            assert.ok(dotNetBody.split('isWidgetElementLive(').length >= 2,
                `${widget.dotNetName} is missing a liveness check`);
            const noObjectCheck = jsBody.indexOf('if (!dnInstantiatedObject)');
            const jsObjectReference = jsBody.indexOf('DotNet.createJSObjectReference(');
            assert.ok(noObjectCheck >= 0 && noObjectCheck < jsObjectReference,
                `${widget.jsName} creates a .NET reference for a null readback`);
            const livenessCatch = jsBody.indexOf('if (isGeneratedObjectLivenessError(e))');
            assert.ok(livenessCatch >= 0, `${widget.jsName} does not suppress the liveness error`);
            assert.ok(jsBody.indexOf('console.debug(', livenessCatch) >= 0,
                `${widget.jsName} drops a suppressed liveness error silently`);
        }
    });

    for (const widget of handMaintainedWidgets) {
        it(`suppresses and logs a liveness error in ${widget.jsName}`, async () => {
            let wrapperImports = 0;
            const readbackName: string = widget.dotNetName.replace(/Generated$/, '');
            const builder = loadGeneratedBuilder({
                file: widget.file,
                name: widget.jsName,
                loadModule: async (path: string): Promise<any> => {
                    if (path !== widget.wrapperPath) {
                        throw new Error(`unexpected import ${path}`);
                    }

                    if (wrapperImports++ === 0) {
                        return {default: makeWrapperClass(() => {})};
                    }

                    return {[readbackName]: async (): Promise<object> => {
                        throw new TypeError("Cannot set properties of undefined (setting 'A')");
                    }};
                }
            });

            await builder.run({id: 'widget-1'});
            await builder.runRaf();

            assert.deepEqual(builder.errors, [],
                `${widget.jsName} reported a torn-down readback as an error`);
            assert.ok(builder.debugLogs.some((line: string): boolean => line.includes('destroyed')),
                `${widget.jsName} did not log the suppressed liveness error at debug level`);
        });

        it(`does not create a .NET reference when ${widget.jsName} readback returns null`, async () => {
            let wrapperImports = 0;
            let references = 0;
            let invocations = 0;
            const readbackName: string = widget.dotNetName.replace(/Generated$/, '');
            const builder = loadGeneratedBuilder({
                file: widget.file,
                name: widget.jsName,
                loadModule: async (path: string): Promise<any> => {
                    if (path !== widget.wrapperPath) {
                        throw new Error(`unexpected import ${path}`);
                    }

                    if (wrapperImports++ === 0) {
                        return {default: makeWrapperClass(() => {})};
                    }

                    return {[readbackName]: async (): Promise<null> => null};
                },
                extra: {
                    DotNet: {createJSObjectReference: (value: unknown): object => {
                        references++;
                        return {ref: value};
                    }},
                    dotNetObject: {
                        id: 'widget-1',
                        dotNetComponentReference: {
                            invokeMethodAsync: async (): Promise<void> => { invocations++; }
                        }
                    }
                }
            });

            await builder.run({id: 'widget-1', dotNetComponentReference: {
                invokeMethodAsync: async (): Promise<void> => { invocations++; }
            }});
            await builder.runRaf();

            assert.equal(references, 0, `${widget.jsName} created a reference for a null readback`);
            assert.equal(invocations, 0, `${widget.jsName} invoked OnJsComponentCreated for a null readback`);
            assert.deepEqual(builder.errors, []);
        });
    }

    for (const widget of handMaintainedWidgets) {
        it(`aborts ${widget.jsName} after its wrapper import destroys the element`, async () => {
            let wrapperConstructions = 0;
            const builder = loadGeneratedBuilder({
                file: widget.file,
                name: widget.jsName,
                loadModule: async (path: string): Promise<any> => {
                    if (path === widget.wrapperPath) {
                        builder.fixture.destroy();
                        return {default: makeWrapperClass(() => { wrapperConstructions++; })};
                    }

                    throw new Error(`unexpected import ${path}`);
                }
            });

            const result = await builder.run({id: 'widget-1'});

            assert.equal(result, null);
            assert.equal(wrapperConstructions, 0, 'the wrapper was built over a destroyed element');
            assert.deepEqual(builder.fixture.state.writes, []);
            assert.deepEqual(builder.fixture.state.touchesAfterDestroy, []);
            assert.deepEqual(builder.errors, []);
        });
    }

    it('aborts the basemap gallery item builder when a nested property import destroys the element', async () => {
        const builder = loadGeneratedBuilder({
            file: 'basemapGalleryItemWidget.gb.ts',
            name: 'buildJsBasemapGalleryItemWidgetGenerated',
            loadModule: async (path: string): Promise<any> => {
                if (path === './basemapGalleryItemItem') {
                    builder.fixture.destroy();
                    return {buildJsBasemapGalleryItemItem: async (): Promise<object> => ({id: 'item-1'})};
                }

                throw new Error(`unexpected import ${path}`);
            }
        });

        const result = await builder.run({id: 'widget-1', item: {id: 'item-1'}});

        assert.equal(result, null);
        assert.deepEqual(builder.fixture.state.writes, []);
        assert.deepEqual(builder.fixture.state.touchesAfterDestroy, []);
        assert.deepEqual(builder.errors, []);
    });
});


describe('generated buildDotNet builders stop when the object is destroyed during an await', () => {
    it('stops the Editor view model builder after a nested import destroys it', async () => {
        let readCalls = 0;
        const builder = loadGeneratedBuilder({
            file: 'editorViewModel.gb.ts',
            name: 'buildDotNetEditorViewModelGenerated',
            accessorLifecycle: 2,
            elementProperties: {activeWorkflow: {id: 'workflow-1'}, failures: [{name: 'failure'}]},
            loadModule: async (path: string): Promise<any> => {
                if (path === './workflow') {
                    builder.fixture.destroy();
                    return {buildDotNetWorkflow: async (): Promise<object> => {
                        readCalls++;
                        return {id: 'workflow-1'};
                    }};
                }

                throw new Error(`unexpected import ${path}`);
            }
        });

        const result = await builder.run(builder.fixture.element);

        assert.equal(result, null);
        assert.equal(readCalls, 0, 'the destroyed view model was read back');
        assert.deepEqual(builder.fixture.state.touchesAfterDestroy, []);
        assert.deepEqual(builder.errors, []);
    });

    it('stops the FeatureForm view model builder after a nested import destroys it', async () => {
        let readCalls = 0;
        const builder = loadGeneratedBuilder({
            file: 'featureFormViewModel.gb.ts',
            name: 'buildDotNetFeatureFormViewModelGenerated',
            accessorLifecycle: 2,
            elementProperties: {activeAssociationInput: {id: 'input-1'}, feature: {id: 'graphic-1'}},
            loadModule: async (path: string): Promise<any> => {
                if (path === './utilityNetworkAssociationInput') {
                    builder.fixture.destroy();
                    return {buildDotNetUtilityNetworkAssociationInput: async (): Promise<object> => {
                        readCalls++;
                        return {id: 'input-1'};
                    }};
                }

                throw new Error(`unexpected import ${path}`);
            }
        });

        const result = await builder.run(builder.fixture.element);

        assert.equal(result, null);
        assert.equal(readCalls, 0, 'the destroyed view model was read back');
        assert.deepEqual(builder.fixture.state.touchesAfterDestroy, []);
        assert.deepEqual(builder.errors, []);
    });

    it('stops a workflow data builder after its nested import destroys the object', async () => {
        let readCalls = 0;
        const builder = loadGeneratedBuilder({
            file: 'createFeaturesWorkflowData.gb.ts',
            name: 'buildDotNetCreateFeaturesWorkflowDataGenerated',
            accessorLifecycle: 2,
            elementProperties: {creationInfo: {id: 'creation-1'}, fullTemplate: {id: 'template-1'}},
            loadModule: async (path: string): Promise<any> => {
                if (path === './creationInfo') {
                    builder.fixture.destroy();
                    return {buildDotNetCreationInfo: async (): Promise<object> => {
                        readCalls++;
                        return {id: 'creation-1'};
                    }};
                }

                throw new Error(`unexpected import ${path}`);
            }
        });

        const result = await builder.run(builder.fixture.element);

        assert.equal(result, null);
        assert.equal(readCalls, 0, 'the destroyed workflow data was read back');
        assert.deepEqual(builder.fixture.state.touchesAfterDestroy, []);
        assert.deepEqual(builder.errors, []);
    });

    it('still reads a live view model and returns its values', async () => {
        const builder = loadGeneratedBuilder({
            file: 'editorViewModel.gb.ts',
            name: 'buildDotNetEditorViewModelGenerated',
            accessorLifecycle: 2,
            elementProperties: {activeWorkflow: {id: 'workflow-1'}, failures: []},
            loadModule: async (path: string): Promise<any> => {
                if (path === './workflow') {
                    return {buildDotNetWorkflow: async (): Promise<object> => ({id: 'workflow-1'})};
                }

                throw new Error(`unexpected import ${path}`);
            },
            extra: {
                buildDotNetFailedOperation: (value: unknown): unknown => value
            }
        });

        const result = await builder.run(builder.fixture.element);

        assert.deepEqual(JSON.parse(JSON.stringify(result)), {
            activeWorkflow: {id: 'workflow-1'},
            failures: []
        });
        assert.deepEqual(builder.fixture.state.touchesAfterDestroy, []);
        assert.deepEqual(builder.errors, []);
    });

    it('stops the widget readback wrapper when the wrapper update awaits an import on a dead element', async () => {
        const builder = loadGeneratedBuilder({
            file: 'featureFormWidget.gb.ts',
            name: 'buildJsFeatureFormWidgetGenerated',
            elementProperties: {formTemplate: {id: 'template-1'}},
            loadModule: async (path: string): Promise<any> => {
                if (path === './formTemplate') {
                    builder.fixture.destroy();
                    return {buildJsFormTemplate: async (): Promise<object> => ({id: 'template-1'})};
                }

                throw new Error(`unexpected import ${path}`);
            }
        });

        await builder.run({id: 'widget-1', formTemplate: {id: 'template-1'}});

        assert.deepEqual(builder.fixture.state.touchesAfterDestroy, []);
        assert.deepEqual(builder.errors, []);
    });
});
