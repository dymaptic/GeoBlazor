import {Type} from 'protobufjs';
import {
    hasValue,
    loadProtobuf,
    protobufRoot,
    ProtoTypes,
    updateGeometryForProtobuf,
    updateGraphicForProtobuf,
    updateSymbolForProtobuf
} from './arcGisJsInterop';
import {
    arcGisObjectRefs,
    buildEncodedJson,
    generateSerializableJson,
    getComponentVisibility,
    sanitize,
    setComponentVisibility
} from './geoBlazor';
import type {SerializedBinaryReturn, SerializedReturn} from './serializedReturn';
import {buildSerializedBinaryReturn, buildSerializedReturn} from './serializedReturn';
import type {IPropertyWrapper} from './definitions';
import type {ProtoTypeLike} from './protobufGraphicsTraversal';
import {applyProtobufGraphicsFixups} from './protobufGraphicsTraversal';
import {invokeWithReceiver} from './methodInvocation';
import {restoreDecodedClassName} from './decodedClassName';
import {
    decodeCollection,
    decodeMessage,
    encodeCollection,
    getOrCreateCollectionType
} from './protobufCollectionFallback';

// The ArcGIS object a wrapper owns plus the members BaseComponent itself touches. The concrete ArcGIS class
// differs per wrapper, so the shape stays open beyond these; anything crossing the C#/JS boundary is `unknown`
// until the code narrows it.
//
// There is deliberately no index signature here. Every generated wrapper narrows `component` to its own ArcGIS
// class, and those classes carry no index signature, so requiring one made the narrowings unassignable to this
// type — 238 TS2416 errors across the wrappers. Indexed access goes through `componentProperties` instead, and
// `load` returns `unknown` because ArcGIS declares it as `Promise<this>` on most classes, which is not assignable
// to `Promise<void>`.
interface IWrappedComponent {
    loadStatus?: string;
    layer?: unknown;
    load?: () => unknown;
}

// The members BaseComponent touches, read off a component the base cannot type. `component` itself is `object`
// rather than an interface because every concrete ArcGIS type would have to be assignable to that interface, and
// TypeScript rejects a class with no properties in common with an all-optional shape. `object` is assignable from
// all of them, so each generated wrapper can keep narrowing `component` to its own class.
function wrapped<TComponent extends object>(component: TComponent): TComponent & IWrappedComponent {
    return component as TComponent & IWrappedComponent;
}

// base class for components that need to invoke methods with serialized parameters
export default class BaseComponent implements IPropertyWrapper {
    public component: object;
    public geoBlazorId: string | null = null;
    public viewId: string | null = null;
    public layerId: string | null = null;
    
    constructor(component: object) {
        this.component = component;
    }
    
    setProperty(prop: string, value: unknown): void {
        if (prop === 'visible') {
            setComponentVisibility(this.component, value as boolean);
            return;
        }
        (this.component as Record<string, unknown>)[prop] = sanitize(value);
    }
    getProperty(prop: string) {
        if (prop === 'visible') {
            return getComponentVisibility(this.component);
        }
        const value = (this.component as Record<string, unknown>)[prop];

        // A Set crosses to .NET as an empty object, so hand over its members instead.
        return value instanceof Set ? Array.from(value) : value;
    }

    async setLayer(value: unknown): Promise<void> {
        if ('layer' in this.component) {
            const { buildJsLayer } = await import('./layer');
            wrapped(this.component).layer = await buildJsLayer(value, this.layerId, this.viewId);
        }
    }
    
    async getLayer(): Promise<unknown> {
        const component = wrapped(this.component);

        if (hasValue(component.loadStatus) && component.loadStatus === 'not-loaded') {
            await component.load!();
        }
        
        if (!hasValue(component.layer)) {
            return null;
        }

        const { buildDotNetLayer } = await import('./layer');
        return await buildDotNetLayer(component.layer, this.layerId, this.viewId);
    }
    
    unwrap() {
        return this.component;
    }
    
    // The binary return path. A protobuf return is a few bytes for a geometry and a megabyte for a graphics
    // collection, and a stream costs a fixed ~2.5 ms in Server however small the payload is, so a payload that
    // fits under `textThreshold` as base64 crosses as text and only a larger one streams. A caller that passes no
    // threshold keeps the stream for every return, which is what this method did before the envelope existed.
    async invokeSerializedMethod(methodName: string, useStreams: boolean, returnAsProtobuf: boolean,
        protoReturnType: string, textThreshold: number = 0, ...parameters: unknown[])
        : Promise<SerializedBinaryReturn | unknown> {
        const result = await this.invokeWithParsedParameters(methodName, useStreams, parameters);

        if (returnAsProtobuf) {
            // A method that already answered with bytes carries its own payload, so it enters the same envelope;
            // only the non-protobuf path below hands a bare Uint8Array back to .NET.
            const payload = result instanceof Uint8Array
                ? result
                : result instanceof ArrayBuffer
                    ? new Uint8Array(result)
                    : this.serializeProtobufReturnValue(result, protoReturnType);

            return buildSerializedBinaryReturn(payload, textThreshold,
                (bytes: Uint8Array) => DotNet.createJSStreamReference(bytes));
        }

        if (result instanceof ArrayBuffer || result instanceof Uint8Array) {
            return result;
        }

        if (useStreams) {
            return buildEncodedJson(result, true);
        }

        return result;
    }

