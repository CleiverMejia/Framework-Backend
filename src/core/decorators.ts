import { Method } from "../enum/method";
import { Metadata } from "./metadata";

function Controller(path: string) {
  return function (constructor: Function) {
    Metadata.set(constructor, { method: Method.GET, path });
  };
}

function Get(path?: string) {
  return function <This, Args extends any[], Return>(
    value: (this: This, ...args: Args) => Return,
    context: ClassMethodDecoratorContext,
  ) {
    Metadata.set(value, {
      method: Method.GET,
      path: path ?? "",
    });

    return value;
  };
}

export { Controller, Get };
