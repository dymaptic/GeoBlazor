// Regression coverage for removing a view while it is still loading, the way navigating away from a map page does.
//
// A live view owns its map: View.destroy() destroys the map, and the <arcgis-scene> element destroys its view after
// Blazor removes it. disposeMapComponent used to destroy the map itself, and Blazor often delivers the child <Map>'s
// dispose before the view's, so the map was destroyed under a view that was still reading it. The scene then threw
// "Cannot read properties of null (reading 'undergroundColor')" from ChapmanAtmosphere, or "(reading 'loaded')" from
// the view's readyState. Whether a given run throws depends on how far the view got, so the deterministic check is the
// order: the map must never be destroyed while its view is alive, other than by the view's own destroy.
import { arcGisObjectRefs, Core } from "./testRunner.js";

const captures = {};

// How long the element may take to destroy its view after Blazor removes it. Lumina destroys a disconnected element
// after one second, so this leaves room for a loaded machine without hiding a view that is never destroyed.
const teardownWindowMilliseconds = 6000;
let originalConsoleError = null;
let activeConsoleErrorCapture = null;

function installConsoleErrorCapture(capture) {
    capture.consoleErrors = [];

    if (originalConsoleError === null) {
        originalConsoleError = console.error;
        console.error = function (...args) {
            activeConsoleErrorCapture?.consoleErrors.push(args.map(arg => `${arg}`).join(' '));
            originalConsoleError.apply(console, args);
        };
    }

    activeConsoleErrorCapture = capture;
}

function uninstallConsoleErrorCapture(capture) {
    if (activeConsoleErrorCapture !== capture) {
        return;
    }

    activeConsoleErrorCapture = null;

    if (originalConsoleError !== null) {
        console.error = originalConsoleError;
        originalConsoleError = null;
    }
}

export function beginCapture(methodName) {
    endCapture(captures[methodName]);

    const capture = {
        errors: [],
        consoleErrors: [],
        view: null,
        map: null,
        mapDestroyedWhileViewLive: false,
        result: null
    };
    capture.onError = event => capture.errors.push(event.message);
    capture.onRejection = event => {
        const name = event.reason?.name;
        // Removing a view aborts its pending requests, so ArcGIS rejects with AbortError or load:instance-destroyed.
        // Those are expected teardown cancellations, but they must still be handled so the browser logs no error.
        if (name === 'AbortError' || name === 'load:instance-destroyed') {
            if (!event.defaultPrevented) {
                capture.errors.push(`unhandled teardown rejection: ${name} ${event.reason?.message ?? event.reason}`);
            }

            return;
        }

        capture.errors.push(`unhandled rejection: ${name ?? ''} ${event.reason?.message ?? event.reason}`);
    };
    window.addEventListener('error', capture.onError);
    window.addEventListener('unhandledrejection', capture.onRejection);
    installConsoleErrorCapture(capture);
    captures[methodName] = capture;
}

// Holds the view registered under `viewId` and its map once the build has assigned it, and starts watching who
// destroys the map. Returns 'none' until then, and otherwise whether the view had finished initializing.
export function holdSceneView(methodName, viewId) {
    const capture = captures[methodName];
    const view = arcGisObjectRefs[viewId];

    if (!view || view.destroyed || !view.map) {
        return 'none';
    }

    capture.view = view;
    capture.map = view.map;

    // Both GeoBlazor and the view call `destroy` on these same instances, so wrapping it here sees every call. A map
    // destroyed from inside the view's own destroy is the view tearing down what it owns; any other destroy of the map
    // while the view is alive is the defect.
    let viewDestroying = false;
    wrapDestroy(view, destroyView => function (...args) {
        viewDestroying = true;

        try {
            return destroyView.apply(this, args);
        } finally {
            viewDestroying = false;
        }
    });
    wrapDestroy(capture.map, destroyMap => function (...args) {
        if (!view.destroyed && !viewDestroying) {
            capture.mapDestroyedWhileViewLive = true;
        }

        return destroyMap.apply(this, args);
    });

    return view.ready ? 'ready' : 'initializing';
}

