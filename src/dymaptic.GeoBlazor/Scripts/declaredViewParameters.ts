// Remembers, per view, the declared view parameters the view has been given, so re-sending the same values is not read
// as a request to move it.
//
// A Blazor page re-renders after every event it handles, and each render hands MapView a freshly constructed Point for
// its Center parameter. `MapRenderRoot.OnParametersSetAsync` then sends the view's declared latitude, longitude, zoom,
// and rotation to JavaScript on every one of those renders. Comparing those values with the live view — which is what
// `updateView` used to do — cannot tell "the markup still says France" from "move back to France": after a `goTo` the
// live center is the new target, so the unchanged declared value looked like a change and the view snapped back.
//
// Only a declared value that differs from the previous render is a request. The per-view memory below is what makes
// that comparison. It is seeded by the map build, which is the other place the view is given the declared values, so a
// `goTo` that runs before the first render after a build is not undone by that render either.
//
// The web component keeps one view object for the life of its element, so a `MapView.Refresh()` reuses the view. The
// memory therefore survives a refresh; the refresh works because the rebuild applies the declared values again and
// seeds this memory with them.
//
// No imports on purpose: `Scripts/__tests__/declaredViewParameters.test.ts` loads this file directly and runs it on
// Node with type stripping and no ArcGIS SDK, and a module that pulled in the SDK could not be loaded there.
//
// `ViewKey` is the view object in the library. The tests use plain objects.

export type ViewKey = object;

/**
 * The view-level values a render declares. Every key is optional: a payload may carry only some of them, and a
 * missing key means the render has nothing to say about that value.
 */
export type DeclaredViewParameters = {
    latitude?: number | null;
    longitude?: number | null;
    zoom?: number | null;
    rotation?: number | null;
    tilt?: number | null;
    zIndex?: number | null;
};

/**
 * Which declared values this render changed. `center` covers latitude and longitude together, because the two
 * describe one point and a change to either moves the view.
 */
export type DeclaredViewParameterChanges = {
    center: boolean;
    zoom: boolean;
    rotation: boolean;
    tilt: boolean;
    zIndex: boolean;
};

const declaredViewParameters = new WeakMap<ViewKey, DeclaredViewParameters>();

// A payload sends null for a value the page does not declare, and may leave the key out entirely. The two mean the
// same thing here, so they compare equal.
function normalized(value: number | null | undefined): number | null {
    return value ?? null;
}

const emptyChanges: DeclaredViewParameterChanges = {
    center: false,
    zoom: false,
    rotation: false,
    tilt: false,
    zIndex: false
};

/**
 * Records `declared` as the values `view` has been given, without reporting a change. The map build calls this once it
 * has applied the page's declared values, so the first render after the build does not treat them as new.
 */
export function rememberDeclaredViewParameters(view: ViewKey | null | undefined,
    declared: DeclaredViewParameters): void {
    if (view === null || view === undefined) return;

    declaredViewParameters.set(view, {
        latitude: declared.latitude,
        longitude: declared.longitude,
        zoom: declared.zoom,
        rotation: declared.rotation,
        tilt: declared.tilt,
        zIndex: declared.zIndex
    });
}

/**
 * Compares `declared` with what the view was last given, records it as the new baseline, and reports which values
 * changed. A view with no memory has not been told anything yet, so everything it declares is new to it — the safe
 * reading, because applying the declared values cannot undo a navigation that no build recorded.
 */
export function takeDeclaredViewParameterChanges(view: ViewKey | null | undefined,
    declared: DeclaredViewParameters): DeclaredViewParameterChanges {
    if (view === null || view === undefined) return emptyChanges;

    const previous = declaredViewParameters.get(view);

    rememberDeclaredViewParameters(view, declared);

    if (previous === undefined) {
        return { center: true, zoom: true, rotation: true, tilt: true, zIndex: true };
    }

    const changed = (key: keyof DeclaredViewParameters): boolean =>
        normalized(previous[key]) !== normalized(declared[key]);

    return {
        center: changed('latitude') || changed('longitude'),
        zoom: changed('zoom'),
        rotation: changed('rotation'),
        tilt: changed('tilt'),
        zIndex: changed('zIndex')
    };
}

/**
 * Whether any of `changes` is set. A render that changed nothing the view consumes is a re-render, not a request.
 */
export function anyViewParameterChanged(changes: DeclaredViewParameterChanges): boolean {
    return changes.center || changes.zoom || changes.rotation || changes.tilt || changes.zIndex;
}
