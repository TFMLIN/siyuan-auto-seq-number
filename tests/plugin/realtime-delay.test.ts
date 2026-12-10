import test from "node:test";
import assert from "node:assert/strict";

import {
    DEFAULT_REALTIME_UPDATE_DELAY,
    MAX_REALTIME_UPDATE_DELAY,
    normalizeRealtimeUpdateDelay,
} from "../../src/plugin/realtime_delay";

test("returns the configured delay within range", () => {
    assert.equal(normalizeRealtimeUpdateDelay(0), 0);
    assert.equal(normalizeRealtimeUpdateDelay(300), 300);
    assert.equal(normalizeRealtimeUpdateDelay(2000), 2000);
});

test("rounds and clamps out-of-range values", () => {
    assert.equal(normalizeRealtimeUpdateDelay(-50), 0);
    assert.equal(normalizeRealtimeUpdateDelay(12.6), 13);
    assert.equal(normalizeRealtimeUpdateDelay(999999), MAX_REALTIME_UPDATE_DELAY);
});

test("falls back to default for invalid values", () => {
    assert.equal(normalizeRealtimeUpdateDelay(undefined), DEFAULT_REALTIME_UPDATE_DELAY);
    assert.equal(normalizeRealtimeUpdateDelay("abc"), DEFAULT_REALTIME_UPDATE_DELAY);
    assert.equal(normalizeRealtimeUpdateDelay(null), DEFAULT_REALTIME_UPDATE_DELAY);
});
