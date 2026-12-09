"use client";
import { useEffect } from "react";

function isNotFoundError(error: unknown): boolean {
  return (
    error instanceof DOMException &&
    (error.name === "NotFoundError" || error.code === DOMException.NOT_FOUND_ERR)
  );
}

export function GoogleTranslateDomGuard() {
  useEffect(() => {
    const proto = Node.prototype as Node & { __lbTranslateGuard?: boolean };
    if (proto.__lbTranslateGuard) return;
    proto.__lbTranslateGuard = true;

    const origRemove = Node.prototype.removeChild;
    const origInsert = Node.prototype.insertBefore;

    Node.prototype.removeChild = function removeChild<T extends Node>(child: T): T {
      try {
        return origRemove.call(this, child) as T;
      } catch (err) {
        if (isNotFoundError(err)) {
          if (child.parentNode) return origRemove.call(child.parentNode, child) as T;
          return child;
        }
        throw err;
      }
    };

    Node.prototype.insertBefore = function insertBefore<T extends Node>(
      child: T,
      ref: Node | null
    ): T {
      try {
        return origInsert.call(this, child, ref) as T;
      } catch (err) {
        if (isNotFoundError(err)) {
          return origInsert.call(this, child, null) as T;
        }
        throw err;
      }
    };
  }, []);

  return null;
}
