// The element with this id, and only if it is of the type that we expect.
export function find<T extends HTMLElement>(id: string, type: new () => T): T {
  const element = document.getElementById(id);
  if (!(element instanceof type)) throw new Error(`there is no ${type.name} with id "${id}" on this page`);
  return element;
}

// textContent, and never innerHTML: what somebody typed is text, also when it looks like a tag.
export function make<K extends keyof HTMLElementTagNameMap>(tag: K, text = ""): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  element.textContent = text;
  return element;
}
