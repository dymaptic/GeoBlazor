import { buildDotNetSearchIndexAnalyzerGenerated } from './searchIndexAnalyzer.gb';
import { buildJsSearchIndexAnalyzerGenerated } from './searchIndexAnalyzer.gb';

export function buildDotNetSearchIndexAnalyzer(jsObject: any): any {
    return buildDotNetSearchIndexAnalyzerGenerated(jsObject);
}

export function buildJsSearchIndexAnalyzer(dotNetObject: any): any {
    return buildJsSearchIndexAnalyzerGenerated(dotNetObject);
}
