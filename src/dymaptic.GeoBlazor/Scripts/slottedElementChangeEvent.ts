import { buildDotNetSlottedElementChangeEventGenerated } from './slottedElementChangeEvent.gb';
import { buildJsSlottedElementChangeEventGenerated } from './slottedElementChangeEvent.gb';

export function buildDotNetSlottedElementChangeEvent(jsObject: any): any {
    return buildDotNetSlottedElementChangeEventGenerated(jsObject);
}

export function buildJsSlottedElementChangeEvent(dotNetObject: any): any {
    return buildJsSlottedElementChangeEventGenerated(dotNetObject);
}
