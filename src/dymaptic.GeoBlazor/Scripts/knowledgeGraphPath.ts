import { buildDotNetKnowledgeGraphPathGenerated } from './knowledgeGraphPath.gb';
import { buildJsKnowledgeGraphPathGenerated } from './knowledgeGraphPath.gb';

export function buildDotNetKnowledgeGraphPath(jsObject: any): any {
    return buildDotNetKnowledgeGraphPathGenerated(jsObject);
}

export function buildJsKnowledgeGraphPath(dotNetObject: any): any {
    return buildJsKnowledgeGraphPathGenerated(dotNetObject);
}
