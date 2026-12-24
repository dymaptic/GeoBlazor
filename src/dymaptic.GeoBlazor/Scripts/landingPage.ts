import { buildDotNetLandingPageGenerated } from './landingPage.gb';
import { buildJsLandingPageGenerated } from './landingPage.gb';

export function buildDotNetLandingPage(jsObject: any): any {
    return buildDotNetLandingPageGenerated(jsObject);
}

export function buildJsLandingPage(dotNetObject: any): any {
    return buildJsLandingPageGenerated(dotNetObject);
}
