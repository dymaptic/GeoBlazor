import { buildJsGeotriggersInfoFeatureFilterGenerated } from './geotriggersInfoFeatureFilter.gb';
import { buildDotNetGeotriggersInfoFeatureFilterGenerated } from './geotriggersInfoFeatureFilter.gb';

export function buildDotNetGeotriggersInfoFeatureFilter(jsObject: any): any {
    return buildDotNetGeotriggersInfoFeatureFilterGenerated(jsObject);
}

export function buildJsGeotriggersInfoFeatureFilter(dotNetObject: any): any {
    return buildJsGeotriggersInfoFeatureFilterGenerated(dotNetObject);
}