// ArcGIS declares `destroy` read-only, so an assignment throws in a module and does nothing in sloppy code. Defining
// an own property on the instance shadows it, and the check afterwards makes sure a test never passes on a hook that
// did not take.
function wrapDestroy(target, makeWrapper) {
    const wrapper = makeWrapper(target.destroy);
    Object.defineProperty(target, 'destroy', {value: wrapper, configurable: true, writable: true});

    if (target.destroy !== wrapper) {
        throw new Error(`Could not observe destroy() on ${target.declaredClass}.`);
    }
}

export function assertTeardownRejectionsAreHandled() {
    // Suppression is gated on a recent GeoBlazor teardown, so record one before testing the cancellations.
    Core.markGeoBlazorTeardown();

    const cancellation = reason => {
        const event = new Event('unhandledrejection', {cancelable: true});
        Object.defineProperty(event, 'reason', {value: reason});

        return event;
    };

    const abort = cancellation(Object.assign(new Error('Aborted'), {name: 'AbortError'}));
    if (window.dispatchEvent(abort) || !abort.defaultPrevented) {
        throw new Error('A teardown AbortError rejection was not handled.');
    }

    const destroyed = cancellation(Object.assign(new Error('already destroyed'), {name: 'load:instance-destroyed'}));
    if (window.dispatchEvent(destroyed) || !destroyed.defaultPrevented) {
        throw new Error('A teardown load:instance-destroyed rejection was not handled.');
    }

    const real = cancellation(Object.assign(new Error('Unauthorized'), {name: 'request:server'}));
    if (!window.dispatchEvent(real) || real.defaultPrevented) {
        throw new Error('A real rejection on a live view was swallowed as teardown.');
    }
}

export async function assertViewOwnedTeardown(methodName) {
    const capture = captures[methodName];

    // The harness retries a failed assertion, and the capture has ended by then, so report the first outcome again.
    if (capture.result === null) {
        capture.result = await settle(capture);
    }

    if (capture.result !== 'passed') {
        throw new Error(capture.result);
    }
}

// Fails if anything removed while it was loading raised an error. Call it after the page has rendered a new view, so
// the late errors of the abandoned builds have had time to arrive.
export async function assertNoTeardownErrors(methodName) {
    const capture = captures[methodName];

    if (capture.result === null) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        endCapture(capture);
        const errors = [...capture.errors, ...capture.consoleErrors];
        capture.result = errors.length > 0
            ? `Removing views while they loaded raised errors: ${errors.join(' | ')}`
            : 'passed';
    }

    if (capture.result !== 'passed') {
        throw new Error(capture.result);
    }
}

async function settle(capture) {
    const start = performance.now();

    while (performance.now() - start < teardownWindowMilliseconds
        && !(capture.view.destroyed && capture.map.destroyed)) {
        await new Promise(resolve => setTimeout(resolve, 50));
    }

    // Late errors from the torn-down view arrive within a frame or two of its destroy.
    await new Promise(resolve => setTimeout(resolve, 500));
    endCapture(capture);

    if (capture.mapDestroyedWhileViewLive) {
        return 'The map was destroyed while its SceneView was still alive; the view owns its map.';
    }

    const errors = [...capture.errors, ...capture.consoleErrors];
    if (errors.length > 0) {
        return `Removing the scene raised errors: ${errors.join(' | ')}`;
    }

    if (!capture.view.destroyed || !capture.map.destroyed) {
        return `The scene was not torn down: view destroyed=${capture.view.destroyed}, `
            + `map destroyed=${capture.map.destroyed}.`;
    }

    return 'passed';
}

function endCapture(capture) {
    if (!capture) {
        return;
    }

    window.removeEventListener('error', capture.onError);
    window.removeEventListener('unhandledrejection', capture.onRejection);
    uninstallConsoleErrorCapture(capture);
}
