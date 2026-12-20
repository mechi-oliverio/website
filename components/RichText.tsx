import { Fragment, type ReactNode } from "react";

/**
 * Renders a string with *italic*, **bold** and ***bold italic*** marks.
 * Keeps project texts in plain strings instead of HTML.
 */
export function RichText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const pattern = /\*\*\*(.+?)\*\*\*|\*\*(.+?)\*\*|\*(.+?)\*/g;
  let last = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    const [, both, bold, italic] = match;
    if (both) {
      parts.push(
        <strong key={match.index}>
          <em>{both}</em>
        </strong>,
      );
    } else if (bold) {
      parts.push(<strong key={match.index}>{bold}</strong>);
    } else {
      parts.push(<em key={match.index}>{italic}</em>);
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));

  return <Fragment>{parts}</Fragment>;
}
