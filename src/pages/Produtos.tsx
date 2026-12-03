import type { CSSProperties } from "react";
import { Icon } from "../components/Icon";
import type { IconName } from "../components/icon-data";
import { CtaCard } from "../components/CtaCard";
import { whatsUrl } from "../config";
import { REDES, type Rede } from "../components/social-icons";

/**
 * Nossos produtos: produtos digitais criados e mantidos pela apantech.
 * Para adicionar ou editar um produto, mexa só na lista PRODUTOS; o primeiro aparece em destaque.
 * Sem "link", o botão vira "Em breve". "redes" é opcional: cada rede vira um botão com o ícone dela.
 */
type Status = "no-ar" | "beta" | "em-breve";
type Produto = {
  id: string; nome: string; categoria: string; icon: IconName; status: Status;
  resumo: string; recursos: string[]; link?: string;
  redes?: Partial<Record<Rede, string>>; // ex.: { instagram: "https://instagram.com/produto" }
};

const STATUS: Record<Status, string> = { "no-ar": "No ar", beta: "Em beta", "em-breve": "Em desenvolvimento" };

// TEXTOS DE EXEMPLO: trocar pelas informações reais de cada produto
const PRODUTOS: Produto[] = [
  { id: "produto-1", nome: "Nome do produto", categoria: "Categoria do produto", icon: "sparkles", status: "no-ar", link: "#",
    resumo: "Uma ou duas frases explicando o que o produto resolve e para quem ele é. Aqui vale ser direto: o problema, o resultado e o público.",
    recursos: ["Recurso principal", "Outro recurso importante", "Mais um recurso", "Diferencial do produto"],
    redes: { instagram: "#", linkedin: "#", youtube: "#" } },
  { id: "produto-2", nome: "Nome do produto", categoria: "Categoria", icon: "database", status: "no-ar", link: "#",
    resumo: "Frase curta sobre o que o produto faz e para quem é.",
    recursos: ["Recurso principal", "Outro recurso", "Mais um recurso"],
    redes: { instagram: "#", whatsapp: "#" } },
  { id: "produto-3", nome: "Nome do produto", categoria: "Categoria", icon: "chart-column", status: "beta", link: "#",
    resumo: "Frase curta sobre o que o produto faz e para quem é.",
    recursos: ["Recurso principal", "Outro recurso", "Mais um recurso"] },
  { id: "produto-4", nome: "Nome do produto", categoria: "Categoria", icon: "smartphone", status: "em-breve",
    resumo: "Frase curta sobre o que o produto faz e para quem é.",
    recursos: ["Recurso principal", "Outro recurso", "Mais um recurso"] },
];

const d = (n: number) => ({ ["--d" as string]: n }) as CSSProperties;

/** Ilustração genérica de tela do produto (troca por um print real quando houver). */
function Preview({ p }: { p: Produto }) {
  return (
    <div className="prod__preview dots" aria-hidden="true">
      <div className="prod__screen">
        <div className="prod__bar"><i /><i /><i /></div>
        <div className="prod__ui">
          <span className="prod__ui-side"><i /><i /><i /><i /></span>
          <span className="prod__ui-main">
            <b /><span className="prod__ui-kpis"><i /><i /><i /></span><span className="prod__ui-chart" />
          </span>
        </div>
      </div>
      <span className="prod__logo"><Icon name={p.icon} /></span>
    </div>
  );
}

function Card({ p, destaque }: { p: Produto; destaque?: boolean }) {
  return (
    <article className={`prod${destaque ? " prod--destaque" : ""}`} id={p.id} aria-labelledby={`${p.id}-t`}>
      <Preview p={p} />
      <div className="prod__body">
        <div className="prod__meta">
          <span className="prod__cat"><Icon name={p.icon} />{p.categoria}</span>
          <span className={`prod__status prod__status--${p.status}`}><i />{STATUS[p.status]}</span>
        </div>
        <h2 id={`${p.id}-t`}>{p.nome}</h2>
        <p>{p.resumo}</p>
        <ul className="prod__feats">
          {p.recursos.map((r) => <li key={r}><Icon name="check" />{r}</li>)}
        </ul>
        <div className="prod__actions">
          {p.link
            ? <a className={`btn${destaque ? "" : " btn--outline"}`} href={p.link}>Conhecer o produto<Icon name="chevron-right" /></a>
            : <span className="btn btn--outline is-disabled" aria-disabled="true"><Icon name="clock" />Em breve</span>}
          {p.redes && (
            <ul className="prod__redes" aria-label={`Redes sociais de ${p.nome}`}>
              {(Object.entries(p.redes) as [Rede, string][]).map(([rede, url]) => (
                <li key={rede}>
                  <a className="prod__rede" href={url} target="_blank" rel="noopener" aria-label={REDES[rede].nome} title={REDES[rede].nome}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={REDES[rede].d} /></svg>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </article>
  );
}

export function Produtos() {
  const [principal, ...outros] = PRODUTOS;
  return (
    <>
      <section className="container page-head prods-head reveal">
        <span className="cta-eyebrow" style={d(0)}><span className="sync-dot" />Criados e mantidos pela apantech</span>
        <h1 style={d(1)}>Nossos <span className="accent">produtos</span></h1>
        <p style={d(2)}>Além dos projetos sob medida, a apantech cria e mantém os próprios produtos. Cada um nasceu de um problema real e continua recebendo atualizações da nossa equipe.</p>
        <ul className="prods-facts" style={d(3)}>
          <li><Icon name="shield-check" />Mantidos e atualizados por nós</li>
          <li><Icon name="message-circle" />Suporte direto com quem desenvolve</li>
          <li><Icon name="sparkles" />Novos recursos a cada versão</li>
        </ul>
      </section>

      <section className="container prods" aria-label="Produtos">
        <Card p={principal} destaque />
        <div className="prods__grid" data-reveal="stagger">
          {outros.map((p) => <Card key={p.id} p={p} />)}
        </div>
      </section>

      <section className="container" style={{ paddingBlock: "clamp(24px,4vw,40px) clamp(56px,8vw,104px)" }}>
        <CtaCard>
          <h2>Precisa de algo parecido para a sua empresa?</h2>
          <p>Os mesmos produtos podem ser adaptados, ou a gente constrói um do zero para o seu caso.</p>
          <div className="hero__actions">
            <a className="btn btn--lg" href="/contato.html">Pedir orçamento</a>
            <a className="btn btn--lg btn--outline" href={whatsUrl} target="_blank" rel="noopener"><Icon name="message-circle" />Conversar no WhatsApp</a>
          </div>
        </CtaCard>
      </section>
    </>
  );
}
