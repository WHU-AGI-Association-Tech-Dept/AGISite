export default function PageHeading({ english, title, description }: { english: string; title: string; description?: string }) {
  return <header className="page-heading shell"><p className="eyebrow">{english}</p><h1>{title}</h1>{description && <p className="page-description">{description}</p>}</header>;
}
