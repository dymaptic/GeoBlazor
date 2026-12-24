import { buildDotNetCategoryGenerated } from './category.gb';
import { buildJsCategoryGenerated } from './category.gb';

export function buildDotNetCategory(jsObject: any): any {
    return buildDotNetCategoryGenerated(jsObject);
}

export function buildJsCategory(dotNetObject: any): any {
    return buildJsCategoryGenerated(dotNetObject);
}
