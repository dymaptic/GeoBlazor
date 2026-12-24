import { hasValue } from './geoBlazor';

export function buildJsIGoToOptions3DEasing(dotNetObject: any): any {
    if (hasValue(dotNetObject.easingValue)) {
        return dotNetObject.easingValue;
    }

    if (hasValue(dotNetObject.hasEasingFunction) && dotNetObject.hasEasingFunction) {
        return (t: number, duration: number) => {
            const func = new Function('t', 'duration', dotNetObject.jsEasingFunction);
            return func(t, duration);
        };
    }

    return undefined;
}