export default function JsonLd({ data, id, nonce }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      id={id}
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      nonce={nonce}
    />
  );
}
