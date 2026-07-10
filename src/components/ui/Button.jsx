import "./Button.css";

/**
 * Button — also renders as <a> when `href` is provided.
 * variant: 'primary' | 'ghost' | 'link'
 */
export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  icon = null,
  type = "button",
  disabled = false,
  target,
  rel,
  className = "",
}) {
  const classes = `btn btn--${variant} ${className}`.trim();
  const content = (
    <>
      <span>{children}</span>
      {icon && <span className="btn__icon">{icon}</span>}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} target={target} rel={rel}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {content}
    </button>
  );
}
