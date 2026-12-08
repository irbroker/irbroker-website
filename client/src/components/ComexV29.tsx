import type { ComexV29 } from "../data/content";
import { Linha } from "./ProofBand";

// 08/12, item 50: seções da página Comex com o texto do institucional v29 (slides 3, 4, 9 e 13).
// Padrão de relatório: rótulo em Cinzel, título leve, fios finos, sem caixas; nada se move (só os números da faixa, que já
// respeitam o movimento reduzido).

export function ComexNumeros({ dados }: { dados: ComexV29["numeros"] }) {
  return (
    <section className="section comex-secao comex-claro comex-numeros proof-numbers">
      <div className="wrap">
        <p className="comex-rotulo">{dados.rotulo}</p>
        <h2>{dados.titulo}</h2>
        <p className="comex-texto">{dados.texto}</p>
        <Linha itens={dados.itens} classe="proof-escala proof-quatro" />
      </div>
    </section>
  );
}

// Slide 13: fecha a página; o botão "Falar com a Comex Broker" vem logo abaixo, no rodapé.
export function ComexDiagnostico({
  dados,
}: {
  dados: ComexV29["diagnostico"];
}) {
  return (
    <section className="section comex-secao comex-diagnostico">
      <div className="wrap">
        <p className="comex-rotulo">{dados.rotulo}</p>
        <h2>{dados.titulo}</h2>
        <p className="comex-texto">{dados.texto}</p>
        <ul className="diagnostico-itens">
          {dados.itens.map(item => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="diagnostico-convite">{dados.convite}</p>
      </div>
    </section>
  );
}
