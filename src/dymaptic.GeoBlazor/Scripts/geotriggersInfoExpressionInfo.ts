import { buildJsGeotriggersInfoExpressionInfoGenerated } from './geotriggersInfoExpressionInfo.gb';
import { buildDotNetGeotriggersInfoExpressionInfoGenerated } from './geotriggersInfoExpressionInfo.gb';

export function buildDotNetGeotriggersInfoExpressionInfo(jsObject: any): any {
    return buildDotNetGeotriggersInfoExpressionInfoGenerated(jsObject);
}

export function buildJsGeotriggersInfoExpressionInfo(dotNetObject: any): any {
    return buildJsGeotriggersInfoExpressionInfoGenerated(dotNetObject);
}
