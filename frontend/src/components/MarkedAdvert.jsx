// The job advert with every recognised skill highlighted where it appears.
export default function MarkedAdvert({ text, mentions, matching }) {
  // The backend counts whole characters, while JavaScript counts an emoji as
  // two, so split into characters before slicing.
  const characters = Array.from(text);
  const parts = [];
  let position = 0;

  for (const { start, end, skill } of mentions) {
    parts.push(characters.slice(position, start).join(""));
    const has = matching.includes(skill);
    parts.push(
      <mark key={start} className={has ? "has" : "gap"}>
        {characters.slice(start, end).join("")}
        <span className="visually-hidden">{has ? " (you have this)" : " (missing)"}</span>
      </mark>
    );
    position = end;
  }
  parts.push(characters.slice(position).join(""));

  return <p className="advert">{parts}</p>;
}
