import { buildDotNetApplicationProxyGenerated } from './applicationProxy.gb';
import { buildJsApplicationProxyGenerated } from './applicationProxy.gb';

export function buildDotNetApplicationProxy(jsObject: any): any {
    return buildDotNetApplicationProxyGenerated(jsObject);
}

export function buildJsApplicationProxy(dotNetObject: any): any {
    return buildJsApplicationProxyGenerated(dotNetObject);
}
