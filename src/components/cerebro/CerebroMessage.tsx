import type { CerebroMessage as MessageType } from '@/hooks/useCerebro';
import styles from './CerebroMessage.module.css';

interface CerebroMessageProps {
  message: MessageType;
}

function formatContent(content: string) {
  // Simple markdown-like rendering
  const lines = content.split('\n');
  return lines.map((line, i) => {
    // Bold
    let processed = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Inline code
    processed = processed.replace(/`(.*?)`/g, '<code>$1</code>');

    if (line.startsWith('• ') || line.startsWith('- ')) {
      return <li key={i} className={styles.listItem} dangerouslySetInnerHTML={{ __html: processed.slice(2) }} />;
    }
    if (/^\d+\.\s/.test(line)) {
      return <li key={i} className={styles.listItem} dangerouslySetInnerHTML={{ __html: processed.replace(/^\d+\.\s/, '') }} />;
    }
    if (line.trim() === '') {
      return <br key={i} />;
    }
    return <p key={i} className={styles.paragraph} dangerouslySetInnerHTML={{ __html: processed }} />;
  });
}

export function CerebroMessage({ message }: CerebroMessageProps) {
  const isUser = message.role === 'user';

  return (
    <div className={`${styles.message} ${isUser ? styles.user : styles.assistant}`}>
      <div className={styles.bubble}>
        <div className={styles.content}>{formatContent(message.content)}</div>
      </div>
      {!isUser && message.sources && message.sources.length > 0 && (
        <div className={styles.sources}>
          Sources: {message.sources.join(' · ')}
        </div>
      )}
    </div>
  );
}
