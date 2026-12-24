import { buildJsSymbolTableElementTitleGenerated } from './symbolTableElementTitle.gb';
import { buildDotNetSymbolTableElementTitleGenerated } from './symbolTableElementTitle.gb';

export function buildDotNetSymbolTableElementTitle(jsObject: any): any {
    return buildDotNetSymbolTableElementTitleGenerated(jsObject);

}

export function buildJsSymbolTableElementTitle(dotNetObject: any): any {
    return buildJsSymbolTableElementTitleGenerated(dotNetObject);

}
