export const DEFAULT_REALTIME_UPDATE_DELAY = 300;
export const MIN_REALTIME_UPDATE_DELAY = 0;
export const MAX_REALTIME_UPDATE_DELAY = 10000;

/**
 * 归一化用户设置的实时更新延迟（毫秒）。
 * 0 表示在编辑事件后立即更新；无效值回退到默认值。
 */
export function normalizeRealtimeUpdateDelay(value: unknown): number {
    if (value === null || value === undefined || value === "" || typeof value === "object") {
        return DEFAULT_REALTIME_UPDATE_DELAY;
    }

    const parsed = Number(value);
    if (!Number.isFinite(parsed)) {
        return DEFAULT_REALTIME_UPDATE_DELAY;
    }

    return Math.min(
        MAX_REALTIME_UPDATE_DELAY,
        Math.max(MIN_REALTIME_UPDATE_DELAY, Math.round(parsed))
    );
}
