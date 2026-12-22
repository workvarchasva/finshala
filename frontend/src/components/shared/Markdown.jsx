import ReactMarkdown from "react-markdown";

const components = {
  h1: (props) => <h2 className="mt-10 text-3xl font-black tracking-tight text-ink" {...props} />,
  h2: (props) => (
    <h2 className="mt-10 text-2xl font-extrabold tracking-tight text-ink" {...props} />
  ),
  h3: (props) => <h3 className="mt-8 text-xl font-extrabold tracking-tight text-ink" {...props} />,
  p: (props) => <p className="text-base leading-relaxed text-ink/80" {...props} />,
  ul: (props) => (
    <ul className="list-disc space-y-2 pl-6 text-base leading-relaxed text-ink/80" {...props} />
  ),
  ol: (props) => (
    <ol className="list-decimal space-y-2 pl-6 text-base leading-relaxed text-ink/80" {...props} />
  ),
  a: (props) => (
    <a
      className="font-bold text-mint-dark underline-offset-4 hover:underline"
      rel="noopener noreferrer"
      {...props}
    />
  ),
  strong: (props) => <strong className="font-extrabold text-ink" {...props} />,
  blockquote: (props) => (
    <blockquote
      className="border-l-4 border-mint pl-5 text-base italic leading-relaxed text-ink/70"
      {...props}
    />
  ),
  img: ({ alt, ...props }) => (
    <img alt={alt ?? ""} loading="lazy" className="w-full rounded-2xl" {...props} />
  ),
  code: (props) => (
    <code className="rounded bg-cream px-1.5 py-0.5 text-sm font-bold text-forest" {...props} />
  ),
};

export default function Markdown({ children }) {
  return (
    <div className="space-y-6">
      <ReactMarkdown components={components}>{children}</ReactMarkdown>
    </div>
  );
}
