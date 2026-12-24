import { buildDotNetKnowledgeGraphLayerPropertiesGenerated } from './knowledgeGraphLayerProperties.gb';
import { buildJsKnowledgeGraphLayerPropertiesGenerated } from './knowledgeGraphLayerProperties.gb';

export function buildDotNetKnowledgeGraphLayerProperties(jsObject: any): any {
    return buildDotNetKnowledgeGraphLayerPropertiesGenerated(jsObject);
}

export function buildJsKnowledgeGraphLayerProperties(dotNetObject: any): any {
    return buildJsKnowledgeGraphLayerPropertiesGenerated(dotNetObject);
}
