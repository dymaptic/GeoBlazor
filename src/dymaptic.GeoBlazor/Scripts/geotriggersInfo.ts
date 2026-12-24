import { buildDotNetGeotriggersInfoGenerated } from './geotriggersInfo.gb';
import { buildJsGeotriggersInfoGenerated } from './geotriggersInfo.gb';
export function buildJsGeotriggersInfo(dotNetObject: any): any {
    return buildJsGeotriggersInfoGenerated(dotNetObject);
}

export function buildDotNetGeotriggersInfo(jsObject: any): any {
    return buildDotNetGeotriggersInfoGenerated(jsObject);
}
