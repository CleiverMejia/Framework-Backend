import type { Route } from "../interface/route";

export class Metadata {
    private static weakMap: WeakMap<Function, Route> = new WeakMap();

    public static set(target: Function, value: Route) {
        Metadata.weakMap.set(target, value);
    }

    public static get(target: Function) {
        return Metadata.weakMap.get(target);
    }
}