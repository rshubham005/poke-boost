import { parseMarkdown } from '@/lib/format';
import { cn } from '@/lib/cn';

/**
 * Renders the light markdown used in product descriptions and FAQ answers.
 *
 * Goes through the parser in lib/format.ts and renders real React elements —
 * there is no dangerouslySetInnerHTML anywhere in this codebase, so
 * client-supplied copy can never inject markup.
 */
export function Markdown({ source, className }: { source: string; className?: string }) {
  const blocks = parseMarkdown(source);

  return (
    <div className={cn('space-y-4', className)}>
      {blocks.map((block, index) =>
        block.type === 'list' ? (
          <ul key={index} className="space-y-2">
            {block.items.map((item, itemIndex) => (
              <li key={itemIndex} className="text-body text-mute flex gap-3">
                <span
                  aria-hidden="true"
                  className="text-accent mt-2 h-1 w-1 shrink-0 rounded-full bg-current"
                />
                <span>
                  {item.map((span, spanIndex) =>
                    span.bold ? (
                      <strong key={spanIndex} className="text-bone font-semibold">
                        {span.text}
                      </strong>
                    ) : (
                      <span key={spanIndex}>{span.text}</span>
                    ),
                  )}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p key={index} className="text-body text-mute">
            {block.spans.map((span, spanIndex) =>
              span.bold ? (
                <strong key={spanIndex} className="text-bone font-semibold">
                  {span.text}
                </strong>
              ) : (
                <span key={spanIndex}>{span.text}</span>
              ),
            )}
          </p>
        ),
      )}
    </div>
  );
}
