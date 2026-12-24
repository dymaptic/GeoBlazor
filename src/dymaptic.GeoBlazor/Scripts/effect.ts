import {hasValue} from './geoBlazor';

// C# `Effect` is always { items: [...] }; ArcGIS gives a string, an item, or an array of items.
export function buildDotNetEffect(jsObject: any): any {
    if (!hasValue(jsObject)) {
        return null;
    }

    if (Array.isArray(jsObject)) {
        return {
            items: jsObject.map(buildDotNetEffectItem)
        };
    }

    return {
        items: [buildDotNetEffectItem(jsObject)]
    };
}

function buildDotNetEffectItem(jsObject: any): any {
    if (typeof jsObject === 'string') {
        return {
            value: jsObject
        };
    }

    return {
        value: jsObject?.value,
        scale: jsObject?.scale
    };
}

export function buildJsEffect(dotNetObject: any): any {
    if (!hasValue(dotNetObject)) {
        return null;
    }

    if (Array.isArray(dotNetObject?.items)) {
        if (dotNetObject.items.length === 0) {
            return null;
        }
        if (dotNetObject.items.length === 1) {
            return buildJsEffect(dotNetObject.items[0]);
        }

        return dotNetObject.items.map((item: any) => buildJsEffect(item));
    }

    if (hasValue(dotNetObject.scale)) {
        return {
            value: dotNetObject.value,
            scale: dotNetObject.scale
        };
    }

    if (hasValue(dotNetObject.value)) {
        return dotNetObject.value;
    }

    return dotNetObject;
}
