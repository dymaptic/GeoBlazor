// Regression coverage for removing a widget while its generated builder is between awaits.
//
// A widget builder looks up its element, awaits the modules of its nested properties, then keeps writing to that
// element. If Blazor removes the widget during the await, the element is disconnected and ArcGIS destroys it, so the
// next write throws "Cannot set properties of undefined (setting 'A')" and the page logs "Error adding widget ...".
// A real removal lands at an unpredictable point, so this module holds the builder's phase-1 Promise.all after the
// element lookup until the test has removed the widget and the element is destroyed, then releases it.

const captures = {};
let activeCapture = null;
let originalPromiseAll = null;
let originalRequestAnimationFrame = null;
let originalGetElementById = null;
let originalConsoleError = null;

const teardownWindowMilliseconds = 6000;

function holdPromiseAll(capture, iterable) {
    capture.armed = false;
    const heldElement = capture.pendingElement;
    capture.pendingElement = null;
    capture.heldElement = heldElement;
    capture.held = true;

    const realPromise = originalPromiseAll.call(Promise, iterable);
    // The builder owns the returned promise, so keep a temporary rejection from becoming an unhandled
    // rejection while the hold is open. The release reattaches the rejection for the builder to see.
    realPromise.catch(() => {});

    return new Promise((resolve, reject) => {
        capture.releaseHold = () => {
            realPromise.then(resolve, reject);
        };
    });
}

// The generated widget builders schedule a requestAnimationFrame callback that creates a .NET object reference,
// invokes 'OnJsComponentCreated', and reports failures with 'Error invoking OnJsComponentCreated for <WidgetType>'.
// Those production string literals survive minification, where bundling renames every function, so the callback can
// be identified without matching stack-trace function names. The wrapper type string keeps EditorWidget and
// FeatureFormWidget readbacks distinct.
const widgetTypeByTag = {
    'arcgis-editor': 'EditorWidget',
    'arcgis-feature-form': 'FeatureFormWidget'
};

function isWidgetReadbackFrame(callback, tag) {
    if (typeof callback !== 'function') {
        return false;
    }

    const widgetType = widgetTypeByTag[tag];
    if (!widgetType) {
        return false;
    }

    const source = Function.prototype.toString.call(callback);

    return source.includes('OnJsComponentCreated')
        && source.includes('createJSObjectReference')
        && source.includes(`Error invoking OnJsComponentCreated for ${widgetType}`);
}

function installHooks() {
    if (originalPromiseAll === null) {
        originalPromiseAll = Promise.all;
        Promise.all = function (iterable) {
            const capture = activeCapture;

            if (capture?.holdMode === 'builder' && capture.armed) {
                return holdPromiseAll(capture, iterable);
            }

            if (capture?.holdMode === 'readback' && capture.pendingElement && capture.readbackStarted
                && !capture.held) {
                return holdPromiseAll(capture, iterable);
            }

            return originalPromiseAll.call(Promise, iterable);
        };
    }

    if (originalRequestAnimationFrame === null) {
        originalRequestAnimationFrame = window.requestAnimationFrame;
        window.requestAnimationFrame = function (callback) {
            const capture = activeCapture;

            if (capture?.holdMode === 'render-frame' && capture.pendingElement && !capture.held
                && isWidgetReadbackFrame(callback, capture.holdTag)) {
                capture.armed = false;
                capture.heldElement = capture.pendingElement;
                capture.pendingElement = null;
                capture.held = true;
                capture.releaseHold = () => {
                    originalRequestAnimationFrame.call(window, callback);
                };

                return 0;
            }

            if (capture?.holdMode === 'readback' && capture.pendingElement && !capture.held
                && isWidgetReadbackFrame(callback, capture.holdTag)) {
                const readbackCallback = () => {
                    if (activeCapture === capture) {
                        capture.readbackStarted = true;
                    }

                    const readback = callback();
                    Promise.resolve(readback).finally(() => {
                        if (activeCapture === capture) {
                            capture.readbackStarted = false;
                        }
                    });

                    return readback;
                };

                return originalRequestAnimationFrame.call(window, readbackCallback);
            }

            return originalRequestAnimationFrame.call(window, callback);
        };
    }

    if (originalGetElementById === null) {
        originalGetElementById = document.getElementById;
        document.getElementById = function (id) {
            const element = originalGetElementById.call(document, id);
            const capture = activeCapture;

            if (capture && capture.holdTag && !capture.armed && !capture.held
                && typeof id === 'string' && id.startsWith('widget-component-')
                && element?.tagName?.toLowerCase() === capture.holdTag) {
                capture.armed = true;
                capture.pendingElement = element;
            }

            return element;
        };
    }

    if (originalConsoleError === null) {
        originalConsoleError = console.error;
        console.error = function (...args) {
            activeCapture?.consoleErrors.push(args.map(arg => `${arg}`).join(' '));
            originalConsoleError.apply(console, args);
        };
    }
}

