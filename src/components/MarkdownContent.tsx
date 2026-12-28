import ReactMarkdown from 'react-markdown';

interface MarkdownContentProps {
  content: string[];
}

export default function MarkdownContent({ content }: MarkdownContentProps) {
  return (
    <div className="markdown-content">
      <ReactMarkdown>{content.join('\n\n')}</ReactMarkdown>
    </div>
  );
}
