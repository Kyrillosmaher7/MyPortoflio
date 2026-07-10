import "./Tag.css";

/**
 * Tag — small pill used for skills, topics, stack items.
 * tone: 'default' | 'signal' | 'cyan'
 */
export default function Tag({ children, tone = "default" }) {
  return <span className={`tag tag--${tone}`}>{children}</span>;
}
