import { buildDotNetFeaturedGroupGenerated } from './featuredGroup.gb';
import { buildJsFeaturedGroupGenerated } from './featuredGroup.gb';

export function buildDotNetFeaturedGroup(jsObject: any): any {
    return buildDotNetFeaturedGroupGenerated(jsObject);
}

export function buildJsFeaturedGroup(dotNetObject: any): any {
    return buildJsFeaturedGroupGenerated(dotNetObject);
}
