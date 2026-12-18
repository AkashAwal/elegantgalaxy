// Renders a JSON-LD <script>. "<" is escaped so content can never close the tag
// early (the XSS note in the Next.js JSON-LD guide).
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
