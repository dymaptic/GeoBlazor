import { buildJsSizeRampElementTitleGenerated } from './sizeRampElementTitle.gb';
import { buildDotNetSizeRampElementTitleGenerated } from './sizeRampElementTitle.gb';

export function buildDotNetSizeRampElementTitle(jsObject: any): any {
    return buildDotNetSizeRampElementTitleGenerated(jsObject);

}

export function buildJsSizeRampElementTitle(dotNetObject: any): any {
    return buildJsSizeRampElementTitleGenerated(dotNetObject);

}
