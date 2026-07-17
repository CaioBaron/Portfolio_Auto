import { RichText as CMSRichText } from "@graphcms/rich-text-react-renderer";
import { ComponentProps } from "react";

type RichTextProps = ComponentProps<typeof CMSRichText>;

export const RichText = ({ ...props }: RichTextProps) => {
  return (
    <CMSRichText
      {...props}
      renderers={{
        bold: ({ children }) => (
          <b className="text-[var(--text-primary)] font-semibold">{children}</b>
        ),
        ul: ({ children }) => (
          <ul className="list-disc list-inside pl-2 flex flex-col gap-1 my-2">
            {children}
          </ul>
        ),
        ol: ({ children }) => (
          <ol className="list-decimal list-inside pl-2 flex flex-col gap-1 my-2">
            {children}
          </ol>
        ),
        a: ({ children, ...props }) => (
          <a
            {...props}
            className="text-[var(--accent-primary)] hover:underline transition-all font-mono"
          >
            {children}
          </a>
        ),
      }}
    />
  );
};
