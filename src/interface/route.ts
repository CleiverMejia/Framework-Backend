import type { Method } from "../enum/method"

export interface Route {
    method: Method
    path: string,
    handler?: Function
}