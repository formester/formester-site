<template>
  <div>
    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-hero" aria-labelledby="fmstr-cmp-jot-hero-heading">
            <div class="fmstr-cmp-jot-hero__inner">
              <span class="fmstr-cmp-jot-hero__eyebrow">Alternativa ao Jotform grátis</span>

              <h1 id="fmstr-cmp-jot-hero-heading" class="fmstr-cmp-jot-hero__heading">
                A alternativa ao Jotform com um
                <span class="fmstr-cmp-jot-hero__heading-accent">gerador de formulários com IA</span> no plano grátis
              </h1>

              <p class="fmstr-cmp-jot-hero__sub">
                O Formester é a alternativa ao Jotform que oferece geração de formulários com IA, PWAs offline e
                pagamentos no plano grátis, com formulários e respostas ilimitados. O plano grátis do Jotform termina em
                5 formulários e 100 respostas por mês, e o plano Gold custa US$ 99 por mês.
              </p>

              <div class="fmstr-cmp-jot-hero__cta-row">
                <a
                  href="https://app.formester.com/users/sign_up?locale=pt"
                  class="fmstr-cmp-jot-hero__btn fmstr-cmp-jot-hero__btn--primary"
                  >Experimente o Formester grátis</a
                >
                <a :href="lp('/pricing/')" class="fmstr-cmp-jot-hero__btn fmstr-cmp-jot-hero__btn--ghost">Ver preços</a>
              </div>

              <div class="fmstr-cmp-jot-hero__meta">
                <svg
                  class="fmstr-cmp-jot-hero__meta-check"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
                <span>Grátis para sempre</span>
                <span class="fmstr-cmp-jot-hero__meta-dot" aria-hidden="true"></span>
                <span>Sem cartão de crédito</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section
          class="fmstr-cmp-jot-trust"
          :aria-label="`Mais de ${TEAM_COUNT} equipes escolheram a alternativa ao Jotform`"
        >
          <div class="fmstr-cmp-jot-trust__inner">
            <span class="fmstr-cmp-jot-trust__line">Mais de {{ TEAM_COUNT }} equipes confiam no Formester</span>

            <a
              href="https://www.g2.com/products/formester/reviews"
              class="fmstr-cmp-jot-trust__seal"
              aria-label="Formester no G2: 4,8 estrelas"
            >
              <span class="fmstr-cmp-jot-trust__stars" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              </span>
              <span class="fmstr-cmp-jot-trust__rating">4,8</span>
              <span class="fmstr-cmp-jot-trust__platform">G2</span>
            </a>

            <a
              href="https://www.capterra.com/p/formester/reviews/"
              class="fmstr-cmp-jot-trust__seal"
              aria-label="Formester no Capterra: 4,7 estrelas"
            >
              <span class="fmstr-cmp-jot-trust__stars" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              </span>
              <span class="fmstr-cmp-jot-trust__rating">4,7</span>
              <span class="fmstr-cmp-jot-trust__platform">Capterra</span>
            </a>

            <a
              href="https://www.trustpilot.com/review/formester.com"
              class="fmstr-cmp-jot-trust__seal"
              aria-label="Formester no Trustpilot: 4,8 estrelas"
            >
              <span class="fmstr-cmp-jot-trust__stars" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              </span>
              <span class="fmstr-cmp-jot-trust__rating">4,8</span>
              <span class="fmstr-cmp-jot-trust__platform">Trustpilot</span>
            </a>

            <a
              href="https://www.producthunt.com/products/formester"
              class="fmstr-cmp-jot-trust__seal"
              aria-label="Formester no Product Hunt"
            >
              <span class="fmstr-cmp-jot-trust__platform">&starf; Product Hunt</span>
            </a>
          </div>
        </section>
      </div>
    </section>

    <StandoutFeatureDetail :title="c2_title" :itemList="c2_itemList" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-glance" aria-labelledby="fmstr-cmp-jot-glance-heading">
            <div class="fmstr-cmp-jot-glance__container">
              <header class="fmstr-cmp-jot-glance__header">
                <span class="fmstr-cmp-jot-glance__eyebrow">Em resumo</span>
                <h2 id="fmstr-cmp-jot-glance-heading" class="fmstr-cmp-jot-glance__heading">
                  Formester vs Jotform em cinco pontos.
                </h2>
                <p class="fmstr-cmp-jot-glance__sub">
                  O que decide antes de você ler o resto desta comparação de alternativa ao Jotform.
                </p>
              </header>

              <div class="fmstr-cmp-jot-glance__table-wrap">
                <table class="fmstr-cmp-jot-glance__table">
                  <thead>
                    <tr>
                      <th>Característica</th>
                      <th class="fmstr-cmp-jot-glance__col-formester">Formester</th>
                      <th>Jotform</th>
                      <th>Veredito</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="fmstr-cmp-jot-glance__attr">Limite de respostas no plano grátis</td>
                      <td class="fmstr-cmp-jot-glance__cell fmstr-cmp-jot-glance__cell--formester">Sem limite</td>
                      <td class="fmstr-cmp-jot-glance__cell">100 por mês</td>
                      <td class="fmstr-cmp-jot-glance__verdict fmstr-cmp-jot-glance__verdict--wins-formester">
                        O Formester vence
                      </td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-glance__attr">Limite de formulários no plano grátis</td>
                      <td class="fmstr-cmp-jot-glance__cell fmstr-cmp-jot-glance__cell--formester">Sem limite</td>
                      <td class="fmstr-cmp-jot-glance__cell">5</td>
                      <td class="fmstr-cmp-jot-glance__verdict fmstr-cmp-jot-glance__verdict--wins-formester">
                        O Formester vence
                      </td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-glance__attr">Gerador de formulários com IA no plano grátis</td>
                      <td class="fmstr-cmp-jot-glance__cell fmstr-cmp-jot-glance__cell--formester">Sim</td>
                      <td class="fmstr-cmp-jot-glance__cell">Sim</td>
                      <td class="fmstr-cmp-jot-glance__verdict fmstr-cmp-jot-glance__verdict--wins-tied">Empate</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-glance__attr">Cobrança de pagamentos nativa no plano grátis</td>
                      <td class="fmstr-cmp-jot-glance__cell fmstr-cmp-jot-glance__cell--formester">Sim</td>
                      <td class="fmstr-cmp-jot-glance__cell">Não (só em planos pagos)</td>
                      <td class="fmstr-cmp-jot-glance__verdict fmstr-cmp-jot-glance__verdict--wins-formester">
                        O Formester vence
                      </td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-glance__attr">API REST + servidor MCP</td>
                      <td class="fmstr-cmp-jot-glance__cell fmstr-cmp-jot-glance__cell--formester">
                        REST (Business) + MCP (todos os planos)
                      </td>
                      <td class="fmstr-cmp-jot-glance__cell">REST + APIs Enterprise</td>
                      <td class="fmstr-cmp-jot-glance__verdict fmstr-cmp-jot-glance__verdict--wins-tied">
                        Posicionamentos diferentes
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-why-leave" aria-labelledby="fmstr-cmp-jot-why-leave-heading">
            <div class="fmstr-cmp-jot-why-leave__container">
              <header class="fmstr-cmp-jot-why-leave__header">
                <span class="fmstr-cmp-jot-why-leave__eyebrow">A leitura honesta</span>
                <h2 id="fmstr-cmp-jot-why-leave-heading" class="fmstr-cmp-jot-why-leave__heading">
                  Por que as equipes deixam o Jotform.
                </h2>
                <p class="fmstr-cmp-jot-why-leave__sub">
                  Quatro motivos que equipes que migraram para o Formester nos deram.
                </p>
              </header>

              <div class="fmstr-cmp-jot-why-leave__grid">
                <article class="fmstr-cmp-jot-why-leave__card">
                  <h3 class="fmstr-cmp-jot-why-leave__title">Preço considerado alto em escala.</h3>
                  <p class="fmstr-cmp-jot-why-leave__body">
                    Uma comparação muito citada no Reddit: cerca de US$ 9.000 por ano para 10 usuários no Jotform. O
                    Formester Business custa US$ 45/mês no plano anual (US$ 540/ano) para 25 usuários e respostas
                    ilimitadas.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-leave__card">
                  <h3 class="fmstr-cmp-jot-why-leave__title">Limites do plano grátis que travam equipes de verdade.</h3>
                  <p class="fmstr-cmp-jot-why-leave__body">
                    Jotform Free: 100 envios por mês, 5 formulários, 100 MB de armazenamento, sem usuários de equipe.
                    Qualquer equipe com várias campanhas atinge o limite já no primeiro dia.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-leave__card">
                  <h3 class="fmstr-cmp-jot-why-leave__title">
                    Marca do Jotform e pressão para upgrade nos planos de entrada.
                  </h3>
                  <p class="fmstr-cmp-jot-why-leave__body">
                    A marca do Jotform aparece só no plano gratuito Starter, com avisos frequentes de upgrade para
                    removê-la. A remoção da marca só é liberada no Bronze, a US$ 34 por mês no plano anual, e não antes.
                    Usuários do plano grátis reclamam que os avisos de upgrade interrompem a criação do formulário.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-leave__card">
                  <h3 class="fmstr-cmp-jot-why-leave__title">
                    Dúvida sobre residência dos dados (UE ou EUA) fora do plano Enterprise.
                  </h3>
                  <p class="fmstr-cmp-jot-why-leave__body">
                    O Jotform oferece data centers na UE, mas a opção está documentada de forma irregular nas páginas de
                    preços e só fica totalmente clara no Enterprise. Equipes da UE relatam dificuldade para confirmar
                    onde seus dados ficam.
                  </p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-free" aria-labelledby="fmstr-cmp-jot-free-heading">
            <div class="fmstr-cmp-jot-free__container">
              <header class="fmstr-cmp-jot-free__header">
                <span class="fmstr-cmp-jot-free__eyebrow">Plano Free</span>
                <h2 id="fmstr-cmp-jot-free-heading" class="fmstr-cmp-jot-free__heading">
                  Plano grátis: Formester vs Jotform, lado a lado.
                </h2>
                <p class="fmstr-cmp-jot-free__sub">O que cada plano grátis realmente permite, item por item.</p>
              </header>

              <div class="fmstr-cmp-jot-free__table-wrap">
                <table class="fmstr-cmp-jot-free__table">
                  <thead>
                    <tr>
                      <th>Recurso</th>
                      <th class="fmstr-cmp-jot-free__col-formester">Formester Free</th>
                      <th>Jotform Free</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Limite mensal de respostas</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Sem limite</td>
                      <td>100</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Formulários permitidos</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Sem limite</td>
                      <td>5</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Armazenamento de upload de arquivos</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">100 MB</td>
                      <td>100 MB</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Gerador de formulários com IA</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Sim (prompt + lista de perguntas + PDF)</td>
                      <td>Sim</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Lógica condicional</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Limitada; completa no Personal</td>
                      <td>Sim (com limites)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Cobrança de pagamentos nativa</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Sim (Stripe, PayPal, Authorize.Net)</td>
                      <td>Não (só em planos pagos)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Modo offline</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Sim (instalação como PWA)</td>
                      <td>Sim (app para celular)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Remoção da marca</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Personal ou superior</td>
                      <td>Bronze ou superior</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Assinatura eletrônica</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Campo de upload de arquivos</td>
                      <td>Sim (Jotform Sign)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">API REST</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Webhooks grátis; API completa no Business</td>
                      <td>Sim</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-free__attr">Servidor MCP para agentes de IA</td>
                      <td class="fmstr-cmp-jot-free__cell--formester">Sim (todos os planos)</td>
                      <td>Sim (MCP remoto em mcp.jotform.com)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-pricing" aria-labelledby="fmstr-cmp-jot-pricing-heading">
            <div class="fmstr-cmp-jot-pricing__container">
              <header class="fmstr-cmp-jot-pricing__header">
                <span class="fmstr-cmp-jot-pricing__eyebrow">Preços</span>
                <h2 id="fmstr-cmp-jot-pricing-heading" class="fmstr-cmp-jot-pricing__heading">
                  Preços do Jotform vs Formester, plano a plano.
                </h2>
                <p class="fmstr-cmp-jot-pricing__sub">
                  Cobrança anual exibida quando se aplica. Todos os preços estão em dólares americanos (USD).
                </p>
              </header>

              <div class="fmstr-cmp-jot-pricing__table-wrap">
                <table class="fmstr-cmp-jot-pricing__table">
                  <thead>
                    <tr>
                      <th>Plano</th>
                      <th class="fmstr-cmp-jot-pricing__col-formester">Formester</th>
                      <th>Jotform</th>
                      <th>Observação</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><span class="fmstr-cmp-jot-pricing__tier">Free</span></td>
                      <td class="fmstr-cmp-jot-pricing__cell--formester">
                        US$ 0 · respostas ilimitadas, formulários ilimitados, gerador com IA, pagamentos
                      </td>
                      <td>US$ 0 · 100 respostas/mês, 5 formulários, 100 MB</td>
                      <td class="fmstr-cmp-jot-pricing__note">
                        O Formester oferece formulários ilimitados no plano grátis
                      </td>
                    </tr>
                    <tr>
                      <td><span class="fmstr-cmp-jot-pricing__tier">Pago de entrada</span></td>
                      <td class="fmstr-cmp-jot-pricing__cell--formester">
                        Personal · US$ 12/mês no plano anual, respostas ilimitadas
                      </td>
                      <td>Bronze · US$ 34/mês no plano anual (US$ 39/mês no mensal), 1.000 respostas</td>
                      <td class="fmstr-cmp-jot-pricing__note">
                        O Formester é cerca de US$ 22/mês mais barato na cobrança anual
                      </td>
                    </tr>
                    <tr>
                      <td><span class="fmstr-cmp-jot-pricing__tier">Intermediário</span></td>
                      <td class="fmstr-cmp-jot-pricing__cell--formester">
                        Business · US$ 45/mês no plano anual, respostas ilimitadas, 25 usuários, API REST + MCP
                      </td>
                      <td>Silver · US$ 39/mês no plano anual, 2.500 respostas</td>
                      <td class="fmstr-cmp-jot-pricing__note">
                        O Formester não tem limite de respostas; o Silver para em 2.500 por mês
                      </td>
                    </tr>
                    <tr>
                      <td><span class="fmstr-cmp-jot-pricing__tier">Topo</span></td>
                      <td class="fmstr-cmp-jot-pricing__cell--formester">Enterprise · sob medida</td>
                      <td>Gold · US$ 99/mês no plano anual; Enterprise acima</td>
                      <td class="fmstr-cmp-jot-pricing__note">Formas diferentes de escalar</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-paid" aria-labelledby="fmstr-cmp-jot-paid-heading">
            <div class="fmstr-cmp-jot-paid__container">
              <header class="fmstr-cmp-jot-paid__header">
                <span class="fmstr-cmp-jot-paid__eyebrow">Recursos pagos</span>
                <h2 id="fmstr-cmp-jot-paid-heading" class="fmstr-cmp-jot-paid__heading">
                  Recursos pagos do Jotform vs Formester, item por item.
                </h2>
                <p class="fmstr-cmp-jot-paid__sub">
                  O que cada ferramenta libera nos planos pagos, agrupado pelo motivo pelo qual equipes que buscam uma
                  alternativa de fato fazem upgrade.
                </p>
              </header>

              <div class="fmstr-cmp-jot-paid__table-wrap">
                <table class="fmstr-cmp-jot-paid__table">
                  <thead>
                    <tr>
                      <th>Recurso</th>
                      <th class="fmstr-cmp-jot-paid__col-formester">
                        Formester (Personal US$ 12 / Business US$ 45 por mês, cobrados anualmente)
                      </th>
                      <th>Jotform (Bronze US$ 34 / Silver US$ 39 / Gold US$ 99 por mês, cobrados anualmente)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="fmstr-cmp-jot-paid__row-section">
                      <td colspan="3">Volume e usuários</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Limite mensal de respostas no plano pago de entrada</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Sem limite (Personal)</td>
                      <td>1.000 (Bronze)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Limite mensal de respostas no plano intermediário</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Sem limite (Business)</td>
                      <td>2.500 (Silver) / 10.000 (Gold)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Usuários da equipe (plano intermediário)</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">25 (Business)</td>
                      <td>1 usuário no Bronze / Silver / Gold; vários usuários só no Enterprise</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Armazenamento de arquivos (plano intermediário)</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">50 GB (Business)</td>
                      <td>1 GB (Bronze) / 10 GB (Silver) / 100 GB (Gold)</td>
                    </tr>
                    <tr class="fmstr-cmp-jot-paid__row-section">
                      <td colspan="3">Lógica e comportamento do formulário</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Profundidade da lógica condicional</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">
                        Regras completas por campo (Personal ou superior)
                      </td>
                      <td>Sim; lógica inteligente no Bronze ou superior</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Cálculos e pontuação</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">
                        Correção automática de quizzes (grátis); cálculos nos planos pagos
                      </td>
                      <td>Sim; cálculos avançados nos planos pagos</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Formulários em vários idiomas</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">
                        Sim; tradução com IA em mais de 180 idiomas no Business
                      </td>
                      <td>Sim; mais de 130 idiomas</td>
                    </tr>
                    <tr class="fmstr-cmp-jot-paid__row-section">
                      <td colspan="3">Marca e distribuição</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Remoção da marca</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Personal (US$ 12/mês no plano anual)</td>
                      <td>Bronze ou superior</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Domínio / subdomínio próprio</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">
                        Subdomínio próprio no Personal; domínio completo no Business
                      </td>
                      <td>Principalmente no Enterprise</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Apps nativos para iOS / Android</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Instalação como PWA (grátis)</td>
                      <td>Sim (Jotform Mobile Forms)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Coleta de respostas offline</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Sim (PWA, grátis)</td>
                      <td>Sim (app para celular + PDFs preenchíveis)</td>
                    </tr>
                    <tr class="fmstr-cmp-jot-paid__row-section">
                      <td colspan="3">Desenvolvedores e IA</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">API REST</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">
                        Webhooks grátis; API REST completa no Business
                      </td>
                      <td>Sim (Bronze ou superior)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Servidor MCP (Claude / ChatGPT / agentes)</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Sim (todos os planos)</td>
                      <td>Sim (MCP remoto)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Assinatura eletrônica</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Campo de upload de arquivos</td>
                      <td>Sim (Jotform Sign)</td>
                    </tr>
                    <tr class="fmstr-cmp-jot-paid__row-section">
                      <td colspan="3">Conformidade e segurança</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">GDPR / UK GDPR / CCPA</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Sim</td>
                      <td>Sim; data centers na UE</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">SOC 2 Type II</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Ainda sem certificação</td>
                      <td>Sim (Enterprise)</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">HIPAA</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Plano Enterprise</td>
                      <td>Sim no Gold (US$ 99/mês no plano anual) e no Enterprise; BAA disponível</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">ISO 27001</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Ainda sem certificação</td>
                      <td>Não confirmado</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-jot-paid__attr">Criptografia em repouso + TLS em trânsito</td>
                      <td class="fmstr-cmp-jot-paid__cell--formester">Sim; AES-256 via Stripe nos pagamentos</td>
                      <td>Sim; formulários criptografados no Gold ou superior</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-lio" aria-labelledby="fmstr-cmp-jot-lio-heading">
            <div class="fmstr-cmp-jot-lio__container">
              <header class="fmstr-cmp-jot-lio__header">
                <span class="fmstr-cmp-jot-lio__eyebrow">Onde a comparação fica específica</span>
                <h2 id="fmstr-cmp-jot-lio-heading" class="fmstr-cmp-jot-lio__heading">
                  Lógica, integrações e modo offline: Formester vs Jotform.
                </h2>
                <p class="fmstr-cmp-jot-lio__sub">
                  As três dimensões que, segundo as equipes que buscam uma alternativa ao Jotform, de fato motivaram a
                  troca. Comportamento específico, não marcações em uma lista de recursos.
                </p>
              </header>

              <div class="fmstr-cmp-jot-lio__grid">
                <article class="fmstr-cmp-jot-lio__card">
                  <span class="fmstr-cmp-jot-lio__icon" aria-hidden="true">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M6 3v6a4 4 0 0 0 4 4h4a4 4 0 0 1 4 4v4"></path>
                      <circle cx="6" cy="3" r="2"></circle>
                      <circle cx="18" cy="21" r="2"></circle>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-jot-lio__title">Lógica condicional que realmente ramifica.</h3>
                  <p class="fmstr-cmp-jot-lio__body">
                    Regras por campo para mostrar, ocultar, exigir e direcionar, combinando várias entradas, cálculos e
                    direcionamento ao enviar. O mecanismo completo é liberado no Personal, por US$ 12 por mês, cobrados
                    anualmente. O Jotform oferece condições inteligentes a partir do Bronze, por US$ 34 por mês no plano
                    anual, com lógica mais profunda nos planos acima.
                  </p>
                  <div class="fmstr-cmp-jot-lio__compare">
                    <div class="fmstr-cmp-jot-lio__row">
                      <span class="fmstr-cmp-jot-lio__brand fmstr-cmp-jot-lio__brand--formester">Formester</span>
                      <svg
                        class="fmstr-cmp-jot-lio__check"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-jot-lio__value"
                        >Regras por campo, cálculos, direcionamento ao enviar (Personal ou superior)</span
                      >
                    </div>
                    <div class="fmstr-cmp-jot-lio__row">
                      <span class="fmstr-cmp-jot-lio__brand">Jotform</span>
                      <svg
                        class="fmstr-cmp-jot-lio__check"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-jot-lio__value"
                        >Condições inteligentes (Bronze ou superior); lógica mais profunda no Silver / Gold</span
                      >
                    </div>
                  </div>
                </article>

                <article class="fmstr-cmp-jot-lio__card">
                  <span class="fmstr-cmp-jot-lio__icon" aria-hidden="true">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect x="3" y="3" width="7" height="7" rx="1.5"></rect>
                      <rect x="14" y="3" width="7" height="7" rx="1.5"></rect>
                      <rect x="3" y="14" width="7" height="7" rx="1.5"></rect>
                      <rect x="14" y="14" width="7" height="7" rx="1.5"></rect>
                      <path d="M10 6.5h4M10 17.5h4M6.5 10v4M17.5 10v4"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-jot-lio__title">Integrações e agentes de IA.</h3>
                  <p class="fmstr-cmp-jot-lio__body">
                    Integrações nativas com HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly,
                    OttoKit, GA4 e GTM. Webhooks em todos os planos. API REST v2 no Business, mais um servidor MCP que
                    se conecta ao Claude ou ao ChatGPT. O Jotform também tem mais de 100 integrações, o Jotform Sign e
                    seu próprio servidor MCP remoto: a diferença está no alcance, não na existência.
                  </p>
                  <div class="fmstr-cmp-jot-lio__compare">
                    <div class="fmstr-cmp-jot-lio__row">
                      <span class="fmstr-cmp-jot-lio__brand fmstr-cmp-jot-lio__brand--formester">Formester</span>
                      <svg
                        class="fmstr-cmp-jot-lio__check"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-jot-lio__value"
                        >Mais de 11 nativas + webhooks + Zapier + REST + servidor MCP</span
                      >
                    </div>
                    <div class="fmstr-cmp-jot-lio__row">
                      <span class="fmstr-cmp-jot-lio__brand">Jotform</span>
                      <svg
                        class="fmstr-cmp-jot-lio__check"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-jot-lio__value"
                        >Mais de 100 integrações, Jotform Sign, mais de 40 gateways de pagamento, servidor MCP
                        remoto</span
                      >
                    </div>
                  </div>
                </article>

                <article class="fmstr-cmp-jot-lio__card">
                  <span class="fmstr-cmp-jot-lio__icon" aria-hidden="true">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M5 12.55a11 11 0 0 1 14.08 0"></path>
                      <path d="M1.42 9a16 16 0 0 1 21.16 0"></path>
                      <path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path>
                      <line x1="12" y1="20" x2="12.01" y2="20"></line>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-jot-lio__title">Formulários offline que se instalam como apps.</h3>
                  <p class="fmstr-cmp-jot-lio__body">
                    Os formulários do Formester se instalam como PWA em celulares, tablets e notebooks. Equipes em campo
                    coletam respostas sem conexão, os envios ficam na fila do aparelho e sincronizam assim que a rede
                    volta. Plano grátis, sem instalar nada pela loja de apps. O Jotform oferece envio offline pelos apps
                    nativos Jotform Mobile Forms para iOS / Android nos planos pagos.
                  </p>
                  <div class="fmstr-cmp-jot-lio__compare">
                    <div class="fmstr-cmp-jot-lio__row">
                      <span class="fmstr-cmp-jot-lio__brand fmstr-cmp-jot-lio__brand--formester">Formester</span>
                      <svg
                        class="fmstr-cmp-jot-lio__check"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-jot-lio__value"
                        >Instalação como PWA, coleta offline, sincronização automática (do plano grátis em diante)</span
                      >
                    </div>
                    <div class="fmstr-cmp-jot-lio__row">
                      <span class="fmstr-cmp-jot-lio__brand">Jotform</span>
                      <svg
                        class="fmstr-cmp-jot-lio__check"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.5"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span class="fmstr-cmp-jot-lio__value"
                        >Sim, pelo Jotform Mobile Forms (apps nativos para iOS / Android)</span
                      >
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-api-mcp" aria-labelledby="fmstr-cmp-jot-api-mcp-title">
            <div class="fmstr-cmp-jot-api-mcp__container">
              <header class="fmstr-cmp-jot-api-mcp__header">
                <span class="fmstr-cmp-jot-api-mcp__eyebrow">Para desenvolvedores</span>
                <h2 id="fmstr-cmp-jot-api-mcp-title" class="fmstr-cmp-jot-api-mcp__title">
                  Os dados dos seus formulários, prontos para a IA que você já usa.
                </h2>
                <p class="fmstr-cmp-jot-api-mcp__intro">
                  Todos os planos do Formester incluem um servidor MCP, e o plano Business acrescenta acesso à API REST.
                  Os envios não ficam parados em um CSV. A alternativa ao Jotform feita para equipes que usam agentes de
                  IA sobre seus dados.
                </p>
              </header>

              <div class="fmstr-cmp-jot-api-mcp__grid">
                <article class="fmstr-cmp-jot-api-mcp__card">
                  <span class="fmstr-cmp-jot-api-mcp__icon" aria-hidden="true">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <circle cx="6" cy="6" r="2.5"></circle>
                      <circle cx="18" cy="6" r="2.5"></circle>
                      <circle cx="12" cy="18" r="2.5"></circle>
                      <path d="M8 7l3 9M16 7l-3 9"></path>
                    </svg>
                  </span>
                  <span class="fmstr-cmp-jot-api-mcp__badge">Servidor MCP</span>
                  <h3 class="fmstr-cmp-jot-api-mcp__card-title">
                    Conecte o Formester ao Claude, ao ChatGPT ou a qualquer modelo compatível com MCP.
                  </h3>
                  <div class="fmstr-cmp-jot-api-mcp__chips">
                    <span class="fmstr-cmp-jot-api-mcp__chip">Claude</span>
                    <span class="fmstr-cmp-jot-api-mcp__chip">ChatGPT</span>
                    <span class="fmstr-cmp-jot-api-mcp__chip">Agentes personalizados</span>
                  </div>
                  <p class="fmstr-cmp-jot-api-mcp__body">
                    Conecte o Formester a qualquer modelo compatível com MCP e deixe que ele leia os envios dos seus
                    formulários diretamente. Pergunte ao Claude “quais leads do formulário desta semana têm mais fit?”
                    ou use um agente personalizado para pontuar candidaturas de acordo com a descrição da vaga e
                    destacar os melhores candidatos para o recrutador.
                  </p>
                  <a class="fmstr-cmp-jot-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >Ler a documentação do MCP (em inglês) →</a
                  >
                </article>

                <article class="fmstr-cmp-jot-api-mcp__card">
                  <span class="fmstr-cmp-jot-api-mcp__icon" aria-hidden="true">
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <polyline points="16 18 22 12 16 6"></polyline>
                      <polyline points="8 6 2 12 8 18"></polyline>
                      <line x1="13" y1="4" x2="11" y2="20"></line>
                    </svg>
                  </span>
                  <span class="fmstr-cmp-jot-api-mcp__badge fmstr-cmp-jot-api-mcp__badge--alt">API REST v2</span>
                  <h3 class="fmstr-cmp-jot-api-mcp__card-title">Ou crie direto sobre a API REST.</h3>
                  <div class="fmstr-cmp-jot-api-mcp__chips">
                    <span class="fmstr-cmp-jot-api-mcp__chip">Token de autoatendimento</span>
                    <span class="fmstr-cmp-jot-api-mcp__chip">Webhooks</span>
                    <span class="fmstr-cmp-jot-api-mcp__chip">Plano Business ou superior</span>
                  </div>
                  <p class="fmstr-cmp-jot-api-mcp__body">
                    Leve os envios dos formulários para o seu data warehouse, devolva URLs de formulário pré-preenchidas
                    a partir do seu CRM ou monte um pipeline de enriquecimento sob medida. Token de autoatendimento em
                    app.formester.com/api, em dois cliques. Sem chamado de suporte, sem espera.
                  </p>
                  <a class="fmstr-cmp-jot-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                    >Ler a documentação da API (em inglês) →</a
                  >
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-why-pick" aria-labelledby="fmstr-cmp-jot-why-pick-heading">
            <div class="fmstr-cmp-jot-why-pick__container">
              <header class="fmstr-cmp-jot-why-pick__header">
                <span class="fmstr-cmp-jot-why-pick__eyebrow">Por que trocar</span>
                <h2 id="fmstr-cmp-jot-why-pick-heading" class="fmstr-cmp-jot-why-pick__heading">
                  Por que equipes escolhem o Formester em vez do Jotform.
                </h2>
                <p class="fmstr-cmp-jot-why-pick__sub">
                  Oito motivos que, segundo quem buscava uma alternativa ao Jotform, levaram à troca. Cada item está
                  ligado a um plano ou recurso específico do Formester, não a uma frase de marketing.
                </p>
              </header>

              <div class="fmstr-cmp-jot-why-pick__grid">
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 3l1.9 5.6L19 10l-5.1 1.4L12 17l-1.9-5.6L5 10l5.1-1.4L12 3z" />
                      <path d="M19 3l.7 2.1L22 6l-2.3.9L19 9l-.7-2.1L16 6l2.3-.9L19 3z" />
                      <path d="M19 15l.7 2.1L22 18l-2.3.9L19 21l-.7-2.1L16 18l2.3-.9L19 15z" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">Gerador de formulários com IA no plano grátis</h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Prompt, PDF ou lista de perguntas. O Formester monta o rascunho do formulário em segundos, no plano
                    grátis.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="2" y="6" width="20" height="14" rx="2" />
                      <line x1="2" y1="11" x2="22" y2="11" />
                      <line x1="6" y1="16" x2="10" y2="16" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">Pagamentos nativos incluídos no plano grátis</h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Integração com Stripe, PayPal e Authorize.Net desde o primeiro dia. Sem complemento, sem upgrade. A
                    maioria das equipes que migram do Jotform cita isso como o recurso decisivo.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="6" cy="6" r="3" />
                      <circle cx="18" cy="6" r="3" />
                      <circle cx="12" cy="18" r="3" />
                      <line x1="6" y1="9" x2="6" y2="12" />
                      <line x1="18" y1="9" x2="18" y2="12" />
                      <path d="M6 12h12" />
                      <line x1="12" y1="12" x2="12" y2="15" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">
                    Lógica condicional no Personal, por US$ 12/mês no plano anual
                  </h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Regras por campo entre entradas, não só ramificação por seção. Mostrar, ocultar, pular, direcionar,
                    calcular. Personal por US$ 12/mês no plano anual.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="16 18 22 12 16 6" />
                      <polyline points="8 6 2 12 8 18" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">API REST + servidor MCP para agentes de IA</h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    API REST hospedada no Business, mais um servidor MCP para Claude, ChatGPT ou qualquer modelo
                    compatível.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 15v4a2 2 0 002 2h14a2 2 0 002-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">Formulários offline que se instalam como PWA</h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Equipes em campo coletam sem sinal. Os envios sincronizam quando a rede volta. Plano grátis, sem
                    instalar nada pela loja de apps.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="2" y1="12" x2="22" y2="12" />
                      <path d="M12 2a15 15 0 014 10 15 15 0 01-4 10 15 15 0 01-4-10 15 15 0 014-10z" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">
                    Domínio próprio no Business, URL com a sua marca no Personal
                  </h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Os formulários ficam no seu domínio, não em uma URL do fornecedor. O Personal libera um subdomínio
                    próprio; o Business libera o domínio próprio completo.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 5h9M9 3v2M11 5a10 10 0 01-6 9M6 8a6 6 0 006 4" />
                      <path d="M13 21l4-9 4 9M15 17h4" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">Vários idiomas com tradução por IA</h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Mais de 180 idiomas com tradução por IA no Business. Um formulário de origem, quem responde escolhe
                    o idioma e as edições ficam sincronizadas.
                  </p>
                </article>
                <article class="fmstr-cmp-jot-why-pick__card">
                  <span class="fmstr-cmp-jot-why-pick__icon" aria-hidden="true"
                    ><svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      <polyline points="9 12 11 14 15 10" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-jot-why-pick__title">
                    Privacidade em primeiro lugar: sem treinar IA com os seus dados
                  </h3>
                  <p class="fmstr-cmp-jot-why-pick__body">
                    Em conformidade com o GDPR, o UK GDPR e a CCPA. Os Dados do Cliente não são usados para treinar
                    modelos de IA. Somos transparentes sobre SOC 2 e ISO 27001: ainda não temos essas certificações.
                  </p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-switch" aria-labelledby="fmstr-cmp-jot-switch-heading">
            <div class="fmstr-cmp-jot-switch__container">
              <header class="fmstr-cmp-jot-switch__header">
                <span class="fmstr-cmp-jot-switch__eyebrow">Migração</span>
                <h2 id="fmstr-cmp-jot-switch-heading" class="fmstr-cmp-jot-switch__heading">
                  Como migrar do Jotform para o Formester em 3 passos.
                </h2>
                <p class="fmstr-cmp-jot-switch__sub">
                  De “quero sair do Jotform” a “o novo formulário está no ar”, sem perder dados nem envios.
                </p>
              </header>

              <div class="fmstr-cmp-jot-switch__grid">
                <article class="fmstr-cmp-jot-switch__step">
                  <span class="fmstr-cmp-jot-switch__num" aria-hidden="true">1</span>
                  <h3 class="fmstr-cmp-jot-switch__title">Exporte seus formulários e envios.</h3>
                  <p class="fmstr-cmp-jot-switch__body">
                    No Jotform, abra My Forms → escolha um formulário → Submissions → Download as CSV / Excel. Os
                    modelos de PDF podem ser exportados separadamente. Anote os fluxos do Sign para refazê-los
                    manualmente.
                  </p>
                  <p class="fmstr-cmp-jot-switch__hint"><strong>Tempo:</strong> 5 a 15 minutos por formulário.</p>
                </article>
                <article class="fmstr-cmp-jot-switch__step">
                  <span class="fmstr-cmp-jot-switch__num" aria-hidden="true">2</span>
                  <h3 class="fmstr-cmp-jot-switch__title">Refaça com o gerador de formulários com IA.</h3>
                  <p class="fmstr-cmp-jot-switch__body">
                    Crie sua conta no Formester (grátis, sem cartão). Abra o gerador de formulários com IA e cole uma
                    descrição, cole a sua lista de perguntas atual ou envie uma versão em PDF do formulário. O gerador
                    monta a estrutura com tipos de campo, lógica condicional e validação. Edite os rótulos e aplique a
                    sua marca.
                  </p>
                  <p class="fmstr-cmp-jot-switch__hint"><strong>Tempo:</strong> 10 a 20 minutos por formulário.</p>
                </article>
                <article class="fmstr-cmp-jot-switch__step">
                  <span class="fmstr-cmp-jot-switch__num" aria-hidden="true">3</span>
                  <h3 class="fmstr-cmp-jot-switch__title">Redirecione integrações e incorporações.</h3>
                  <p class="fmstr-cmp-jot-switch__body">
                    Troque as URLs de webhook (Slack / HubSpot / Mailchimp / Zapier) dos endpoints do Jotform para os do
                    Formester. Troque o código de incorporação do Jotform na sua página no ar pelo do Formester. Faça um
                    envio de teste por integração antes de desativar o Jotform.
                  </p>
                  <p class="fmstr-cmp-jot-switch__hint">
                    <strong>Tempo:</strong> 15 a 30 minutos; mantenha o Jotform ativo por duas semanas como plano B.
                  </p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-when-wins" aria-labelledby="fmstr-cmp-jot-when-wins-heading">
            <div class="fmstr-cmp-jot-when-wins__container">
              <header class="fmstr-cmp-jot-when-wins__header">
                <span class="fmstr-cmp-jot-when-wins__eyebrow">Comparação honesta</span>
                <h2 id="fmstr-cmp-jot-when-wins-heading" class="fmstr-cmp-jot-when-wins__heading">
                  Quando o Jotform ainda é a melhor escolha.
                </h2>
                <p class="fmstr-cmp-jot-when-wins__sub">
                  Dois casos reais em que o Jotform vence o Formester. Para o resto, somos a alternativa, e tudo bem.
                </p>
              </header>

              <div class="fmstr-cmp-jot-when-wins__grid">
                <article class="fmstr-cmp-jot-when-wins__card">
                  <h3 class="fmstr-cmp-jot-when-wins__title">
                    Você precisa de uma biblioteca com mais de 20.000 modelos e de mais de 40 gateways de pagamento.
                  </h3>
                  <ul class="fmstr-cmp-jot-when-wins__list">
                    <li>
                      A <strong>biblioteca com mais de 20.000 modelos</strong> do Jotform é a maior entre os criadores
                      de formulários. Se você está criando um formulário de nicho (triagem de imigração, consulta
                      veterinária, declaração imobiliária), provavelmente há um ponto de partida.
                    </li>
                    <li>
                      <strong>Mais de 40 gateways de pagamento</strong> atendem equipes globais que precisam de mais
                      provedores do que os do Formester (Stripe, PayPal e Authorize.Net): Mollie, Square em algumas
                      regiões e outros.
                    </li>
                    <li>
                      Compromisso honesto: essa amplitude é real. Somos a melhor opção quando geração com IA, MCP para
                      desenvolvedores ou preços transparentes pesam mais.
                    </li>
                  </ul>
                </article>
                <article class="fmstr-cmp-jot-when-wins__card">
                  <h3 class="fmstr-cmp-jot-when-wins__title">
                    Você precisa de SOC 2 Type II, planos compatíveis com HIPAA ou do Jotform Sign.
                  </h3>
                  <ul class="fmstr-cmp-jot-when-wins__list">
                    <li>
                      O Jotform oferece <strong>conformidade com SOC 2 Type II no Enterprise</strong> e
                      <strong
                        >planos elegíveis para HIPAA no Gold (US$ 99/mês no plano anual) e no Enterprise, com
                        BAAs</strong
                      >. O Formester está em conformidade com o GDPR / UK GDPR / CCPA e
                      <a :href="lp('/hipaa-compliant-form-builder/')">assina um BAA de HIPAA (em inglês)</a> somente no
                      Enterprise, mas ainda não tem SOC 2 nem ISO 27001.
                    </li>
                    <li>
                      O <strong>Jotform Sign</strong> é um fluxo de assinatura eletrônica maduro, com trilhas de
                      auditoria, assinatura em sequência e bibliotecas de modelos.
                    </li>
                    <li>
                      Se o seu comitê de compra exige hoje uma resposta de conformidade certificada ou um fluxo nativo
                      de assinatura eletrônica, o Jotform é a escolha certa.
                    </li>
                  </ul>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-other-alts" aria-labelledby="fmstr-cmp-jot-other-alts-heading">
            <div class="fmstr-cmp-jot-other-alts__container">
              <header class="fmstr-cmp-jot-other-alts__header">
                <span class="fmstr-cmp-jot-other-alts__eyebrow">Mais opções</span>
                <h2 id="fmstr-cmp-jot-other-alts-heading" class="fmstr-cmp-jot-other-alts__heading">
                  Outras alternativas ao Jotform que valem a pena.
                </h2>
                <p class="fmstr-cmp-jot-other-alts__sub">
                  Se o Formester não for a melhor opção, aqui estão outros cinco criadores de formulários que equipes em
                  busca de uma alternativa ao Jotform colocam na lista junto conosco. Cada um tem a sua própria
                  comparação.
                </p>
              </header>

              <div class="fmstr-cmp-jot-other-alts__grid">
                <a class="fmstr-cmp-jot-other-alts__tile" :href="lp('/google-forms-alternative/')">
                  <h3 class="fmstr-cmp-jot-other-alts__name">Alternativa ao Google Forms</h3>
                  <p class="fmstr-cmp-jot-other-alts__bestfor">
                    Ideal para uso interno gratuito no Google Workspace, com o Planilhas Google como destino.
                  </p>
                  <span class="fmstr-cmp-jot-other-alts__link">Comparar →</span>
                </a>
                <a class="fmstr-cmp-jot-other-alts__tile" :href="lp('/zoho-forms-alternative/')">
                  <h3 class="fmstr-cmp-jot-other-alts__name">Alternativa ao Zoho Forms</h3>
                  <p class="fmstr-cmp-jot-other-alts__bestfor">
                    Ideal para quem usa o Zoho CRM e quer HIPAA, SOC 2 e ISO 27001 no mesmo produto.
                  </p>
                  <span class="fmstr-cmp-jot-other-alts__link">Comparar (em inglês) →</span>
                </a>
                <a class="fmstr-cmp-jot-other-alts__tile" :href="lp('/typeform-alternative/')">
                  <h3 class="fmstr-cmp-jot-other-alts__name">Alternativa ao Typeform</h3>
                  <p class="fmstr-cmp-jot-other-alts__bestfor">
                    Ideal para equipes que querem formulários no estilo Typeform sem o limite de 100 respostas por mês
                    do plano Basic (US$ 28/mês no plano anual).
                  </p>
                  <span class="fmstr-cmp-jot-other-alts__link">Comparar →</span>
                </a>
                <a class="fmstr-cmp-jot-other-alts__tile" :href="lp('/surveymonkey-alternative/')">
                  <h3 class="fmstr-cmp-jot-other-alts__name">Alternativa ao SurveyMonkey</h3>
                  <p class="fmstr-cmp-jot-other-alts__bestfor">
                    Ideal para equipes que precisam de formulários no estilo de pesquisa e querem comparar o
                    SurveyMonkey Advantage (US$ 39/mês) com o Formester Personal (US$ 12/mês).
                  </p>
                  <span class="fmstr-cmp-jot-other-alts__link">Comparar →</span>
                </a>
                <a class="fmstr-cmp-jot-other-alts__tile" :href="lp('/tally-forms-alternative/')">
                  <h3 class="fmstr-cmp-jot-other-alts__name">Alternativa ao Tally</h3>
                  <p class="fmstr-cmp-jot-other-alts__bestfor">
                    Ideal para equipes que gostam do plano grátis ilimitado do Tally, mas querem criação de formulários
                    com IA e e-mails para quem responde no plano Free.
                  </p>
                  <span class="fmstr-cmp-jot-other-alts__link">Comparar (em inglês) →</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-templates" aria-labelledby="fmstr-cmp-jot-templates-heading">
            <div class="fmstr-cmp-jot-templates__inner">
              <div class="fmstr-cmp-jot-templates__header">
                <span class="fmstr-cmp-jot-templates__eyebrow">Modelos prontos</span>
                <h2 id="fmstr-cmp-jot-templates-heading" class="fmstr-cmp-jot-templates__heading">
                  Todos os usos do Jotform, sem o limite de respostas
                </h2>
                <p class="fmstr-cmp-jot-templates__sub">
                  Escolha um modelo e publique em cinco minutos. Respostas ilimitadas no plano Free, sem precisar de
                  upgrade para o Bronze. Os modelos estão em inglês.
                </p>
              </div>

              <div class="fmstr-cmp-jot-templates__grid">
                <a
                  class="fmstr-cmp-jot-templates__card"
                  :href="lp('/templates/contact-form-template-1660/')"
                  aria-label="Formulário de contato"
                >
                  <span class="fmstr-cmp-jot-templates__badge">24 campos</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Formulário de contato</h3>
                  <p class="fmstr-cmp-jot-templates__desc">
                    Direcione as mensagens para a caixa de entrada certa, sem precisar de complemento.
                  </p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Usar modelo
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  :href="lp('/templates/general-job-application-form-17390/')"
                  aria-label="Candidatura a vaga"
                >
                  <span class="fmstr-cmp-jot-templates__badge">18 campos</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Candidatura a vaga</h3>
                  <p class="fmstr-cmp-jot-templates__desc">
                    Receba currículos, faça a triagem dos candidatos e sincronize com o seu ATS.
                  </p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Usar modelo
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  :href="lp('/templates/client-onboarding-form-21915/')"
                  aria-label="Integração de clientes"
                >
                  <span class="fmstr-cmp-jot-templates__badge">16 campos</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Integração de clientes</h3>
                  <p class="fmstr-cmp-jot-templates__desc">
                    Comece com novos clientes em uma única etapa de integração com a sua marca.
                  </p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Usar modelo
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  :href="lp('/templates/client-consent-form-47463/')"
                  aria-label="Termo de consentimento do cliente"
                >
                  <span class="fmstr-cmp-jot-templates__badge">8 campos</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Termo de consentimento do cliente</h3>
                  <p class="fmstr-cmp-jot-templates__desc">
                    Colete o consentimento assinado, com trilha de auditoria por envio.
                  </p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Usar modelo
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  :href="lp('/templates/hospital-patient-registration-form-template-7231/')"
                  aria-label="Cadastro de paciente"
                >
                  <span class="fmstr-cmp-jot-templates__badge">22 campos</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Cadastro de paciente</h3>
                  <p class="fmstr-cmp-jot-templates__desc">
                    Em conformidade com HIPAA no Enterprise, com BAA assinado.
                  </p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Usar modelo
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  :href="lp('/templates/lead-generation-form-700/')"
                  aria-label="Geração de leads"
                >
                  <span class="fmstr-cmp-jot-templates__badge">8 campos</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Geração de leads</h3>
                  <p class="fmstr-cmp-jot-templates__desc">
                    Pontue leads, sincronize com o CRM e dispense o Zapier pago.
                  </p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Usar modelo
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  :href="lp('/templates/event-registration-form-1827/')"
                  aria-label="Inscrição em evento"
                >
                  <span class="fmstr-cmp-jot-templates__badge">12 campos</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Inscrição em evento</h3>
                  <p class="fmstr-cmp-jot-templates__desc">
                    Ingressos, restrições alimentares e Stripe no plano grátis.
                  </p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Usar modelo
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
                <a
                  class="fmstr-cmp-jot-templates__card"
                  :href="lp('/templates/customer-feedback-form-31840/')"
                  aria-label="Feedback de clientes"
                >
                  <span class="fmstr-cmp-jot-templates__badge">14 campos</span>
                  <h3 class="fmstr-cmp-jot-templates__name">Feedback de clientes</h3>
                  <p class="fmstr-cmp-jot-templates__desc">CSAT, NPS e respostas abertas com lógica condicional.</p>
                  <span class="fmstr-cmp-jot-templates__cta"
                    >Usar modelo
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline></svg
                  ></span>
                </a>
              </div>

              <div class="fmstr-cmp-jot-templates__footer">
                <a class="fmstr-cmp-jot-templates__all" :href="lp('/templates/')"
                  >Ver mais de 500 modelos
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline></svg
                ></a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-privacy" aria-labelledby="fmstr-cmp-jot-privacy-heading">
            <div class="fmstr-cmp-jot-privacy__container">
              <div class="fmstr-cmp-jot-privacy__inner">
                <div class="fmstr-cmp-jot-privacy__text">
                  <span class="fmstr-cmp-jot-privacy__eyebrow">Privacidade e propriedade dos dados</span>
                  <h2 id="fmstr-cmp-jot-privacy-heading" class="fmstr-cmp-jot-privacy__heading">
                    Os dados dos seus formulários são seus. Não treinamos IA com eles.
                  </h2>
                  <div class="fmstr-cmp-jot-privacy__body">
                    <p>
                      Os prompts que você escreve, as estruturas de formulário geradas por IA e as respostas enviadas
                      por quem preenche são todos Dados do Cliente. Conforme a Seção 4.4 do nosso Data Processing
                      Addendum, o Formester não usa Dados do Cliente para treinar modelos de IA, veicular anúncios,
                      fazer análises ou alimentar ações de marketing. A integração com o Google Gemini que cria os
                      rascunhos dos formulários segue o mesmo limite.
                    </p>
                    <p>
                      Sua conta é criptografada em repouso, as respostas trafegam por TLS e os dados de pagamento têm
                      uma camada extra de AES-256 pelo Stripe. Estamos em conformidade com o GDPR, o UK GDPR e a CCPA.
                      Ainda não temos as certificações SOC 2 e ISO 27001, e dizemos isso na página de segurança em vez
                      de sugerir o contrário. Se a sua análise de compra exige essas certificações hoje, avisamos logo
                      de início. Para dados de saúde (HIPAA), assinamos um BAA no
                      <a :href="lp('/enterprise/')">plano Enterprise</a>.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-jot-privacy__card">
                  <span class="fmstr-cmp-jot-privacy__pill">Seção 4.4 do DPA</span>
                  <blockquote class="fmstr-cmp-jot-privacy__quote">
                    “Formester não usará os Dados do Cliente para fins de análise, publicidade, marketing ou treinamento
                    de modelos de inteligência artificial ou aprendizado de máquina, exceto quando estritamente
                    necessário para prestar os Serviços.”
                  </blockquote>
                  <hr class="fmstr-cmp-jot-privacy__divider" />
                  <div class="fmstr-cmp-jot-privacy__links">
                    <a :href="lp('/dpa/')">Ler o DPA →</a>
                    <a :href="lp('/security/')">Visão geral de segurança →</a>
                  </div>
                </aside>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-ask" aria-labelledby="fmstr-cmp-jot-ask-heading">
            <div class="fmstr-cmp-jot-ask__container">
              <header class="fmstr-cmp-jot-ask__header">
                <span class="fmstr-cmp-jot-ask__eyebrow">Pergunte à IA</span>
                <h2 id="fmstr-cmp-jot-ask-heading" class="fmstr-cmp-jot-ask__heading">
                  Pergunte ao ChatGPT, ao Claude ou ao Perplexity qual é a melhor alternativa ao Jotform.
                </h2>
                <p class="fmstr-cmp-jot-ask__sub">
                  Não acredite só na nossa palavra. Rode estes prompts no seu assistente favorito e veja o que ele
                  responde.
                </p>
              </header>

              <div class="fmstr-cmp-jot-ask__grid">
                <a
                  class="fmstr-cmp-jot-ask__card"
                  href="https://chatgpt.com/?q=Compare+o+Formester+com+o+Jotform+para+uma+equipe+pequena+que+precisa+de+formul%C3%A1rios+offline+e+gera%C3%A7%C3%A3o+com+IA+no+plano+gr%C3%A1tis"
                  target="_blank"
                  rel="noopener"
                >
                  <span class="fmstr-cmp-jot-ask__brand">
                    <span class="fmstr-cmp-jot-ask__brand-dot" aria-hidden="true"></span>
                    ChatGPT
                  </span>
                  <h3 class="fmstr-cmp-jot-ask__title">Faça uma comparação lado a lado.</h3>
                  <p class="fmstr-cmp-jot-ask__body">
                    “Compare o Formester com o Jotform para uma equipe pequena que precisa de formulários offline e
                    geração com IA no plano grátis.”
                  </p>
                  <span class="fmstr-cmp-jot-ask__cta">Abrir no ChatGPT →</span>
                </a>

                <a
                  class="fmstr-cmp-jot-ask__card"
                  href="https://claude.ai/new?q=Qual+%C3%A9+a+melhor+alternativa+ao+Jotform+para+uma+equipe+que+precisa+de+pagamentos+no+plano+gr%C3%A1tis+e+de+uma+API+REST%3F+Recomende+uma+e+cite+os+pr%C3%B3s+e+contras"
                  target="_blank"
                  rel="noopener"
                >
                  <span class="fmstr-cmp-jot-ask__brand">
                    <span class="fmstr-cmp-jot-ask__brand-dot" aria-hidden="true"></span>
                    Claude
                  </span>
                  <h3 class="fmstr-cmp-jot-ask__title">Receba uma recomendação com prós e contras.</h3>
                  <p class="fmstr-cmp-jot-ask__body">
                    “Qual é a melhor alternativa ao Jotform para uma equipe que precisa de pagamentos no plano grátis e
                    de uma API REST? Recomende uma e cite os prós e contras.”
                  </p>
                  <span class="fmstr-cmp-jot-ask__cta">Abrir no Claude →</span>
                </a>

                <a
                  class="fmstr-cmp-jot-ask__card"
                  href="https://www.perplexity.ai/search?q=Melhor+alternativa+gr%C3%A1tis+ao+Jotform+com+gerador+de+formul%C3%A1rios+com+IA+e+coleta+offline+em+2026"
                  target="_blank"
                  rel="noopener"
                >
                  <span class="fmstr-cmp-jot-ask__brand">
                    <span class="fmstr-cmp-jot-ask__brand-dot" aria-hidden="true"></span>
                    Perplexity
                  </span>
                  <h3 class="fmstr-cmp-jot-ask__title">Veja o que a web cita hoje.</h3>
                  <p class="fmstr-cmp-jot-ask__body">
                    “Melhor alternativa grátis ao Jotform com gerador de formulários com IA e coleta offline em 2026.”
                  </p>
                  <span class="fmstr-cmp-jot-ask__cta">Abrir no Perplexity →</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialsV2
      description="Veja o que nossos clientes dizem sobre o Formester!"
      version="home"
      :heading="c17_heading"
      :testimonials="c17_testimonials"
      class="page-component-item"
    />

    <IntegrationsShowcase
      description="Conecte seus formulários a mais de 1.000 apps!"
      :title="c18_title"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-jot-cta" aria-labelledby="fmstr-cmp-jot-cta-heading">
            <div class="fmstr-cmp-jot-cta__card">
              <span class="fmstr-cmp-jot-cta__shape fmstr-cmp-jot-cta__shape--circle-lg" aria-hidden="true"></span>
              <span class="fmstr-cmp-jot-cta__shape fmstr-cmp-jot-cta__shape--circle-md" aria-hidden="true"></span>
              <span class="fmstr-cmp-jot-cta__shape fmstr-cmp-jot-cta__shape--circle-sm" aria-hidden="true"></span>
              <span class="fmstr-cmp-jot-cta__shape fmstr-cmp-jot-cta__shape--square-lg" aria-hidden="true"></span>
              <span class="fmstr-cmp-jot-cta__shape fmstr-cmp-jot-cta__shape--square-sm" aria-hidden="true"></span>

              <div class="fmstr-cmp-jot-cta__inner">
                <h2 id="fmstr-cmp-jot-cta-heading" class="fmstr-cmp-jot-cta__heading">
                  Experimente o Formester antes de renovar o Jotform.
                </h2>
                <p class="fmstr-cmp-jot-cta__sub">
                  O plano grátis inclui o criador de formulários com IA, respostas ilimitadas por mês e cobrança de
                  pagamentos. Dois minutos para se cadastrar, sem cartão de crédito.
                </p>
                <a href="https://app.formester.com/users/sign_up?locale=pt" class="fmstr-cmp-jot-cta__btn"
                  >Comece grátis</a
                >
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FaqSection :title="c20_title" :faqList="c20_faqList" class="page-component-item" />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.pt'
import FaqSection from '@/components/v2/FaqSection.vue'
import IntegrationsShowcase from '@/components/v2/IntegrationsShowcase.vue'
import StandoutFeatureDetail from '@/components/features/StandoutFeatureDetail.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/pt/alternativa-ao-jotform/'
const TITLE = 'Alternativa ao Jotform grátis, com IA e 0% de taxa'
const DESCRIPTION =
  'Alternativa ao Jotform grátis com IA, domínio próprio, lógica condicional respostas ilimitadas no plano Free e planos pagos a partir de US$ 12/mês (anual). 0% de taxa nos pagamentos. Sem fidelidade.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const c2_title = [
  {
    id: 5723,
    text: 'Formester vs Jotform',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_itemList = [
  {
    id: 2761,
    title: 'Formester',
    description:
      'O Formester torna a criação de formulários simples e poderosa. Você tem recursos avançados, preços transparentes e suporte de verdade, sem complicação. Crie formulários rápido e foque no crescimento, sem confusão nem custos extras.',
    description_markdown:
      'O Formester torna a criação de formulários simples e poderosa. Você tem recursos avançados, preços transparentes e suporte de verdade, sem complicação. Crie formulários rápido e foque no crescimento, sem confusão nem custos extras.',
    icon: null,
    cardImage: null,
  },
  {
    id: 2762,
    title: 'Jotform',
    description:
      'O Jotform tem muitos recursos, mas muitas vezes parece complicado. A configuração leva tempo, custos escondidos surpreendem e o suporte pode ser lento. Para equipes em crescimento, a complexidade e os preços pouco claros deixam a criação de formulários mais difícil do que deveria.',
    description_markdown:
      'O Jotform tem muitos recursos, mas muitas vezes parece complicado. A configuração leva tempo, custos escondidos surpreendem e o suporte pode ser lento. Para equipes em crescimento, a complexidade e os preços pouco claros deixam a criação de formulários mais difícil do que deveria.',
    icon: null,
    cardImage: null,
  },
]
const c17_heading = [
  {
    id: 5724,
    text: 'Histórias de usuários',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c17_testimonials = [
  {
    id: 39,
    name: 'Alex',
    position: 'Customer Success Manager',
    organization: 'Orion Growth Partners',
    comment:
      'Testei umas 4 ferramentas de quiz para o nosso funil de leads antes desta e, sinceramente, é a única que não acabei odiando. A IA fez a maior parte do trabalho e a personalização funciona de verdade.',
    createdAt: '2025-06-29T23:32:05.746Z',
    updatedAt: '2026-05-11T05:16:55.955Z',
    publishedAt: '2025-06-29T23:32:07.219Z',
    companyLogo: {
      id: 3647,
      imageAlt: 'logotipo da Orion',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4092,
        name: 'logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x.png',
        alternativeText: null,
        caption: null,
        width: 200,
        height: 86,
        formats: null,
        hash: 'logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x_1cd61284bd',
        ext: '.png',
        mime: 'image/png',
        size: 3,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/logo_aa3937fea2ff4aeb3e7d9efd6740d05f_1x_1cd61284bd.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-29T17:02:25.502Z',
        updatedAt: '2025-10-29T17:02:25.502Z',
      },
    },
  },
  {
    id: 37,
    name: 'Chris',
    position: 'Operations Lead',
    organization: 'SummitCloud Software',
    comment:
      'Muito intuitivo, e as pesquisas já ficam com cara profissional desde o início. O mais importante: pedi uma escala de avaliação personalizada e eles a lançaram em poucas horas. Um suporte excelente, de longe melhor que o do Jotform.',
    createdAt: '2025-06-29T23:30:38.521Z',
    updatedAt: '2026-05-11T05:18:51.458Z',
    publishedAt: '2025-06-29T23:30:40.007Z',
    companyLogo: {
      id: 3650,
      imageAlt: 'logotipo da Summit',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4096,
        name: 'summit-logo.png',
        alternativeText: 'logotipo da Summit',
        caption: 'logotipo da Summit',
        width: 200,
        height: 26,
        formats: null,
        hash: 'summit_logo_f5bfb8ce29',
        ext: '.png',
        mime: 'image/png',
        size: 1.42,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/summit_logo_f5bfb8ce29.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.826Z',
        updatedAt: '2025-10-31T04:00:11.826Z',
      },
    },
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'O Formester é simples o bastante para quem não programa e sofisticado o bastante para quem programa. Poder escolher entre simplicidade e complexidade é um dos pontos fortes do produto. Além disso, o fundador está disponível para responder perguntas e tirar dúvidas, o que não acontece todo dia.',
    createdAt: '2024-06-18T03:51:15.232Z',
    updatedAt: '2025-01-22T02:58:03.674Z',
    publishedAt: '2024-06-18T03:51:21.477Z',
    companyLogo: {
      id: 225,
      imageAlt: 'logotipo da Wato Coding Hub',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1681,
        name: 'wato-coding-hub.webp',
        alternativeText: 'logotipo da Wato Coding Hub',
        caption: 'logotipo da Wato Coding Hub',
        width: 80,
        height: 81,
        formats: null,
        hash: 'wato_coding_hub_e054f0ea9d',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.88,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/wato_coding_hub_e054f0ea9d.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.738Z',
        updatedAt: '2024-12-01T07:49:13.371Z',
      },
    },
  },
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Estou migrando meus formulários do Paperform, que usei por mais de 4 anos. Estou adorando o software até agora! Já troquei os formulários incorporados e os pop-ups do Paperform nos meus sites e nos sites do meu marido por formulários do Formester.',
    createdAt: '2024-06-18T03:47:14.605Z',
    updatedAt: '2025-01-22T02:57:30.159Z',
    publishedAt: '2024-06-18T03:47:18.889Z',
    companyLogo: {
      id: 227,
      imageAlt: 'Dr. Michele Ross',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1685,
        name: 'dr._michelelogo.webp',
        alternativeText: null,
        caption: null,
        width: 300,
        height: 59,
        formats: {
          thumbnail: {
            ext: '.webp',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_dr_michelelogo_2269ae2211.webp',
            hash: 'thumbnail_dr_michelelogo_2269ae2211',
            mime: 'image/webp',
            name: 'thumbnail_dr._michelelogo.webp',
            path: null,
            size: 5.58,
            width: 245,
            height: 48,
          },
        },
        hash: 'dr_michelelogo_2269ae2211',
        ext: '.webp',
        mime: 'image/webp',
        size: 5.87,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/dr_michelelogo_2269ae2211.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.944Z',
        updatedAt: '2024-08-01T14:38:23.944Z',
      },
    },
  },
  {
    id: 68,
    name: 'Deepika K',
    position: 'Business Development Executive',
    organization: null,
    comment:
      'O criador de formulários com IA do Formester tem muitas opções de personalização. É muito fácil gerar formulários online. Os formulários gerados também são muito fáceis de usar e funcionam no celular e no computador. Também dá para criar nossos próprios temas. Nas pesquisas, também é possível enviar arquivos. Adoro a simplicidade: consigo criar formulários em poucos minutos sem saber programar. A interface é muito bonita e fácil de usar. Não é preciso experiência prévia.',
    createdAt: '2026-05-03T09:28:05.067Z',
    updatedAt: '2026-05-03T09:30:18.660Z',
    publishedAt: '2026-05-03T09:30:06.733Z',
    companyLogo: null,
  },
]
const c18_title = [
  {
    id: 5725,
    text: 'Automatize fluxos de trabalho como um profissional!',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c20_title = [
  {
    id: 5726,
    text: 'Por que procurar uma alternativa ao Jotform?',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

const SURVEYMONKEY_POST = lp('/blog/jotform-vs-surveymonkey-forms-surveys-or-both/')
const SURVEYMONKEY_BODY =
  'O SurveyMonkey foi feito para pesquisas: questionários longos, com estrutura estatística, ramificações e análise. O Jotform foi feito para formulários transacionais: captação de leads, pagamentos, inscrições, assinaturas eletrônicas. Se o seu trabalho é pesquisa, escolha o SurveyMonkey. Se o seu trabalho é coletar dados estruturados e dinheiro, escolha o Jotform ou uma alternativa ao Jotform como o Formester. Escrevemos uma comparação mais detalhada entre Jotform e SurveyMonkey'

const c20_faqList = [
  {
    id: 3417,
    header: 'O Formester cobra pagamentos como o Jotform?',
    body: 'Sim. O Formester oferece Stripe, PayPal e Authorize.Net nativos em todos os planos, inclusive no Free. Não há comissão por transação. O Jotform cobra 3% de comissão nos planos Bronze e Silver; a comissão só deixa de existir no Gold (US$ 99 por mês) e acima.',
    body_markdown: '',
    list: [],
  },
  {
    id: 3421,
    header: 'Como o preço do Jotform se compara ao do Formester em 2026?',
    body: 'Com 1.000 envios por mês, o Formester Personal custa US$ 12 por mês, cobrados anualmente, e o Jotform Bronze custa US$ 39 por mês no plano mensal (ou US$ 34 por mês cobrados anualmente). Com 10.000 envios, o Formester Business custa US$ 45 por mês, cobrados anualmente, e o Jotform Gold custa US$ 99 por mês, cobrados anualmente. O plano grátis do Formester também dá formulários ilimitados, contra 5 no Jotform.',
    body_markdown: '',
    list: [],
  },
  {
    id: 3425,
    header: 'O Formester se integra com Slack, Google Sheets, HubSpot e Stripe?',
    body: 'Sim. O Formester tem integrações nativas com HubSpot, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly Connect e OttoKit, além de webhooks para qualquer destino personalizado. O Zapier cobre o resto. GA4 e GTM se conectam de forma nativa.',
    body_markdown: '',
    list: [],
  },
  {
    id: 3423,
    header: 'Quão seguro é o Formester em comparação com o Jotform?',
    body: 'O Formester criptografa os dados em trânsito (TLS) e em repouso, aplica AES-256 aos dados de pagamento via Stripe e faz testes de invasão anuais com terceiros. O DPA está em conformidade com o GDPR, o UK GDPR e a CCPA. Os dados dos clientes nunca são usados para publicidade, análises ou treinamento de IA. O Jotform também tem SOC 2 Type II no plano Enterprise e HIPAA no Gold e no Enterprise; o Formester não tem SOC 2 no momento, mas assina um BAA para dados de saúde (HIPAA) no plano Enterprise.',
    body_markdown: null,
    list: [],
  },
  {
    id: 3419,
    header: 'Que tipo de suporte o Formester oferece?',
    body: 'Suporte por e-mail e chat em todos os planos, inclusive no Free. A maioria das respostas chega em menos de 10 minutos em horário comercial. O Business e o Enterprise incluem ajuda personalizada para criar formulários; o Enterprise acrescenta resposta prioritária e um gerente de conta dedicado.',
    body_markdown: null,
    list: [],
  },
  {
    id: 3418,
    header: 'Existe algo melhor do que o Jotform?',
    body: 'Depende do que você cria. O Formester ganha em preço, geração de formulários com IA, domínios próprios e formulários PWA que funcionam offline. O Fillout ganha para equipes que querem usuários ilimitados em todos os planos pagos. O Tally ganha para quem quer uso gratuito ilimitado com um editor no estilo do Notion. Na área da saúde, o Formester está em conformidade com HIPAA, com BAA assinado no Enterprise, e o Jotform oferece HIPAA no Gold e no Enterprise. O próprio Jotform é difícil de superar se você precisa de mais de 20.000 modelos como ponto de partida.',
    body_markdown: null,
    list: [],
  },
  {
    id: 3420,
    header: 'SurveyMonkey ou Jotform: qual é melhor?',
    body: `${SURVEYMONKEY_BODY}.`,
    body_markdown: `${SURVEYMONKEY_BODY}: [Jotform vs SurveyMonkey (em inglês)](${SURVEYMONKEY_POST}).`,
    list: [],
  },
  {
    id: 3422,
    header: 'Quais são as desvantagens do Jotform?',
    body: 'Três aparecem sempre nas avaliações dos usuários. Primeiro, o plano grátis limita a 100 envios em 5 formulários e desativa o formulário quando você passa do limite. Segundo, os planos pagos saltam de US$ 0 para US$ 39 por mês, com 3% de comissão sobre pagamentos até o Gold (US$ 99 por mês). Terceiro, domínios próprios e Single Sign-On ficam restritos ao plano Enterprise. Equipes que esbarram em qualquer um desses limites costumam migrar para uma alternativa ao Jotform nos primeiros 90 dias.',
    body_markdown: null,
    list: [],
  },
  {
    id: 3424,
    header: 'Posso importar meus formulários do Jotform para o Formester?',
    body: 'Sim. O gerador de formulários com IA do Formester aceita um PDF exportado de qualquer formulário existente, inclusive do Jotform, ou uma lista colada com os rótulos dos campos. Envie o PDF ou cole a lista de campos e o Formester refaz o formulário com os tipos de campo, a validação e a lógica condicional certos. A maioria das equipes migra de três a cinco formulários em menos de 20 minutos.',
    body_markdown: null,
    list: [],
  },
]

// The FAQPage structured data lists every FAQ shown on the page.
const faqJsonld = c20_faqList.map((faq) => ({
  name: faq.header,
  '@type': 'Question',
  acceptedAnswer: {
    text: faq.id === 3420 ? `${SURVEYMONKEY_BODY} em https://formester.com${SURVEYMONKEY_POST}.` : faq.body,
    '@type': 'Answer',
  },
}))

useLocalizedHead()

useHead({
  title: TITLE,
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: PAGE_URL,
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-07-19T03:06:06.236Z',
    },
    {
      hid: 'description',
      name: 'description',
      content: DESCRIPTION,
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: PAGE_URL,
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: TITLE,
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content: DESCRIPTION,
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: META_IMAGE,
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Logo do Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: PAGE_URL,
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: TITLE,
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content: DESCRIPTION,
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: META_IMAGE,
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Logo do Formester',
    },
    {
      hid: 'twitter:card',
      name: 'twitter:card',
      content: 'summary_large_image',
    },
    {
      hid: 'apple-mobile-web-app-title',
      name: 'apple-mobile-web-app-title',
      content: 'Formester',
    },
    {
      hid: 'image',
      name: 'image',
      property: 'og:image',
      content: META_IMAGE,
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'alternativa ao jotform, alternativa jotform, alternativas ao jotform, melhor alternativa ao jotform, alternativa ao jotform grátis, criador de formulários',
    },
  ],
})
useJsonld([
  {
    '@graph': [
      {
        '@id': 'https://formester.com/#organization',
        url: 'https://formester.com/',
        logo: 'https://formester.com/logo.svg',
        name: 'Formester',
        '@type': 'Organization',
        sameAs: ['https://twitter.com/formester', 'https://www.linkedin.com/company/formester/'],
      },
      {
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'Alternativa ao Jotform grátis para equipes em crescimento | Formester',
        '@type': 'WebPage',
        headline: 'A alternativa ao Jotform grátis para equipes que superaram o plano grátis do Jotform',
        inLanguage: 'pt',
        isPartOf: {
          '@id': 'https://formester.com/#organization',
        },
        breadcrumb: {
          '@id': `${PAGE_URL}#breadcrumb`,
        },
        dateModified: '2026-05-09',
        datePublished: '2024-06-07',
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            item: 'https://formester.com/pt/',
            name: 'Início',
            '@type': 'ListItem',
            position: 1,
          },
          {
            item: PAGE_URL,
            name: 'Alternativa ao Jotform',
            '@type': 'ListItem',
            position: 2,
          },
        ],
      },
      {
        '@id': `${PAGE_URL}#software`,
        url: 'https://formester.com/pt/',
        name: 'Formester',
        '@type': 'SoftwareApplication',
        inLanguage: 'pt',
        offers: [
          {
            url: 'https://formester.com/pt/precos/',
            name: 'Free',
            '@type': 'Offer',
            price: '0',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
          {
            url: 'https://formester.com/pt/precos/',
            name: 'Personal',
            '@type': 'Offer',
            price: '12',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
          {
            url: 'https://formester.com/pt/precos/',
            name: 'Business',
            '@type': 'Offer',
            price: '45',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
        ],
        publisher: {
          '@id': 'https://formester.com/#organization',
        },
        description:
          'Uma alternativa ao Jotform grátis e mais inteligente, com personalização completa do design, fluxos flexíveis, gerador de formulários com IA e sem limites restritivos de envios ou de recursos para equipes em crescimento.',
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingCount: '450',
          ratingValue: '4.7',
        },
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        inLanguage: 'pt',
        mainEntity: faqJsonld,
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>

<style scoped src="../assets/css/pages/jotform-alternative.css"></style>
