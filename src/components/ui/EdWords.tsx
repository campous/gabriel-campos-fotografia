/** Primeira palavra em caixa alta, o resto em itálico: o par tipográfico do site. */
export function EdWords({ text }: { text: string }) {
  const [first, ...rest] = text.split(" ");
  return (
    <>
      <span className="ed-caps">{first}</span>
      {rest.length ? (
        <>
          {" "}
          <span className="ed-italic">{rest.join(" ")}</span>
        </>
      ) : null}
    </>
  );
}
