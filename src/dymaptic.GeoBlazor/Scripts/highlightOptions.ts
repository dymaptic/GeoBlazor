import { buildDotNetHighlightOptionsGenerated } from './highlightOptions.gb';
import { buildJsHighlightOptionsGenerated } from './highlightOptions.gb';

export function buildJsHighlightOptions(dotNetObject: any): any {
    return buildJsHighlightOptionsGenerated(dotNetObject);
}

export function buildDotNetHighlightOptions(jsObject: any): any {
    return buildDotNetHighlightOptionsGenerated(jsObject);
}
