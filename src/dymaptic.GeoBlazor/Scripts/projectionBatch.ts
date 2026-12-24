// Shares the per-object projections of callbacks that ArcGIS starts together over one array. Kept free of ArcGIS
// imports so the sharing rules can be unit tested.
//
// ArcGIS runs `items.map(filterFunction)`: N callbacks start in one synchronous loop and all receive the same array.
// Each callback projects its `item` and every member of `array` for .NET, which is N * (N + 1) projections of N
// objects, and each projection asks the .NET view for ids. One batch lets the callbacks that overlap on an array
// project each object once.

export type ProjectionBatchWork<T> = (project: ProjectFunction) => Promise<T>;

// Projects `source` with `convert`, or reuses the projection another callback of the batch already started. `kind`
// names the conversion (the builder), so one object can be projected by two builders without one answering for the
// other.
export type ProjectFunction = (kind: string, source: unknown, convert: ConvertFunction) => Promise<any>;

export type ConvertFunction = (source: any) => Promise<any>;

interface ProjectionBatch {
    // Callbacks whose conversions have not settled yet. The batch is dropped when this reaches zero, so a callback
    // that starts after the conversions settled projects fresh state.
    active: number;
    projections: Map<string, Map<unknown, Promise<any>>>;
}

export interface ProjectionBatches {
    // Runs one callback's conversions inside the batch of `array`. The caller joins synchronously, before any await,
    // so callbacks started in one loop always overlap. The batch is released when `work` settles, not when the .NET
    // call that follows returns. A null or non-object `array` has nothing to share and runs unshared.
    run: <T>(array: unknown, work: ProjectionBatchWork<T>) => Promise<T>;
}

// One registry per emitted callback closure. The closure belongs to one builder call, so the registry is scoped to
// the callback owner, the converted type, and the layer and view the closure captured without further keys.
export function createProjectionBatches(): ProjectionBatches {
    const batches: WeakMap<object, ProjectionBatch> = new WeakMap<object, ProjectionBatch>();

    return {
        run: async <T>(array: unknown, work: ProjectionBatchWork<T>): Promise<T> => {
            if (typeof array !== 'object' || array === null) {
                return await work((_kind: string, source: unknown, convert: ConvertFunction): Promise<any> =>
                    convert(source));
            }

            let batch: ProjectionBatch | undefined = batches.get(array);

            if (batch === undefined) {
                batch = { active: 0, projections: new Map<string, Map<unknown, Promise<any>>>() };
                batches.set(array, batch);
            }

            const joined: ProjectionBatch = batch;
            joined.active++;

            try {
                return await work((kind: string, source: unknown, convert: ConvertFunction): Promise<any> =>
                    projectShared(joined, kind, source, convert));
            } finally {
                if (--joined.active === 0 && batches.get(array) === joined) {
                    batches.delete(array);
                }
            }
        }
    };
}

async function projectShared(batch: ProjectionBatch, kind: string, source: unknown,
    convert: ConvertFunction): Promise<any> {
    let byObject: Map<unknown, Promise<any>> | undefined = batch.projections.get(kind);

    if (byObject === undefined) {
        byObject = new Map<unknown, Promise<any>>();
        batch.projections.set(kind, byObject);
    }

    const existing: Promise<any> | undefined = byObject.get(source);

    if (existing !== undefined) {
        try {
            return await existing;
        } catch {
            // The projection this callback waited on failed. Another callback's failure is not this callback's own,
            // so it projects the object itself, which is what it would have done without sharing.
            return await convert(source);
        }
    }

    const projection: Promise<any> = convert(source);
    byObject.set(source, projection);

    try {
        return await projection;
    } catch (error) {
        // A failed projection is never kept, so a retry in the same batch converts again.
        if (byObject.get(source) === projection) {
            byObject.delete(source);
        }

        throw error;
    }
}
