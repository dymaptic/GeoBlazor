// Regression coverage for toggling the Editor and Sketch widgets on the samples page /widgets.
//
// `arcgis-editor` and `arcgis-sketch` expose `viewModel`, and `@arcgis/map-components` returns a lumina
// *binder proxy* there rather than the SDK view model: every string property read goes through a trap
// that indexes the widget's accessor controller array (`component.M[index].A = propertyName`). The
// generated buildDotNet* readback mints a GeoBlazor id for that proxy and registers it. The C# object
// that receives the id is a value on its parent rather than a rendered child component, so nothing
// disposed it and nothing unwound its registration: once the widget was toggled off and ArcGIS removed
// its controllers, the entry stayed behind and every later registry sweep read `uid` off a proxy that can
// no longer answer, which is the `lookupGeoBlazorId: reading uid of registered object '<guid>' threw`
// TypeError the sweep reported.
//
// These assertions therefore cover three things at once: the registration is gone after teardown, the
// sweep that used to trip over it stays quiet, and an ordinary lookup still resolves an id (so a sweep
// that quietly finds nothing cannot be mistaken for a fix).
//
// A registration is identified by the object it holds, not by the wrapper's class name. The wrapper is a
// subclass named after the type it wraps (`SketchViewModelWrapper`), but the Release bundle is minified -
// `minify: isRelease` in esBuild.js - so `constructor.name` is a one- or two-letter mangled name there and a
// name match can never succeed in the lane that runs these tests. The widget's own `viewModel` object is the
// same identity in either build, and it is the exact object the readback mints an id for.
import { Core } from "./testRunner.js";

// What each widget's last mount registered, so a teardown is checked against the objects that mount actually
// registered rather than against a name several mounts share.
const lastRegistered = new Map();

// Both registries are consulted, by the union of their keys. A readback fills jsObjectRefs with the wrapper and
// arcGisObjectRefs with the object it wraps, and teardown does not clear the two together: unwindMapComponentRegistrations
// deletes the wrapper unconditionally but its arcGisObjectRefs entry only when the owner matches. An id that survives
// in one map alone is exactly the half-unwound registration these assertions exist to catch, so scanning one map's
// keys would let the teardown assertion pass on a real leak.
function registrationIdOf(target) {
    if (target === null || target === undefined) {
        return null;
    }

    for (const id of registeredIds()) {
        if (Core.arcGisObjectRefs[id] === target || Core.jsObjectRefs[id] === target) {
            return id;
        }

        const wrapper = Core.jsObjectRefs[id];

        try {
            if (typeof wrapper?.unwrap === 'function' && wrapper.unwrap() === target) {
                return id;
            }
        } catch {
            // A wrapper whose component is gone cannot unwrap; its other comparisons already ran.
        }
    }

    return null;
}

function registeredIds() {
    return new Set([...Object.keys(Core.arcGisObjectRefs), ...Object.keys(Core.jsObjectRefs)]);
}

function isRegistered(id) {
    return Core.arcGisObjectRefs[id] !== undefined || Core.jsObjectRefs[id] !== undefined;
}

// The widget element this C# component rendered. The C# id is asked for first, because the widget's own build
// registers its element under the component id. The tag scan is the fallback for the id a readback minted instead,
// and it reads every property inside a guard: the registry holds lumina binder proxies that throw on any read once
// their component is gone, which is the very failure these helpers otherwise report, so an unreadable candidate is
// skipped rather than allowed to abort the scan.
function widgetViewModel(widgetId, tagName) {
    const registered = Core.arcGisObjectRefs[widgetId];

    // `isConnected` matters after a remount: the previous mount's element can still sit in the registry, and a
    // registration check against that one would describe a widget the page no longer shows.
    if (registered !== undefined && registered !== null) {
        try {
            if (registered.isConnected !== false) {
                return withViewModel(registered);
            }
        } catch {
            // fall through to the scan
        }
    }

    for (const id of registeredIds()) {
        let candidate = null;

        try {
            candidate = Core.arcGisObjectRefs[id];
        } catch {
            continue;
        }

        if (candidate === undefined || candidate === null) {
            continue;
        }

        try {
            if (candidate.isConnected !== false && candidate.tagName === tagName.toUpperCase()
                && candidate.viewModel !== undefined) {
                return withViewModel(candidate);
            }
        } catch {
            continue;
        }
    }

    return { element: null, viewModel: null };
}

