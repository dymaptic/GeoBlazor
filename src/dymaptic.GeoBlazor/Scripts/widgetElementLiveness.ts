// A generated widget builder resolves its element, then awaits a nested type's module or its own wrapper module
// before writing the rest of the widget. A navigation or a re-render can remove the element during that wait.
// ArcGIS destroys a disconnected map component, after which reading or writing its proxy throws
// "Cannot set properties of undefined". The builder asks this helper after every await and stops quietly when the
// element is gone.
//
// Only an element the builder found in the document has to stay connected: a widget that exists only in code (the
// default PopupWidget) has no markup behind it, so its builder creates the element and never appends it. That
// element starts disconnected and is still live. An element that ArcGIS destroyed is dead either way.
//
// No imports on purpose: `Scripts/__tests__/widgetElementLiveness.test.ts` loads this file directly and runs it on
// Node with type stripping and no ArcGIS SDK.

/**
 * Whether a widget builder may keep reading and writing the element it resolved before an await.
 * @param element The element resolved by the builder.
 * @param wasConnected Whether the element came from the document before the builder started awaiting.
 */
export function isWidgetElementLive(element: any, wasConnected: boolean): boolean {
    if (element === null || element === undefined) {
        return false;
    }

    if (wasConnected && element.isConnected !== true) {
        return false;
    }

    return element.destroyed !== true && element.manager?.destroyed !== true;
}


// `buildDotNet` builders run after awaits inside nested property builders, module imports, GeoBlazor id lookups
// and wrapper imports. The object they start from can be an ArcGIS `Accessor` (destroyed by its owner), an
// `arcgis-*` element (destroyed by Lumina), or one of the view-model binder proxies created for map components.
// A destroyed `Accessor` exposes its lifecycle through the descriptor of `__accessor__`; reading `destroyed` is
// safe only after checking the descriptor, because the binder proxy's `get` trap throws once its controller slot
// was removed. Element liveness is registered by the JS builder that found the element, so nested readbacks share
// the same `isConnected` decision.
let widgetElementLiveness = new WeakMap<object, boolean>();

export function registerWidgetElementLiveness(element: any, wasConnected: boolean): void {
    if (element !== null && element !== undefined
        && (typeof element === 'object' || typeof element === 'function')) {
        widgetElementLiveness.set(element, wasConnected);
    }
}

/** Clears the element registry for the unit tests that exercise registration directly. */
export function resetWidgetElementLivenessForTests(): void {
    // A WeakMap has no clear(); tests use fresh element objects, and replacing the binding is enough to isolate them.
    // This assignment is only reachable from tests because the module is loaded per test process; keep the registry
    // as a mutable binding rather than a const for that reason.
    widgetElementLiveness = new WeakMap<object, boolean>();
}

function propertyDescriptor(value: any, property: string): PropertyDescriptor | undefined {
    try {
        // getOwnPropertyDescriptor does not invoke an accessor or a proxy `get` trap, which is the point: a dead
        // binder proxy throws from `get` but still exposes the target's descriptors. Walk the prototype chain so a
        // class getter or a field inherited from a base Accessor is still found without being called.
        let current = value;
        while (current !== null && current !== undefined) {
            const descriptor = Object.getOwnPropertyDescriptor(current, property);
            if (descriptor) {
                return descriptor;
            }
            current = Object.getPrototypeOf(current);
        }
        return undefined;
    } catch {
        return undefined;
    }
}

function descriptorValue(descriptor: PropertyDescriptor | undefined): { present: boolean; value?: any } {
    if (!descriptor) {
        return {present: false};
    }

    if ('value' in descriptor) {
        return {present: true, value: descriptor.value};
    }

    return {present: false};
}

/**
 * Whether a generated builder may keep reading the object it received. This is the buildDotNet counterpart of
 * `isWidgetElementLive` and also understands an ArcGIS `Accessor` whose lifecycle reached DESTROYED (4), an array
 * whose own data slots are present, and an element registered by the JS builder that found it in the document.
 */
export function isGeneratedObjectLive(value: any): boolean {
    if (value === null || value === undefined) {
        return false;
    }

    if (typeof value !== 'object' && typeof value !== 'function') {
        return true;
    }

    if (widgetElementLiveness.has(value)) {
        return isWidgetElementLive(value, widgetElementLiveness.get(value) === true);
    }

    if (Array.isArray(value)) {
        // An array is inspected only for its own data slots: a null or undefined entry means the array cannot be
        // projected, but element lifecycles and accessors are intentionally not read. Reading an element can run a
        // getter or Proxy trap, and the array itself is what the generated builder received across the await.
        for (let index = 0; index < value.length; index++) {
            const descriptor = Object.getOwnPropertyDescriptor(value, index);
            if (descriptor && 'value' in descriptor
                && (descriptor.value === null || descriptor.value === undefined)) {
                return false;
            }
        }
        // Fall through to the descriptor checks below so the array's own destroyed/accessor fields still count.
    }

    const accessorDescriptor = propertyDescriptor(value, '__accessor__');
    const accessor = descriptorValue(accessorDescriptor);

    if (accessor.present && accessor.value) {
        const lifecycle = descriptorValue(propertyDescriptor(accessor.value, 'lifecycle'));
        if (lifecycle.present && lifecycle.value === 4) {
            return false;
        }
    }

    const destroyedDescriptor = propertyDescriptor(value, 'destroyed');
    if (destroyedDescriptor) {
        const destroyed = descriptorValue(destroyedDescriptor);
        if (destroyed.present) {
            if (destroyed.value === true) {
                return false;
            }
        } else {
            try {
                if (value.destroyed === true) {
                    return false;
                }
            } catch {
                return false;
            }
        }
    }

    const managerDescriptor = propertyDescriptor(value, 'manager');
    if (managerDescriptor) {
        const manager = descriptorValue(managerDescriptor);
        if (manager.present) {
            if (manager.value) {
                const managerDestroyed = descriptorValue(propertyDescriptor(manager.value, 'destroyed'));
                if (managerDestroyed.present) {
                    if (managerDestroyed.value === true) {
                        return false;
                    }
                } else {
                    try {
                        if (manager.value.destroyed === true) {
                            return false;
                        }
                    } catch {
                        return false;
                    }
                }
            }
        } else {
            try {
                const managerValue = value.manager;
                if (managerValue?.destroyed) {
                    return false;
                }
            } catch {
                return false;
            }
        }
    }

    return true;
}

/**
 * Whether an exception came from touching a live object after ArcGIS or Lumina removed it. The binder proxy's
 * controller slot is missing and its get trap writes `accessorController.A`, so the minified field name can change
 * between SDK releases; the property-access TypeError shapes are the stable signal. Re-throws anything else.
 */
export function isGeneratedObjectLivenessError(error: unknown): boolean {
    if (!(error instanceof TypeError)) {
        return false;
    }

    const message = `${error.message}`;
    return /Cannot (?:set|read) properties of undefined/.test(message)
        || message.includes('has already been destroyed. It cannot be used again.');
}
