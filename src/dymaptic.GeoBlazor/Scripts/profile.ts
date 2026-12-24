import { buildDotNetProfileGenerated } from './profile.gb';
import { buildJsProfileGenerated } from './profile.gb';

export function buildDotNetProfile(jsObject: any): any {
    return buildDotNetProfileGenerated(jsObject);
}

export function buildJsProfile(dotNetObject: any): any {
    return buildJsProfileGenerated(dotNetObject);
}
