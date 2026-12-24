import { buildDotNetFindImagesResultGenerated } from './findImagesResult.gb';
import { buildJsFindImagesResultGenerated } from './findImagesResult.gb';

export function buildDotNetFindImagesResult(jsObject: any): any {
    return buildDotNetFindImagesResultGenerated(jsObject);
}

export function buildJsFindImagesResult(dotNetObject: any): any {
    return buildJsFindImagesResultGenerated(dotNetObject);
}
