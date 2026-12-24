import { buildDotNetWCSCoverageBriefGenerated } from './wCSCoverageBrief.gb';
import { buildJsWCSCoverageBriefGenerated } from './wCSCoverageBrief.gb';

export function buildDotNetWCSCoverageBrief(jsObject: any): any {
    return buildDotNetWCSCoverageBriefGenerated(jsObject);
}

export function buildJsWCSCoverageBrief(dotNetObject: any): any {
    return buildJsWCSCoverageBriefGenerated(dotNetObject);
}
