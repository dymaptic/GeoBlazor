// A serialized method decodes each protobuf parameter to a plain object, and a protobuf message carries no
// `geoBlazorClassName`: only a MapComponent's JSON has that marker. The generated method wrappers check the marker
// before they build the ArcGIS object, so a decoded Graphic fell through and ArcGIS received the plain object.
// `FeatureLayerView.highlight` accepted it and highlighted nothing.
//
// The declared parameter type names the class exactly only when that type is concrete. An abstract type such as
// `Geometry` does not name the value it carries, and its builders dispatch on ArcGIS's own `type` instead, so only
// the concrete types listed here are marked.
const concreteDecodedTypes = new Set<string>(['Graphic']);

/**
 * Restores the `geoBlazorClassName` marker on a decoded parameter, or on each item of a decoded collection, when
 * the parameter's declared type is concrete. A value that already carries a marker keeps it. Returns the value.
 */
export function restoreDecodedClassName(paramType: string, value: unknown): unknown {
    if (!concreteDecodedTypes.has(paramType)) {
        return value;
    }

    if (Array.isArray(value)) {
        value.forEach(item => markClassName(item, paramType));
    } else {
        markClassName(value, paramType);
    }

    return value;
}

function markClassName(item: unknown, className: string): void {
    if (item !== null && typeof item === 'object') {
        const component = item as { geoBlazorClassName?: string | null };
        component.geoBlazorClassName ??= className;
    }
}
