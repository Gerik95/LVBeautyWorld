const ACCENT = /\*([^*]+)\*/;

/** Text without accent marks, for metadata. */
export const plainText = (text: string) => text.replace(/\*/g, "");

/** `*…*` becomes the bold italic accent; everything else stays plain text. */
export const RichText = ({ text }: { text: string }) =>
  text.split(ACCENT).map((part, index) =>
    index % 2 ? (
      <em key={index} className="rich-accent">
        {part}
      </em>
    ) : (
      part
    ),
  );