function uninstallHooks() {
    if (originalPromiseAll !== null) {
        Promise.all = originalPromiseAll;
        originalPromiseAll = null;
    }

    if (originalRequestAnimationFrame !== null) {
        window.requestAnimationFrame = originalRequestAnimationFrame;
        originalRequestAnimationFrame = null;
    }

    if (originalGetElementById !== null) {
        document.getElementById = originalGetElementById;
        originalGetElementById = null;
    }

    if (originalConsoleError !== null) {
        console.error = originalConsoleError;
        originalConsoleError = null;
    }
}

function endCapture(capture) {
    if (!capture) {
        return;
    }

    window.removeEventListener('error', capture.onError);
    window.removeEventListener('unhandledrejection', capture.onRejection);

    if (activeCapture === capture) {
        activeCapture = null;
        uninstallHooks();
    }
}

export function beginCapture(methodName) {
    endCapture(captures[methodName]);

    const capture = {
        errors: [],
        consoleErrors: [],
        holdTag: null,
        holdMode: 'builder',
        armed: false,
        held: false,
        pendingElement: null,
        heldElement: null,
        releaseHold: null,
        readbackStarted: false,
        result: null
    };
    capture.onError = event => capture.errors.push(event.message);
    capture.onRejection = event => {
        if (event.reason?.name !== 'AbortError') {
            capture.errors.push(
                `unhandled rejection: ${event.reason?.name ?? ''} ${event.reason?.message ?? event.reason}`);
        }
    };
    window.addEventListener('error', capture.onError);
    window.addEventListener('unhandledrejection', capture.onRejection);
    captures[methodName] = capture;
    activeCapture = capture;
    installHooks();
}

function armHold(methodName, tag, holdMode) {
    const capture = captures[methodName];

    if (!capture) {
        throw new Error(`No capture has begun for '${methodName}'.`);
    }

    capture.holdTag = tag.toLowerCase();
    capture.holdMode = holdMode;
    capture.armed = false;
    capture.held = false;
    capture.pendingElement = null;
    capture.heldElement = null;
    capture.releaseHold = null;
    capture.readbackStarted = false;
}

// Arms the next generated widget builder whose element matches the tag. The builder is held after its element lookup.
export function armWidgetBuildHold(methodName, tag) {
    armHold(methodName, tag, 'builder');
}

// Arms the next generated widget render frame whose element matches the tag. The requestAnimationFrame callback
// that performs the .NET readback is held after the JavaScript builder has returned.
export function armWidgetRenderFrameHold(methodName, tag) {
    armHold(methodName, tag, 'render-frame');
}

// Arms the next generated .NET builder Promise.all whose owning widget element matches the tag. This pauses the
// readback after an awaited import / collection await, so removing the widget destroys the object before the
// builder reads its next property.
export function armWidgetReadbackHold(methodName, tag) {
    armHold(methodName, tag, 'readback');
}

export function isWidgetBuildHeld(methodName) {
    return captures[methodName]?.held === true;
}

// Waits for the removed widget's element to be destroyed, then releases the builder and lets its late errors settle.
export async function releaseWidgetBuildHold(methodName) {
    const capture = captures[methodName];

    if (!capture || !capture.releaseHold) {
        throw new Error(`No widget build is held for '${methodName}'.`);
    }

    const element = capture.heldElement;
    const isDestroyed = () => element?.destroyed === true || element?.manager?.destroyed === true;
    const deadline = performance.now() + teardownWindowMilliseconds;

    while (performance.now() < deadline && !isDestroyed()) {
        await new Promise(resolve => setTimeout(resolve, 50));
    }

    if (!isDestroyed()) {
        capture.errors.push(
            `The removed <${capture.holdTag}> element was not destroyed within the teardown window `
            + `(connected=${element?.isConnected}).`);
    }

    const release = capture.releaseHold;
    capture.releaseHold = null;
    capture.held = false;
    capture.holdTag = null;
    capture.readbackStarted = false;
    release();

    // Late errors from the abandoned build arrive within a frame or two of the release.
    await new Promise(resolve => setTimeout(resolve, 500));
}

export async function assertNoBuildErrors(methodName) {
    const capture = captures[methodName];

    if (capture.result === null) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        endCapture(capture);
        const errors = [...capture.errors, ...capture.consoleErrors];
        capture.result = errors.length > 0
            ? `Removing widgets while they loaded raised errors: ${errors.join(' | ')}`
            : 'passed';
    }

    if (capture.result !== 'passed') {
        throw new Error(capture.result);
    }
}
