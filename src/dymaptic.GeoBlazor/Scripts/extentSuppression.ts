// Per-view ownership of the extent-notification suppression used while the code is moving a view.
//
// The suppression used to be one module-wide counter, so a programmatic navigation on one map — and especially an
// awaited `goTo` — muted the extent notifications of every other map on the page. Each view owns its own count here,
// so one map's navigation can never suppress another map's reports.
//
// No imports on purpose: `Scripts/__tests__/extentSuppression.test.ts` loads this file directly and runs it on
// Node with type stripping and no ArcGIS SDK, and a module that pulled in the SDK could not be loaded there.
//
// `SuppressionKey` is the view object in the library. The tests use plain objects.

export type SuppressionKey = object;

const suppressions = new WeakMap<SuppressionKey, number>();

export function suppressExtentNotifications(key: SuppressionKey | null | undefined): void {
    if (key === null || key === undefined) return;

    suppressions.set(key, (suppressions.get(key) ?? 0) + 1);
}

export function releaseExtentNotifications(key: SuppressionKey | null | undefined): void {
    if (key === null || key === undefined) return;

    const remaining = (suppressions.get(key) ?? 0) - 1;

    if (remaining > 0) {
        suppressions.set(key, remaining);
    } else {
        suppressions.delete(key);
    }
}

export function isExtentNotificationSuppressed(key: SuppressionKey | null | undefined): boolean {
    return key !== null && key !== undefined && suppressions.has(key);
}

/**
 * Counts `operation` as one programmatic navigation of `key`: notifications for that view are suppressed while it runs,
 * released when it settles, and released once more from a watchdog so a navigation whose promise never settles — a
 * destroyed view, a target ArcGIS never reaches — cannot leave the view muted for the rest of the page's life. The
 * release is idempotent, so a late settlement cannot release a second time and a watchdog cannot steal a newer
 * navigation's suppression.
 */
export async function withAwaitedSuppression<T>(key: SuppressionKey | null | undefined,
    operation: () => Promise<T>, watchdogMilliseconds: number): Promise<T> {
    suppressExtentNotifications(key);

    let released = false;

    const release = (): void => {
        if (released) return;
        released = true;
        releaseExtentNotifications(key);
    };

    const watchdog = setTimeout(release, watchdogMilliseconds);

    try {
        return await operation();
    } finally {
        clearTimeout(watchdog);
        release();
    }
}

/**
 * A release that runs once. Used where one acquisition has more than one way to end — a build that settles or reaches
 * its deadline — so the second way cannot release a count that belongs to a navigation.
 */
export function createOneShotRelease(key: SuppressionKey): () => void {
    let released = false;

    return (): void => {
        if (released) return;
        released = true;
        releaseExtentNotifications(key);
    };
}