    // The JSON return path: one interop call that answers with the generateSerializableJson text, or with a stream
    // reference when the text is over `textThreshold` bytes on the wire. .NET picks the threshold per hosting mode;
    // in Server it stays well under SignalR's message size limit. Streaming every return cost a fixed ~5 ms per call
    // in WebAssembly and ~3 ms in Server for the stream round trips, against ~0.1 ms and ~1 ms for the text.
    async invokeSerializedMethodForText(methodName: string, useStreams: boolean, textThreshold: number,
        ...parameters: unknown[]): Promise<SerializedReturn> {
        const result = await this.invokeWithParsedParameters(methodName, useStreams, parameters);
        const isBinary = result instanceof ArrayBuffer || result instanceof Uint8Array;

        return buildSerializedReturn(result, isBinary ? null : generateSerializableJson(result), textThreshold,
            (bytes: Uint8Array) => DotNet.createJSStreamReference(bytes));
    }

    async invokeWithParsedParameters(methodName: string, useStreams: boolean,
        parameters: unknown[]): Promise<unknown> {
        loadProtobuf();
        const methodParams: unknown[] = [];
        for (let i = 0; i < parameters.length; i += 2) {
            const paramType = parameters[i];
            const paramValue = parameters[i + 1];
            methodParams.push(await this.parseParameter(paramType as string, paramValue, useStreams));
        }

        let result = invokeWithReceiver<unknown>(this, methodName, methodParams);
        if (result instanceof Error) {
            throw result;
        }
        if (result instanceof Promise) {
            result = await result;
        }

        return result;
    }

    async invokeVoidSerializedMethod(methodName: string, useStreams: boolean, ...parameters: unknown[]): Promise<void> {
        loadProtobuf();
        const methodParams: unknown[] = [];
        for (let i = 0; i < parameters.length; i += 2) {
            const paramType = parameters[i];
            const paramValue = parameters[i + 1];
            methodParams.push(await this.parseParameter(paramType as string, paramValue, useStreams));
        }

        await invokeWithReceiver(this, methodName, methodParams);
    }

    async parseParameter(paramType: string, paramValue: unknown, useStreams: boolean): Promise<unknown> {
        if (!hasValue(paramValue)) {
            return null;
        }

        if (paramType === 'JsObject') {
            // don't parse JsObjectReferences
            return paramValue;
        }

        if (paramType == 'abortSignal') {
            // abortSignal is a JSObjectReference as well
            return paramValue;
        }

        if (paramType == 'MapView' || paramType == 'SceneView' || paramType == 'View') {
            if (Object.hasOwn(arcGisObjectRefs, paramValue as string)) {
                return arcGisObjectRefs[paramValue as string];
            }
            
            return null;
        }

        if (Array.isArray(paramValue)) {
            const arrayValues: unknown[] = [];
            for (let i = 0; i < paramValue.length; i++) {
                const itemValue = paramValue[i];
                const parsedItem = await this.parseParameter(paramType, itemValue, useStreams);
                arrayValues.push(parsedItem);
            }
            return arrayValues;
        }

        let isArrayType = false;
        if (paramType.endsWith('Collection')) {
            isArrayType = true;
            paramType = paramType.replace('Collection', '');
        }

        // server is sending a stream, could be a protobuf or json stream
        if (typeof paramValue === 'object' && paramValue !== null && Object.hasOwn(paramValue, '_streamPromise')) {
            return restoreDecodedClassName(paramType, await this.parseDotNetStream(paramType, paramValue, isArrayType));
        }

        // server is sending a byte array, should be protobuf, but falls back to json for unknown types
        if (paramValue instanceof Uint8Array) {
            return restoreDecodedClassName(paramType, this.parseDotNetUint8Array(paramType, paramValue, isArrayType));
        }

        if (!isArrayType && this.simpleDotNetTypes.includes(paramType.toLowerCase())) {
            // don't convert simple types, but trim quotes
            if (typeof paramValue === 'string') {
                return paramValue.replace(/^"(.*)"$/, '$1');
            }
            return paramValue;
        }

        // server is sending a string of a non-simple type, should be json
        return restoreDecodedClassName(paramType, this.parseDotNetJson(paramValue as string));
    }

    async parseDotNetStream(typeName: string, streamRef: unknown, isArrayType: boolean): Promise<unknown> {
        const arrayBuffer: ArrayBuffer = await (streamRef as { arrayBuffer(): Promise<ArrayBuffer> }).arrayBuffer();
        if (typeName === 'StreamReference') {
            // don't deserialize this parameter further, it was passed as an intentional stream
            return arrayBuffer;
        }

        const uint8 = new Uint8Array(arrayBuffer);

        return this.parseDotNetUint8Array(typeName, uint8, isArrayType);
    }

