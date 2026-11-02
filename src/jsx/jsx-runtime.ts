/*
 * A framework-less JSX runtime: JSX creates real DOM elements. Use it per
 * file with the pragma
 *
 *     /** @jsxImportSource ../jsx *​/
 *
 * so a component is a function from props to a Node, with no React. Props:
 * `class`/`className`, a `style` object, `on<Event>` listeners, `ref`
 * callbacks, booleans as present/absent attributes, everything else as an
 * attribute. Children may be nodes, strings, numbers, arrays, or
 * null/boolean (ignored).
 */

export type Child = Node | string | number | boolean | null | undefined | readonly Child[]

export interface Props {
  [name: string]: unknown
  children?: Child
}

export type Component<P = Props> = (props: P) => Node

export function Fragment(props: { children?: Child }): DocumentFragment {
  const fragment = document.createDocumentFragment()
  appendChildren(fragment, props.children)
  return fragment
}

export function jsx(type: string | Component, props: Props): Node {
  if (typeof type === 'function') return type(props)
  const el = document.createElement(type)
  const { children, ...rest } = props
  for (const [name, value] of Object.entries(rest)) setProp(el, name, value)
  appendChildren(el, children)
  return el
}

export const jsxs = jsx

function setProp(el: HTMLElement, name: string, value: unknown): void {
  if (value === null || value === undefined || value === false) return
  if (name === 'class' || name === 'className') {
    el.setAttribute('class', String(value))
  } else if (name === 'style' && typeof value === 'object') {
    Object.assign(el.style, value as Partial<CSSStyleDeclaration>)
  } else if (name.startsWith('on') && typeof value === 'function') {
    el.addEventListener(name.slice(2).toLowerCase(), value as EventListener)
  } else if (name === 'ref' && typeof value === 'function') {
    ;(value as (el: HTMLElement) => void)(el)
  } else if (value === true) {
    el.setAttribute(name, '')
  } else {
    el.setAttribute(name, String(value))
  }
}

function appendChildren(parent: Node, child: Child): void {
  if (child === null || child === undefined || typeof child === 'boolean') return
  if (Array.isArray(child)) {
    for (const c of child as readonly Child[]) appendChildren(parent, c)
    return
  }
  parent.appendChild(child instanceof Node ? child : document.createTextNode(String(child)))
}

export declare namespace JSX {
  type Element = Node
  interface IntrinsicElements {
    [tag: string]: Props
  }
  interface ElementChildrenAttribute {
    children: unknown
  }
}