function withViewModel(element) {
    try {
        return { element, viewModel: element.viewModel ?? null };
    } catch {
        return { element, viewModel: null };
    }
}

async function waitFor(predicate, describe) {
    // Five seconds, not the ten a map render gets: a teardown either lands in the second after the toggle or it is
    // not going to, and the harness gives a browser test sixty seconds for its whole run.
    const deadline = Date.now() + 5_000;

    while (Date.now() < deadline) {
        const outcome = predicate();

        if (outcome !== null) {
            return outcome;
        }

        await new Promise(resolve => setTimeout(resolve, 250));
    }

    throw new Error(describe());
}

// Waits for a fresh mount's view model to be registered, so a toggle-off that follows it really tears a
// registration down instead of racing one that has not been made yet. The extra pause is for the rest of the
// readback: the registration appears mid-conversion, and toggling off there fails the conversion instead of
// measuring anything about teardown.
export async function assertWidgetViewModelRegistrationExists(methodName, widgetId, tagName) {
    const registered = await waitFor(
        () => {
            const { element, viewModel } = widgetViewModel(widgetId, tagName);

            if (element === null || viewModel === null) {
                return null;
            }

            return registrationIdOf(viewModel) === null ? null : { element, viewModel };
        },
        () => {
            const { element, viewModel } = widgetViewModel(widgetId, tagName);

            return `[${methodName}] the widget's view model never became registered (widget ${widgetId},`
                + ` ${tagName}:`
                + ` element ${element === null ? 'absent' : 'present'},`
                + ` view model ${viewModel === null ? 'absent' : 'present'})`;
        });

    lastRegistered.set(widgetId, registered);

    await new Promise(resolve => setTimeout(resolve, 2000));
}

export async function assertWidgetViewModelRegistrationUnwound(methodName, widgetId, viewId) {
    const registered = lastRegistered.get(widgetId) ?? null;

    if (registered === null) {
        throw new Error(`[${methodName}] no view model registration was recorded for widget ${widgetId}`);
    }

    // Disposal runs through an async JS call, so the entry disappears a moment after the toggle; polling
    // keeps the assertion about the registrations rather than about the runner's timing.
    await waitFor(
        () => (registrationIdOf(registered.viewModel) === null ? true : null),
        () => `[${methodName}] the view model registration outlived its teardown`
            + ` (still registered as ${registrationIdOf(registered.viewModel)})`);

    lastRegistered.delete(widgetId);

    const problems = [];

    if (registrationIdOf(registered.element) !== null) {
        problems.push(`the widget element outlived its teardown, registered as`
            + ` ${registrationIdOf(registered.element)}`);
    }

    // Every registered object has to answer a `uid` read. The indexed lookup cannot show this: it reads only the
    // probe's own uid, so an entry whose component is gone would go unnoticed. Reading each entry directly is the
    // check the defect actually failed, and it is done here rather than left to the lookup that stopped doing it.
    const unreadable = [];

    for (const id of registeredIds()) {
        try {
            const wrapper = Core.jsObjectRefs[id];
            const target = Core.arcGisObjectRefs[id] ?? (typeof wrapper?.unwrap === 'function' ? wrapper.unwrap() : wrapper);

            if (target !== null && target !== undefined) {
                void target.uid;
            }
        } catch {
            unreadable.push(id);
        }
    }

    if (unreadable.length > 0) {
        problems.push(`${unreadable.length} registered entr(ies) could not answer a uid read: ${unreadable[0]}`);
    }

    // The same lookup has to resolve a live object and find nothing for a uid no entry carries, or the assertions
    // above would pass on a lookup that silently stopped working.
    if (Core.lookupGeoBlazorId({ uid: `no-such-uid-${methodName}` }) !== null) {
        problems.push('the lookup matched an object for a uid that is not registered');
    }

    const liveView = Core.arcGisObjectRefs[viewId];
    const foundViewId = Core.lookupGeoBlazorId(liveView);

    if (foundViewId !== viewId) {
        problems.push(`the sweep no longer resolves a live view: expected ${viewId}, got ${foundViewId}`);
    }

    if (problems.length > 0) {
        throw new Error(`[${methodName}] ${problems.join('; ')}`);
    }
}
