export function CourtyardDiagram({ framed = false }: { framed?: boolean }) {
  return (
    <figure className="m-0">
      <svg
        viewBox={framed ? "70 130 620 520" : "0 0 720 860"}
        role="img"
        aria-label="Diagram of a two-volume courtyard house with a flat roof and a recessed ground floor. Not a measured drawing."
        className="h-auto w-full"
        fill="none"
      >
        <path d="M48 790H680" stroke="#202521" strokeWidth="1" />
        <path d="M86 150V790" stroke="#A66B43" strokeWidth="1" />
        <path d="M78 210H94M78 430H94M78 620H94M78 790H94" stroke="#A66B43" strokeWidth="1" />
        <path d="M128 248H500" stroke="#202521" strokeWidth="1.4" />
        <path d="M148 268H480V790H148Z" stroke="#202521" strokeWidth="1.4" />
        <path d="M148 292H480" stroke="#202521" strokeWidth="0.8" />
        <path d="M148 620H480" stroke="#202521" strokeWidth="1" />
        <path d="M190 620V790M270 620V790M400 620V790" stroke="#202521" strokeWidth="1" />
        <path d="M188 360H440M188 404H440" stroke="#202521" strokeWidth="1" />
        <path d="M230 360V404M300 360V404M370 360V404" stroke="#202521" strokeWidth="0.8" />
        <path d="M188 470H440M188 514H440" stroke="#202521" strokeWidth="1" />
        <path d="M250 470V514M340 470V514" stroke="#202521" strokeWidth="0.8" />
        <path d="M480 168H640V790H480" stroke="#202521" strokeWidth="1.4" />
        <path d="M468 168H652" stroke="#202521" strokeWidth="1.4" />
        <path d="M548 230V560" stroke="#202521" strokeWidth="1" />
        <path d="M528 230H568M528 560H568" stroke="#202521" strokeWidth="1" />
        <path d="M500 430H620" stroke="#DCD8CE" strokeWidth="6" />
        <path d="M148 790H640" stroke="#202521" strokeWidth="1.4" />
        <text x="104" y="204" fill="#555E56" fontSize="13" fontFamily="ui-monospace, monospace">
          01
        </text>
        <text x="104" y="424" fill="#555E56" fontSize="13" fontFamily="ui-monospace, monospace">
          02
        </text>
        <text x="104" y="614" fill="#555E56" fontSize="13" fontFamily="ui-monospace, monospace">
          03
        </text>
      </svg>
      {framed ? null : (
        <figcaption className="meta mt-3 max-w-[36ch]">
          Diagram of a courtyard house. Not a measured drawing and not a client project.
        </figcaption>
      )}
    </figure>
  );
}
