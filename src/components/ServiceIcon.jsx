import { SERVICES } from "../data/services";

/**
 * Renders a service's custom PNG icon when available, falling back to its emoji.
 */
export default function ServiceIcon({ service, serviceId, fallbackEmoji, alt, size = 28, style = {} }) {
  const resolved = service || (serviceId ? SERVICES.find((s) => s.id === serviceId) : null);
  const iconSrc = resolved?.icon;
  const emoji = resolved?.emoji || fallbackEmoji || "🛡️";

  if (iconSrc) {
    return (
      <img
        src={iconSrc}
        alt={alt || resolved?.title || "Service icon"}
        style={{
          width: size,
          height: size,
          objectFit: "contain",
          borderRadius: iconSrc.endsWith(".jpg") ? "22%" : undefined,
          display: "inline-block",
          verticalAlign: "middle",
          flexShrink: 0,
          ...style,
        }}
      />
    );
  }

  return (
    <span
      style={{
        fontSize: size,
        lineHeight: 1,
        display: "inline-block",
        verticalAlign: "middle",
        ...style,
      }}
    >
      {emoji}
    </span>
  );
}