    parseDotNetUint8Array(typeName: string, uint8: Uint8Array, isArrayType: boolean): unknown {
        if (Object.hasOwn(ProtoTypes, typeName)) {
            const protoType = ProtoTypes[typeName];

            if (isArrayType) {
                const protoCollectionType = getOrCreateCollectionType(
                    `${typeName}Collection`, protoType.name, ProtoTypes, protobufRoot);

                return decodeCollection(protoCollectionType, uint8, `${typeName}Collection`);
            }

            const decoded = decodeMessage(protoType, uint8, typeName);
            return protoType.toObject(decoded, {
                defaults: false,
                enums: String,
                longs: String,
                arrays: false,
                objects: false
            });
        }

        // Fallback to JSON parsing for simple types
        const decoder = new TextDecoder();
        const text = decoder.decode(uint8);
        return this.parseDotNetJson(text);
    }

    parseDotNetJson(text: string): unknown {
        try {
            // valid JSON must start with { or [
            if (text[0] === '{' || text[0] === '[') {
                if (!hasValue(text)) {
                    return null;
                }

                return JSON.parse(text);
            }

            if (text[0] === '"') {
                // A JSON string literal, such as a union whose set arm is a string. Parse it so its escapes
                // (\u003c for \<, \" and \n) decode; only trimming the quotes left them in the text.
                try {
                    return JSON.parse(text);
                } catch {
                    return text.replace(/^"(.*)"$/, '$1');
                }
            }

            return text;
        } catch (e) {
            console.error(e);
            return null;
        }
    }
    
    serializeProtobufReturnValue(returnValue: unknown, protoReturnType: string): Uint8Array {
        const isNullReturn = !hasValue(returnValue);
        let isArrayType = false;
        if (protoReturnType.endsWith('Collection')) {
            isArrayType = true;
            protoReturnType = protoReturnType.replace('Collection', '');
        }
        if (!isArrayType && isNullReturn) {
            returnValue = {
                isNull: true
            };
        }

        if (Object.hasOwn(ProtoTypes, protoReturnType)) {
            try {
                const protoType = ProtoTypes[protoReturnType];

                if (isArrayType) {
                    const protoCollectionType = getOrCreateCollectionType(
                        `${protoReturnType}Collection`, protoReturnType, ProtoTypes, protobufRoot);

                    if (Array.isArray(returnValue) && returnValue.length > 0) {
                        this.checkObjectForGraphics(protoCollectionType, returnValue, true);
                    }

                    return encodeCollection(protoCollectionType, returnValue);
                }

                this.checkObjectForGraphics(protoType, returnValue, false);

                const encoded = protoType.encode(returnValue).finish();
                // proto3 encodes an all-default message (e.g. a SpatialReference with wkid 0 and no
                // wkt) to 0 bytes, which Blazor's IJSStreamReference rejects ("Length must be a
                // positive value (totalLength)"). Fall back to the isNull sentinel (non-empty) — the
                // C# reader maps IsNull back to null, mirroring the empty-collection handling above.
                if (encoded.length === 0) {
                    return protoType.encode({ isNull: true }).finish();
                }
                return encoded;
            } catch (e) {
                console.error(e);
                throw e;
            }
        }
        
        return buildEncodedJson(returnValue, true);
    }
    
    checkObjectForGraphics(protoType: ProtoTypeLike, returnValue: unknown, isArrayType: boolean): void {
        applyProtobufGraphicsFixups(
            protoType,
            // A collection's value arrives as the bare array; wrap it under the collection message's
            // `items` field so the walk reads the shape that protobuf type declares.
            isArrayType ? { items: returnValue } : returnValue,
            (typeName: string, value: unknown) => this.updateGraphicsForProtobuf(typeName, value),
            (typeName: string) => {
                const candidate = ProtoTypes[typeName];
                return candidate instanceof Type ? candidate : undefined;
            });
    }
    
    updateGraphicsForProtobuf(protoTypeName: string, value: unknown): boolean {
        switch (protoTypeName) {
            case 'Graphic':
                updateGraphicForProtobuf(value as Parameters<typeof updateGraphicForProtobuf>[0], null);
                return true;
            case 'Geometry':
                updateGeometryForProtobuf(value);
                return true;
            case 'Symbol':
                updateSymbolForProtobuf(value);
                return true;
            default:
                return false;
        }
    }

    createAbortControllerAndSignal() {
        const controller = new AbortController();
        const signal = controller.signal;
        return {
            abortControllerRef: DotNet.createJSObjectReference(controller),
            abortSignalRef: DotNet.createJSObjectReference(signal)
        };
    }

    simpleDotNetTypes = ['int32', 'int64', 'long', 'decimal', 'double', 'single', 'float', 'int', 'bool',
        'ulong', 'uint', 'ushort', 'byte', 'sbyte', 'char',
        'string', 'datetime', 'dateonly', 'timeonly', 'guid', 'datetimeoffset', 'timespan'];
}
