import { Children, cloneElement, isValidElement, type ElementType, type ReactElement, type ReactNode } from "react";

type Mode = "chars" | "words";

/**
 * Divide il testo in lettere o parole dentro una maschera, lato server.
 * Mantiene i tag interni (<em>, <b>, span.soft). L'animazione parte quando
 * l'elemento riceve la classe `is-in` (vedi Motion.tsx).
 */
function splitNode(node: ReactNode, mode: Mode, counter: { i: number }, key: string): ReactNode {
  if (typeof node === "string") {
    const parts = mode === "chars" ? [...node] : node.split(/(\s+)/);
    return parts.map((p, j) => {
      if (!p) return null;
      if (/^\s+$/.test(p)) return p;
      const delay = counter.i++ * (mode === "chars" ? 0.045 : 0.03);
      return (
        <span key={`${key}-${j}`} className={mode === "chars" ? "ch" : "w"}>
          <span style={{ transitionDelay: `${delay.toFixed(3)}s` }}>{p}</span>
        </span>
      );
    });
  }
  if (isValidElement<{ children?: ReactNode }>(node)) {
    const el = node as ReactElement<{ children?: ReactNode }>;
    return cloneElement(el, { key }, Children.map(el.props.children, (c, j) => splitNode(c, mode, counter, `${key}-${j}`)));
  }
  return node;
}

export function Split({
  as: Tag = "div",
  mode = "words",
  className,
  children,
  ...rest
}: {
  as?: ElementType;
  mode?: Mode;
  className?: string;
  children: ReactNode;
} & Record<string, unknown>) {
  const counter = { i: 0 };
  return (
    <Tag className={className} data-split="" {...rest}>
      {Children.map(children, (c, j) => splitNode(c, mode, counter, String(j)))}
    </Tag>
  );
}
