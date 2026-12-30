import type { CSSProperties } from "react";
import { Icon } from "../components/Icon";
import type { IconName } from "../components/icon-data";
import { CtaCard } from "../components/CtaCard";
import { whatsUrl } from "../config";
import { REDES, type Rede } from "../components/social-icons";
import { asset } from "../lib/utils";

/**
 * Nossos produtos: produtos digitais criados e mantidos pela apantech.
 * Para adicionar ou editar um produto, mexa só na lista PRODUTOS; o primeiro aparece em destaque.
 * Sem "link", o botão vira "Em breve". "redes" é opcional: cada rede vira um botão com o ícone dela.
 * Opcionais: "imagem" (print real da tela, em public/img), "logo" (no lugar do ícone), "cta" (texto do botão)
 * e "nota" (uma linha curta abaixo do botão, como plano grátis ou teste). "cor": a cor da marca do produto, usada
 * na luz da borda, no brilho e no destaque do card (sem ela, o azul da apantech).
 */
type Status = "no-ar" | "beta" | "em-breve";
type Produto = {
  id: string; nome: string; categoria: string; icon: IconName; status: Status;
  resumo: string; recursos: string[]; link?: string;
  imagem?: string; logo?: string; cta?: string; nota?: string; cor?: string;
  logoIcone?: boolean; // true quando o logo já é um ícone completo (com fundo próprio): ocupa o quadrado inteiro
  exemplo?: boolean;   // card de modelo: fica no código, mas não aparece no site
  redes?: Partial<Record<Rede, string>>; // ex.: { instagram: "https://instagram.com/produto" }
};

const STATUS: Record<Status, string> = { "no-ar": "No ar", beta: "Em beta", "em-breve": "Em desenvolvimento" };

const PRODUTOS: Produto[] = [
  // Voku: textos resumidos de https://www.voku.com.br/ (dez/2026); print e logo tirados do próprio site
  { id: "voku", nome: "Voku", categoria: "Gestão para escritórios de arquitetura", icon: "sparkles", status: "no-ar",
    link: "https://www.voku.com.br/", cta: "Conhecer a Voku",
    imagem: "/img/voku-painel.jpg", logo: "/img/voku-logo.svg", logoIcone: true, cor: "#6C49FF", // roxo do logo do Voku
    resumo: "Gestão inteligente para escritórios de arquitetura e design de interiores. Propostas, projetos, renders, tours 360°, obra e financeiro no mesmo lugar, com um portal onde o cliente acompanha tudo e aprova cada etapa, sem criar conta.",
    recursos: ["Proposta com aceite online", "Portal do cliente", "Renders com revisão por versão", "Tours 360°", "Diário de obra", "Financeiro por projeto"],
    nota: "Plano Starter grátis para sempre · planos pagos com 6 dias de teste",
    redes: { instagram: "https://www.instagram.com/usevoku/", linkedin: "https://www.linkedin.com/company/usevoku/posts/" } },
  // Opta Commerce: textos de https://optacommerce.com.br/ (dez/2026); logo e print do painel tirados do site da Opta
  { id: "opta", nome: "Opta Commerce", categoria: "E-commerce", icon: "globe", status: "no-ar",
    link: "https://optacommerce.com.br/", cta: "Conhecer a Opta",
    imagem: "/img/opta-painel.webp", logo: "/img/opta-logo.svg", logoIcone: true, cor: "#0043d0", // azul oficial da Opta
    resumo: "Plataforma de e-commerce para pequenos e médios lojistas: loja virtual com a sua marca, painel de gestão, Pix e cartão pelo Asaas e frete pelo Melhor Envio, tudo no mesmo lugar.",
    recursos: ["Loja com a sua marca", "Pedidos, estoque e clientes", "Pix e cartão pelo Asaas", "Frete pelo Melhor Envio", "Cupons e parceiros", "Assinatura mensal"],
    nota: "Sem mensalidade: 2% por venda paga, mais a tarifa do Asaas" },
  // MODELOS (exemplo: true, escondidos no site): copie um deles para cadastrar um produto novo e tire o "exemplo"
  { id: "produto-3", exemplo: true, nome: "Nome do produto", categoria: "Categoria", icon: "chart-column", status: "beta", link: "#",
    resumo: "Frase curta sobre o que o produto faz e para quem é.",
    recursos: ["Recurso principal", "Outro recurso", "Mais um recurso"] },
  { id: "produto-4", exemplo: true, nome: "Nome do produto", categoria: "Categoria", icon: "smartphone", status: "em-breve",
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
        {p.imagem
          ? <img className="prod__shot" src={asset(p.imagem)} alt="" width={1200} height={750} loading="lazy" decoding="async" />
          : (
            <div className="prod__ui">
              <span className="prod__ui-side"><i /><i /><i /><i /></span>
              <span className="prod__ui-main">
                <b /><span className="prod__ui-kpis"><i /><i /><i /></span><span className="prod__ui-chart" />
              </span>
            </div>
          )}
      </div>
      <span className={`prod__logo${p.logo ? (p.logoIcone ? " prod__logo--icone" : " prod__logo--img") : ""}`}>{p.logo ? <img src={asset(p.logo)} alt="" width={28} height={28} /> : <Icon name={p.icon} />}</span>
    </div>
  );
}

function Card({ p, destaque, invertido }: { p: Produto; destaque?: boolean; invertido?: boolean }) {
  return (
    <article className={`prod${destaque ? " prod--destaque" : ""}${invertido ? " prod--invertido" : ""}`} id={p.id} aria-labelledby={`${p.id}-t`} style={p.cor ? ({ ["--prod" as string]: p.cor }) as CSSProperties : undefined}>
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
            ? <a className={`btn${destaque ? "" : " btn--outline"}`} href={p.link} {...(/^https?:/.test(p.link) ? { target: "_blank", rel: "noopener" } : {})}>{p.cta ?? "Conhecer o produto"}<Icon name="chevron-right" /></a>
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
        {p.nota && <p className="prod__nota"><Icon name="sparkles" />{p.nota}</p>}
      </div>
    </article>
  );
}

export function Produtos() {
  const [principal, ...outros] = PRODUTOS.filter((p) => !p.exemplo);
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
        {/* um produto só além do principal: também largo, com a imagem do outro lado; dois ou mais: grade de cards */}
        {outros.length === 1
          ? <Card p={outros[0]} destaque invertido />
          : outros.length > 1 && (
            <div className="prods__grid" data-reveal="stagger">
              {outros.map((p) => <Card key={p.id} p={p} />)}
            </div>
          )}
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
