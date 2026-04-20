export type VariantMap<T extends string> = Record<T, string>;

export function resolveVariant<T extends string>(
    map: VariantMap<T>,
    key: T,
    fallback?: T
): string {
    if (map[key]) {
        return map[key];
    }

    if (fallback && map[fallback]) {
        return map[fallback];
    }

    return "";
}
