/**
 * The name set like a game's title: "Jimuel Dave" in neon script, RODADO in
 * squeezed capitals filled with the sunset (the skyline and palms printed
 * inside the letters), and the trade along the bottom. A dark copy sits
 * behind the fill as a hard extrude, so it reads on any sky.
 */
export default function Lockup({
  as: Tag = "p",
  size = "hero",
  className = "",
  style,
}: {
  as?: "h1" | "p" | "div";
  size?: "hero" | "load" | "small";
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <Tag className={`lockup lockup--${size} ${className}`} style={style}>
      {Tag === "h1" && <span className="sr-only">Jimuel Dave Rodado, Software Engineer and Computer Engineer</span>}
      <span aria-hidden="true" className="lockup__script">
        Jimuel Dave
      </span>
      <span aria-hidden="true" className="lockup__main">
        <span className="lockup__shade">Rodado</span>
        <span className="lockup__fill">Rodado</span>
      </span>
      <span aria-hidden="true" className="lockup__sub">
        <i />
        Software Engineer
        <b>/</b>
        Computer Engineer
        <i />
      </span>
    </Tag>
  );
}
