import { buildDotNetOthersCategoryGenerated } from './othersCategory.gb';
import { buildJsOthersCategoryGenerated } from './othersCategory.gb';

export function buildDotNetOthersCategory(jsObject: any): any {
    return buildDotNetOthersCategoryGenerated(jsObject);
}

export function buildJsOthersCategory(dotNetObject: any): any {
    return buildJsOthersCategoryGenerated(dotNetObject);
}
