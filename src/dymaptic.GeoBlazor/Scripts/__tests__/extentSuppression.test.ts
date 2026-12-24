// Unit tests for the per-view extent-notification suppression. No ArcGIS SDK and no browser: the module takes any
// object as the view key, so a plain object stands in for a MapView.
//
// Runs under `npm test` with the other Scripts tests (Node 24 strips the type annotations itself).

import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
    createOneShotRelease,
    isExtentNotificationSuppressed,
    releaseExtentNotifications,
    suppressExtentNotifications,
    withAwaitedSuppression
} from '../extentSuppression.ts';

test('a suppressed view stays suppressed until every holder releases it', () => {
    const view = {};

    suppressExtentNotifications(view);
    suppressExtentNotifications(view);

    assert.equal(isExtentNotificationSuppressed(view), true);
    releaseExtentNotifications(view);
    assert.equal(isExtentNotificationSuppressed(view), true);
    releaseExtentNotifications(view);
    assert.equal(isExtentNotificationSuppressed(view), false);
});

test('one view\'s awaited navigation does not suppress another view', async () => {
    const navigating = {};
    const other = {};
    let finish: (() => void) | undefined;
    const neverSettling = new Promise<void>((resolve) => {
        finish = resolve;
    });

    const navigation = withAwaitedSuppression(navigating, () => neverSettling, 10_000);

    assert.equal(isExtentNotificationSuppressed(navigating), true);
    assert.equal(isExtentNotificationSuppressed(other), false,
        'a navigation on one map must not mute another map');

    // The other view's own navigation is independent of the first one's.
    suppressExtentNotifications(other);
    assert.equal(isExtentNotificationSuppressed(navigating), true);
    assert.equal(isExtentNotificationSuppressed(other), true);

    finish?.();
    await navigation;

    assert.equal(isExtentNotificationSuppressed(navigating), false);
    assert.equal(isExtentNotificationSuppressed(other), true,
        'releasing the first view must not release the second');
});

test('a navigation whose promise never settles is released by the watchdog', async () => {
    const view = {};

    const navigation = withAwaitedSuppression(view, () => new Promise<void>(() => {}), 20);

    assert.equal(isExtentNotificationSuppressed(view), true);
    await new Promise<void>((resolve) => setTimeout(resolve, 60));

    assert.equal(isExtentNotificationSuppressed(view), false,
        'a never-settling goTo must not keep the view muted');
    assert.equal(isExtentNotificationSuppressed({}), false);

    // The pending operation is never awaited; the assertion above is the point.
    void navigation;
});

test('the release is idempotent, so a late settlement cannot release a newer navigation', async () => {
    const view = {};
    let finish: (() => void) | undefined;
    const first = withAwaitedSuppression(view, () => new Promise<void>((resolve) => {
        finish = resolve;
    }), 20);

    await new Promise<void>((resolve) => setTimeout(resolve, 60));
    assert.equal(isExtentNotificationSuppressed(view), false);

    // A newer navigation takes the view over after the first one was released by its watchdog.
    suppressExtentNotifications(view);

    finish?.();
    await first;

    assert.equal(isExtentNotificationSuppressed(view), true,
        'the first navigation\'s late settlement must not release the newer suppression');
});

test('a rejected navigation releases the view and keeps the rejection', async () => {
    const view = {};
    const failure = new Error('goTo rejected');

    await assert.rejects(
        withAwaitedSuppression(view, () => Promise.reject(failure), 10_000),
        (error: unknown) => error === failure);

    assert.equal(isExtentNotificationSuppressed(view), false);
});

test('the build\'s one-shot release leaves an overlapping navigation\'s suppression in place', () => {
    const view = {};
    const releaseBuild = createOneShotRelease(view);

    // The build takes one count; a navigation takes a second one.
    suppressExtentNotifications(view);
    suppressExtentNotifications(view);

    // The build's deadline fires, then its first settle arrives and calls the same release again.
    releaseBuild();
    releaseBuild();

    assert.equal(isExtentNotificationSuppressed(view), true,
        'the navigation\'s suppression must survive both of the build\'s releases');

    releaseExtentNotifications(view);
    assert.equal(isExtentNotificationSuppressed(view), false);
});
