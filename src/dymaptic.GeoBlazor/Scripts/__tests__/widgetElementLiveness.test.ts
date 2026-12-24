import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {
    isGeneratedObjectLive,
    isWidgetElementLive,
    registerWidgetElementLiveness,
    resetWidgetElementLivenessForTests
} from '../widgetElementLiveness.ts';

describe('isWidgetElementLive', () => {
    it('keeps a connected element live', () => {
        assert.equal(isWidgetElementLive({isConnected: true, manager: {destroyed: false}}, true), true);
    });

    it('stops when a document element is removed during an await', () => {
        assert.equal(isWidgetElementLive({isConnected: false, manager: {destroyed: false}}, true), false);
    });

    it('keeps a code-created element that is never appended', () => {
        // The default PopupWidget is built from C# with no markup behind it, so the builder creates a disconnected
        // <arcgis-popup> and configures it in place. That is a healthy build, not a removed element.
        assert.equal(isWidgetElementLive({isConnected: false, manager: {destroyed: false}}, false), true);
        assert.equal(isWidgetElementLive({isConnected: false}, false), true,
            'the element module has not loaded yet, so the manager is not available');
    });

    it('stops when ArcGIS destroyed the element, connected or not', () => {
        assert.equal(isWidgetElementLive({isConnected: true, manager: {destroyed: true}}, true), false);
        assert.equal(isWidgetElementLive({isConnected: false, manager: {destroyed: true}}, false), false);
        assert.equal(isWidgetElementLive({isConnected: true, destroyed: true}, true), false);
    });

    it('stops when the element is missing', () => {
        assert.equal(isWidgetElementLive(null, true), false);
        assert.equal(isWidgetElementLive(undefined, false), false);
    });
});


describe('isGeneratedObjectLive', () => {
    it('keeps a live Accessor and a plain object alive', () => {
        assert.equal(isGeneratedObjectLive({__accessor__: {lifecycle: 2}}), true);
        assert.equal(isGeneratedObjectLive({id: 'plain'}), true);
    });

    it('stops when the ArcGIS Accessor lifecycle reached DESTROYED', () => {
        assert.equal(isGeneratedObjectLive({__accessor__: {lifecycle: 4}}), false);
        assert.equal(isGeneratedObjectLive(Object.create({__accessor__: {lifecycle: 4}})), false,
            'the descriptor may live on the prototype');
    });

    it('stops when the object is missing or carries a destroyed flag', () => {
        assert.equal(isGeneratedObjectLive(null), false);
        assert.equal(isGeneratedObjectLive(undefined), false);
        assert.equal(isGeneratedObjectLive({destroyed: true}), false);
        assert.equal(isGeneratedObjectLive(Object.create({destroyed: true})), false);
    });

    it('stops when an earlier widget element registration was torn down', () => {
        resetWidgetElementLivenessForTests();
        const element = {id: 'widget-component-live-test', isConnected: true, manager: {destroyed: false}};
        registerWidgetElementLiveness(element, true);
        assert.equal(isGeneratedObjectLive(element), true);
        element.isConnected = false;
        assert.equal(isGeneratedObjectLive(element), false);
        resetWidgetElementLivenessForTests();
    });

    it('does not run getters just to inspect liveness', () => {
        const accessor = new Proxy({}, {
            get(): never {
                throw new TypeError("Cannot set properties of undefined (setting 'A')");
            },
            getOwnPropertyDescriptor(_target, property): any {
                return property === '__accessor__'
                    ? {value: {lifecycle: 4}, configurable: true, enumerable: false, writable: false}
                    : undefined;
            }
        });

        assert.equal(isGeneratedObjectLive(accessor), false);
    });

    it('stops an unregistered element whose prototype manager getter reports destroyed', () => {
        const element = Object.create({
            get manager(): {destroyed: boolean} {
                return {destroyed: true};
            }
        });

        assert.equal(isGeneratedObjectLive(element), false);

        const throwingElement = Object.create({
            get manager(): never {
                throw new TypeError("Cannot set properties of undefined (setting 'A')");
            }
        });

        assert.equal(isGeneratedObjectLive(throwingElement), false,
            'a throwing manager getter means the element was torn down');
    });

    it('rejects a null array entry without invoking element getters', () => {
        assert.equal(isGeneratedObjectLive([null]), false);
        assert.equal(isGeneratedObjectLive([1, 'a']), true);

        let reads = 0;
        const array: any[] = [];
        Object.defineProperty(array, 0, {
            get() {
                reads++;
                return null;
            },
            enumerable: true,
            configurable: true
        });

        assert.equal(isGeneratedObjectLive(array), true,
            'array liveness does not recursively inspect element values');
        assert.equal(reads, 0, 'array liveness must not invoke element getters');
    });
});
