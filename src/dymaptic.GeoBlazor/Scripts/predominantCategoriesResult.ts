import { buildJsPredominantCategoriesResultGenerated } from './predominantCategoriesResult.gb';
import { buildDotNetPredominantCategoriesResultGenerated } from './predominantCategoriesResult.gb';

export function buildDotNetPredominantCategoriesResult(jsObject: any): any {
    return buildDotNetPredominantCategoriesResultGenerated(jsObject);
}

export function buildJsPredominantCategoriesResult(dotNetObject: any): any {
    return buildJsPredominantCategoriesResultGenerated(dotNetObject);
}
