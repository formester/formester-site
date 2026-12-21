<template>
  <div>
    <AiHero
      :description="c0_description"
      type="Form"
      :hideIcons="false"
      buttonText="Criar enquete agora. Sem cadastro para começar."
      placeholder="Descreva o formulário que você precisa…"
      badgeText="EXPERIMENTE AGORA. NÃO PRECISA DE CADASTRO."
      :title="c0_title"
      :suggestions="c0_suggestions"
      :footerItems="c0_footerItems"
      class="page-component-item"
    />

    <TrustSeals :title="c1_title" :logos="c1_logos" class="page-component-item" />

    <Trustbadges :title="c2_title" :badges="c2_badges" class="page-component-item" />

    <ThreeColBenefits
      :description="c3_description"
      :title="c3_title"
      :itemList="c3_itemList"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-why-teams-pick" aria-labelledby="fmstr-cmp-why-teams-pick-title">
            <div class="fmstr-cmp-why-teams-pick__container">
              <div class="fmstr-cmp-why-teams-pick__header">
                <h2 id="fmstr-cmp-why-teams-pick-title" class="fmstr-cmp-why-teams-pick__title">
                  Por que equipes escolhem este criador de enquetes em vez do Google Forms.
                </h2>
                <p class="fmstr-cmp-why-teams-pick__intro">
                  Uma enquete precisa fazer três coisas: trazer respostas rápido, trazê-las das pessoas certas e
                  entregá-las onde você possa agir. Veja como isso funciona, na ordem.
                </p>
              </div>

              <div class="fmstr-cmp-why-teams-pick__grid">
                <article class="fmstr-cmp-why-teams-pick__card">
                  <div class="fmstr-cmp-why-teams-pick__icon" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4"></path>
                      <circle cx="12" cy="12" r="4"></circle>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-why-teams-pick__card-title">Placar ao vivo, atualizado a cada voto.</h3>
                  <p class="fmstr-cmp-why-teams-pick__card-body">
                    Veja o gráfico de resultados mudar no painel enquanto as pessoas respondem. Sem recarregar, sem
                    esperar. A mesma visualização funciona na tela de uma reunião durante um evento ao vivo, no celular
                    de quem organiza depois do evento e em um relatório incorporado que você envia a um gestor.
                  </p>
                </article>

                <article class="fmstr-cmp-why-teams-pick__card">
                  <div class="fmstr-cmp-why-teams-pick__icon" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
                      <polyline points="16 6 12 2 8 6"></polyline>
                      <line x1="12" y1="2" x2="12" y2="15"></line>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-why-teams-pick__card-title">
                    Seis formas de compartilhar, incluindo a que seu público usa.
                  </h3>
                  <p class="fmstr-cmp-why-teams-pick__card-body">
                    Link público, QR code, seis modos de incorporação (embutido, pop-up, barra lateral, aba lateral,
                    popover, tela cheia) e compartilhamento nativo para Website, E-mail, Shopify, WordPress, Webflow,
                    Canva e Wix. Escolha o que combina com a forma como seu público já abre links.
                  </p>
                </article>

                <article class="fmstr-cmp-why-teams-pick__card">
                  <div class="fmstr-cmp-why-teams-pick__icon" aria-hidden="true">
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect x="3" y="11" width="18" height="11" rx="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-why-teams-pick__card-title">
                    Limite as respostas, trave por IP ou encerre em uma data.
                  </h3>
                  <p class="fmstr-cmp-why-teams-pick__card-body">
                    Uma enquete gratuita sem controles é uma enquete que sofre votação em massa. Defina um limite fixo
                    de respostas, restrinja por IP ou e-mail para que a mesma pessoa não vote duas vezes, programe os
                    horários de abertura e de encerramento ou proteja o link com senha. O plano gratuito inclui os
                    quatro.
                  </p>
                </article>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <FeatureShowcase
      :description="c5_description"
      steps
      :title="c5_title"
      :itemList="c5_itemList"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-personas" aria-labelledby="fmstr-cmp-personas-title">
            <div class="fmstr-cmp-personas__container">
              <div class="fmstr-cmp-personas__header">
                <h2 id="fmstr-cmp-personas-title" class="fmstr-cmp-personas__title">
                  Feito para as enquetes que você realmente faz.
                </h2>
                <p class="fmstr-cmp-personas__intro">
                  Um criador de enquetes grátis só é útil se combina com o jeito como sua equipe já trabalha. Seis
                  padrões comuns que vemos, e as pessoas que os usam.
                </p>
              </div>

              <div class="fmstr-cmp-personas__grid">
                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 11l18-5v12L3 14v-3z"></path>
                      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">
                    Profissionais de marketing com enquetes de feedback rápido.
                  </h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Teste um slogan, o nome de um recurso ou qual de três ganchos de landing page publicar. Uma
                    pergunta, três opções, link em um post no X ou no LinkedIn, resultados em uma hora.
                  </p>
                </article>

                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2"></rect>
                      <path d="M16 2v4M8 2v4M3 10h18"></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">
                    Anfitriões de eventos com enquetes ao vivo com a plateia.
                  </h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Projete um QR code na tela, deixe os participantes votarem pelo celular e mostre o placar ao vivo
                    enquanto o slide é atualizado. Funciona para perguntas e respostas de keynote, votações em sessões
                    paralelas e feedback no fim da sessão.
                  </p>
                </article>

                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path
                        d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
                      ></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">
                    Equipes de sucesso do cliente com enquetes de NPS e CSAT.
                  </h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Envie um link de um toque quando um chamado de suporte for encerrado, depois do onboarding ou depois
                    de uma conversa de renovação. A nota chega ao painel, e uma pergunta de acompanhamento opcional só
                    aparece se a nota ficar abaixo de 7.
                  </p>
                </article>

                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">
                    Gerentes de produto com enquetes de votação de recursos.
                  </h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Coloque uma enquete em um e-mail de notas de versão ou em um fórum da comunidade. Cinco recursos
                    candidatos, quem vota os ordena e os resultados vão direto para o documento de planejamento via
                    Webhooks.
                  </p>
                </article>

                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">
                    Equipes de comunicação interna com enquetes rápidas de clima.
                  </h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Duas perguntas, anônimas, enviadas toda sexta. Incorpore na intranet da empresa, restrinja por
                    domínio de e-mail e acompanhe as tendências ao longo das semanas na aba de análises.
                  </p>
                </article>

                <article class="fmstr-cmp-personas__card">
                  <div class="fmstr-cmp-personas__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                      <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-personas__card-title">Professores com enquetes em sala de aula.</h3>
                  <p class="fmstr-cmp-personas__card-body">
                    Uma pergunta por slide, de múltipla escolha ou de avaliação. Os alunos escaneiam um QR code no
                    projetor, votam de qualquer dispositivo e o professor vê a distribuição das respostas em tempo real.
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
          <section class="fmstr-cmp-privacy" aria-labelledby="fmstr-cmp-privacy-heading">
            <div class="fmstr-cmp-privacy__container">
              <div class="fmstr-cmp-privacy__inner">
                <div class="fmstr-cmp-privacy__text">
                  <span class="fmstr-cmp-privacy__eyebrow">Os dados da sua enquete são seus</span>
                  <h2 id="fmstr-cmp-privacy-heading" class="fmstr-cmp-privacy__heading">
                    Faça uma enquete que continua sendo só uma enquete.
                  </h2>
                  <div class="fmstr-cmp-privacy__body">
                    <p>
                      Quando você coleta votos, os votos pertencem a você. Não usamos os Dados do Cliente para treinar
                      modelos de IA, direcionar anúncios, fazer análises ou melhorar nosso produto. Esse compromisso
                      está no nosso Data Processing Agreement, seção 4.4, e vale para o gerador de perguntas com IA da
                      mesma forma que para os envios de formulários.
                    </p>
                    <p>
                      As enquetes são criptografadas em trânsito com TLS, os dados de pagamento (se você cobrar para
                      participar de uma enquete) são criptografados com AES-256 na camada do Stripe, e o banco de dados
                      roda no Heroku, com failover entre servidor primário e standby e backups criptografados de 90
                      dias. A infraestrutura está em conformidade com o GDPR, o UK GDPR e a CCPA.
                    </p>
                  </div>
                </div>

                <aside class="fmstr-cmp-privacy__card">
                  <span class="fmstr-cmp-privacy__pill">Versão em linguagem simples</span>
                  <blockquote class="fmstr-cmp-privacy__quote">
                    “Os Dados do Cliente não serão usados pela Formester para análises, publicidade, marketing ou
                    treinamento de modelos de IA/ML. Os subprocessadores operam sob o mesmo limite.”
                  </blockquote>
                  <hr class="fmstr-cmp-privacy__divider" />
                  <p class="fmstr-cmp-privacy__cite">
                    Data Processing Agreement do Formester, seção 4.4. Traduzido do inglês.
                  </p>
                  <div class="fmstr-cmp-privacy__links">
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
          <section class="fmstr-cmp-comparison-table" aria-labelledby="fmstr-cmp-comparison-table-title">
            <div class="fmstr-cmp-comparison-table__container">
              <div class="fmstr-cmp-comparison-table__header">
                <h2 id="fmstr-cmp-comparison-table-title" class="fmstr-cmp-comparison-table__title">
                  Criador de enquetes grátis vs. ferramenta paga de pesquisa.
                </h2>
                <p class="fmstr-cmp-comparison-table__intro">
                  A maioria das páginas de “enquete grátis” nos resultados de busca são widgets sem recursos ou
                  ferramentas completas de pesquisa com um paywall em volta. Esta é a comparação honesta.
                </p>
              </div>

              <div class="fmstr-cmp-comparison-table__scroll">
                <table class="fmstr-cmp-comparison-table__table">
                  <thead>
                    <tr>
                      <th class="fmstr-cmp-comparison-table__row-label" scope="col">O que você precisa</th>
                      <th class="fmstr-cmp-comparison-table__th--us" scope="col">
                        Criador de enquetes grátis (Formester)
                      </th>
                      <th scope="col">Ferramenta só de widget</th>
                      <th scope="col">Ferramenta paga de pesquisa, plano gratuito</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">
                        Criar uma enquete sem cadastro para ver como fica
                      </td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Sim, nesta página
                      </td>
                      <td>Sim</td>
                      <td>Em geral não, cadastro primeiro</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">Respostas mensais grátis</td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Ilimitadas, em todos os planos
                      </td>
                      <td>100 a 200, em geral</td>
                      <td>10 a 50, em geral</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">
                        Gerador de perguntas com IA no plano gratuito
                      </td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Sim
                      </td>
                      <td>
                        <span class="fmstr-cmp-comparison-table__cross" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg> </span
                        >Não
                      </td>
                      <td>Raramente</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">Incorporar a enquete no seu site</td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >6 modos (embutido, pop-up, barra lateral, aba lateral, popover, tela cheia)
                      </td>
                      <td>1 modo</td>
                      <td>1 a 2 modos</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">QR code por enquete (JPEG / SVG / PNG)</td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Sim
                      </td>
                      <td>Às vezes</td>
                      <td>Raramente no plano gratuito</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">
                        Limitar respostas, restringir por IP, proteger com senha
                      </td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Os três no plano gratuito
                      </td>
                      <td>
                        <span class="fmstr-cmp-comparison-table__cross" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg> </span
                        >Não
                      </td>
                      <td>Em geral pago</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">
                        Resultados ao vivo visíveis durante a votação
                      </td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Sim
                      </td>
                      <td>Sim</td>
                      <td>Em geral não no plano gratuito</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">
                        HubSpot / Sheets / Slack / Stripe / Webhooks nativos
                      </td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Sim, no plano gratuito
                      </td>
                      <td>
                        <span class="fmstr-cmp-comparison-table__cross" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg> </span
                        >Não
                      </td>
                      <td>Só nos planos pagos</td>
                    </tr>
                    <tr>
                      <td class="fmstr-cmp-comparison-table__row-label">Acesso por agente de IA / servidor MCP</td>
                      <td class="fmstr-cmp-comparison-table__td--us">
                        <span class="fmstr-cmp-comparison-table__check" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg> </span
                        >Sim, plano Business ou superior
                      </td>
                      <td>
                        <span class="fmstr-cmp-comparison-table__cross" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg> </span
                        >Não
                      </td>
                      <td>
                        <span class="fmstr-cmp-comparison-table__cross" aria-hidden="true">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="2.5"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          >
                            <line x1="18" y1="6" x2="6" y2="18"></line>
                            <line x1="6" y1="6" x2="18" y2="18"></line>
                          </svg> </span
                        >Não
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

    <FeatureShowcase :steps="false" :title="c9_title" :itemList="c9_itemList" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-real-polls" aria-labelledby="fmstr-cmp-real-polls-title">
            <div class="fmstr-cmp-real-polls__container">
              <div class="fmstr-cmp-real-polls__header">
                <h2 id="fmstr-cmp-real-polls-title" class="fmstr-cmp-real-polls__title">
                  Veja funcionando em três enquetes reais.
                </h2>
                <p class="fmstr-cmp-real-polls__intro">
                  Três equipes que fizeram uma enquete no Formester no último trimestre, e o que receberam.
                </p>
              </div>

              <div class="fmstr-cmp-real-polls__grid">
                <div class="fmstr-cmp-real-polls__col">
                  <article class="fmstr-cmp-real-polls__card">
                    <div class="fmstr-cmp-real-polls__head">
                      <span class="fmstr-cmp-real-polls__cat">Sucesso do cliente</span>
                      <h3 class="fmstr-cmp-real-polls__card-title">CSAT pós-renovação</h3>
                      <p class="fmstr-cmp-real-polls__meta"><b>Origem:</b> Equipe de sucesso do cliente, SaaS B2B</p>
                      <p class="fmstr-cmp-real-polls__meta">
                        <b>Resultado:</b> 1 pergunta, comentário opcional, anônima
                      </p>
                      <div class="fmstr-cmp-real-polls__pills">
                        <span class="fmstr-cmp-real-polls__pill">5 perguntas</span>
                        <span class="fmstr-cmp-real-polls__pill">45 s para responder</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__body">
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q1</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Como você avalia a conversa de renovação? (escala de 1 a 5)
                        </div>
                      </div>
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q2</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Há algo que deveríamos ter feito de outra forma? (texto aberto, opcional)
                        </div>
                      </div>
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q3</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Você nos recomendaria a um colega? (sim / não / não sei)
                        </div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__foot">Mais 2 perguntas condicionais</div>
                  </article>
                  <a class="fmstr-cmp-real-polls__cta" :href="lp('/templates/customer-satisfaction-survey-696/')"
                    >Usar este modelo (em inglês) →</a
                  >
                </div>

                <div class="fmstr-cmp-real-polls__col">
                  <article class="fmstr-cmp-real-polls__card">
                    <div class="fmstr-cmp-real-polls__head">
                      <span class="fmstr-cmp-real-polls__cat">Evento ao vivo</span>
                      <h3 class="fmstr-cmp-real-polls__card-title">Pulso da plateia ao vivo</h3>
                      <p class="fmstr-cmp-real-polls__meta">
                        <b>Origem:</b> Equipe de marketing, anfitriã de conferência virtual
                      </p>
                      <p class="fmstr-cmp-real-polls__meta">
                        <b>Resultado:</b> QR code projetado no palco, placar ao vivo exibido para a sala
                      </p>
                      <div class="fmstr-cmp-real-polls__pills">
                        <span class="fmstr-cmp-real-polls__pill">3 perguntas</span>
                        <span class="fmstr-cmp-real-polls__pill">30 s para responder</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__body">
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q1</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Qual destes recursos é mais importante para você? (3 opções, múltipla escolha)
                        </div>
                      </div>
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q2</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Qual a chance de você usar o que mostramos hoje? (escala de 1 a 10)
                        </div>
                      </div>
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q3</div>
                        <div class="fmstr-cmp-real-polls__qt">Quer a gravação? (sim / não, coleta o e-mail)</div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__foot">Gráfico em tempo real na tela</div>
                  </article>
                  <a class="fmstr-cmp-real-polls__cta" :href="lp('/templates/event-feedback-survey-698/')"
                    >Usar este modelo (em inglês) →</a
                  >
                </div>

                <div class="fmstr-cmp-real-polls__col">
                  <article class="fmstr-cmp-real-polls__card">
                    <div class="fmstr-cmp-real-polls__head">
                      <span class="fmstr-cmp-real-polls__cat">Comunicação interna</span>
                      <h3 class="fmstr-cmp-real-polls__card-title">Pulso de sexta</h3>
                      <p class="fmstr-cmp-real-polls__meta">
                        <b>Origem:</b> Equipe de comunicação interna, área de engenharia com 80 pessoas
                      </p>
                      <p class="fmstr-cmp-real-polls__meta">
                        <b>Resultado:</b> Incorporada na intranet, restrita ao e-mail da empresa
                      </p>
                      <div class="fmstr-cmp-real-polls__pills">
                        <span class="fmstr-cmp-real-polls__pill">2 perguntas</span>
                        <span class="fmstr-cmp-real-polls__pill">20 s para responder</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__body">
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q1</div>
                        <div class="fmstr-cmp-real-polls__qt">
                          Como foi sua semana? (boa / neutra / difícil, anônima)
                        </div>
                      </div>
                      <div class="fmstr-cmp-real-polls__qa">
                        <div class="fmstr-cmp-real-polls__qn">Q2</div>
                        <div class="fmstr-cmp-real-polls__qt">Algo está bloqueando você? (texto aberto, opcional)</div>
                      </div>
                    </div>
                    <div class="fmstr-cmp-real-polls__foot">Gráfico de tendência ao longo de 12 semanas</div>
                  </article>
                  <a
                    class="fmstr-cmp-real-polls__cta"
                    :href="lp('/templates/employee-engagement-survey-template-17645/')"
                    >Usar este modelo (em inglês) →</a
                  >
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-poll-attributes" aria-labelledby="fmstr-cmp-poll-attributes-title">
            <div class="fmstr-cmp-poll-attributes__container">
              <div class="fmstr-cmp-poll-attributes__header">
                <h2 id="fmstr-cmp-poll-attributes-title" class="fmstr-cmp-poll-attributes__title">
                  O que este criador de enquetes aceita, o que ele gera e onde ele publica.
                </h2>
                <p class="fmstr-cmp-poll-attributes__intro">
                  Referência para consulta rápida. Use antes de escolher um plano gratuito que você vai superar.
                </p>
              </div>

              <dl class="fmstr-cmp-poll-attributes__list">
                <div class="fmstr-cmp-poll-attributes__row">
                  <dt class="fmstr-cmp-poll-attributes__label">
                    <span class="fmstr-cmp-poll-attributes__tile" aria-hidden="true">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="M14 3v5h5M21 8v13H3V3h11l7 5z"></path>
                      </svg>
                    </span>
                    <span class="fmstr-cmp-poll-attributes__label-text"
                      ><strong>Entradas</strong><span>O que você pode enviar</span>
                    </span>
                  </dt>
                  <dd class="fmstr-cmp-poll-attributes__value">
                    <p>
                      Um prompt de texto para a IA, uma lista de perguntas que você escreveu e colou, um PDF (até 100 MB
                      no plano gratuito) ou um modelo da biblioteca para começar.
                    </p>
                    <div class="fmstr-cmp-poll-attributes__chips">
                      <span class="fmstr-cmp-poll-attributes__chip">Prompt</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Lista colada</span>
                      <span class="fmstr-cmp-poll-attributes__chip">PDF</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Modelo</span>
                    </div>
                  </dd>
                </div>

                <div class="fmstr-cmp-poll-attributes__row">
                  <dt class="fmstr-cmp-poll-attributes__label">
                    <span class="fmstr-cmp-poll-attributes__tile" aria-hidden="true">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M9 12l2 2 4-4"></path>
                      </svg>
                    </span>
                    <span class="fmstr-cmp-poll-attributes__label-text"
                      ><strong>Tipos de pergunta</strong><span>O que a enquete pode perguntar</span>
                    </span>
                  </dt>
                  <dd class="fmstr-cmp-poll-attributes__value">
                    <p>
                      Escolha única, múltipla escolha, lista suspensa, verdadeiro/falso (entregue como escolha única),
                      avaliação (de 1 a 5 / de 1 a 10), ordenação, texto aberto. Escolha por imagem e escolha em matriz
                      existem como campos manuais (a IA não os gera automaticamente).
                    </p>
                    <div class="fmstr-cmp-poll-attributes__chips">
                      <span class="fmstr-cmp-poll-attributes__chip">Única</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Múltipla</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Lista suspensa</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Avaliação</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Ordenação</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Texto aberto</span>
                    </div>
                  </dd>
                </div>

                <div class="fmstr-cmp-poll-attributes__row">
                  <dt class="fmstr-cmp-poll-attributes__label">
                    <span class="fmstr-cmp-poll-attributes__tile" aria-hidden="true">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <circle cx="18" cy="5" r="3"></circle>
                        <circle cx="6" cy="12" r="3"></circle>
                        <circle cx="18" cy="19" r="3"></circle>
                        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                      </svg>
                    </span>
                    <span class="fmstr-cmp-poll-attributes__label-text"
                      ><strong>Compartilhamento</strong><span>Como você compartilha</span>
                    </span>
                  </dt>
                  <dd class="fmstr-cmp-poll-attributes__value">
                    <p>
                      Link público, QR code (JPEG / SVG / PNG), seis modos de incorporação (embutido, pop-up, barra
                      lateral, aba lateral, popover, tela cheia) e compartilhamento nativo para Website, E-mail,
                      Shopify, WordPress, Webflow, Canva e Wix.
                    </p>
                    <div class="fmstr-cmp-poll-attributes__chips">
                      <span class="fmstr-cmp-poll-attributes__chip">Link</span>
                      <span class="fmstr-cmp-poll-attributes__chip">QR</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Incorporar x 6</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Nativo x 7</span>
                    </div>
                  </dd>
                </div>

                <div class="fmstr-cmp-poll-attributes__row">
                  <dt class="fmstr-cmp-poll-attributes__label">
                    <span class="fmstr-cmp-poll-attributes__tile" aria-hidden="true">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="16 18 22 12 16 6"></polyline>
                        <polyline points="8 6 2 12 8 18"></polyline>
                      </svg>
                    </span>
                    <span class="fmstr-cmp-poll-attributes__label-text"
                      ><strong>Integrações</strong><span>O que você pode conectar</span>
                    </span>
                  </dt>
                  <dd class="fmstr-cmp-poll-attributes__value">
                    <p>
                      HubSpot, Salesforce, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, OttoKit,
                      Webhooks (3 eventos), GA4 e GTM nativos. Além disso, o Zapier conecta mais de 1.000 apps.
                    </p>
                    <div class="fmstr-cmp-poll-attributes__chips">
                      <span class="fmstr-cmp-poll-attributes__chip">HubSpot</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Sheets</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Slack</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Stripe</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Webhooks</span>
                      <span class="fmstr-cmp-poll-attributes__chip">Zapier</span>
                    </div>
                  </dd>
                </div>
              </dl>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-agents-api" aria-labelledby="fmstr-cmp-agents-api-title">
            <div class="fmstr-cmp-agents-api__container">
              <div class="fmstr-cmp-agents-api__header">
                <span class="fmstr-cmp-agents-api__eyebrow">Agentes + API</span>
                <h2 id="fmstr-cmp-agents-api-title" class="fmstr-cmp-agents-api__title">
                  Os dados da sua enquete, prontos para a IA que você já usa.
                </h2>
                <p class="fmstr-cmp-agents-api__intro">
                  A maioria das ferramentas de enquete termina no painel. O Formester tem um servidor MCP e uma API REST
                  pública para que o agente em quem você já confia leia as respostas das enquetes, abra novos chamados
                  ou envie os resultados para o resto da sua stack.
                </p>
              </div>

              <div class="fmstr-cmp-agents-api__grid">
                <article class="fmstr-cmp-agents-api__card">
                  <span class="fmstr-cmp-agents-api__badge">Servidor MCP</span>
                  <h3 class="fmstr-cmp-agents-api__card-title">
                    Conecte o Claude ou o ChatGPT aos dados da sua enquete.
                  </h3>
                  <div class="fmstr-cmp-agents-api__chips">
                    <span class="fmstr-cmp-agents-api__chip">Claude</span>
                    <span class="fmstr-cmp-agents-api__chip">ChatGPT</span>
                    <span class="fmstr-cmp-agents-api__chip">Agentes personalizados</span>
                  </div>
                  <p class="fmstr-cmp-agents-api__body">
                    Entregue ao agente um token com os escopos certos. Peça que ele resuma a enquete de clima da semana
                    passada, destaque os comentários que mencionam “burnout” ou compare as notas de CSAT entre dois
                    segmentos. O agente lê pelos mesmos escopos que a API usa, então o que o agente vê é o que você
                    autorizou.
                  </p>
                  <a class="fmstr-cmp-agents-api__cta" href="https://docs.formester.com/formester-mcp-server.html"
                    >Ler a documentação do MCP (em inglês) →</a
                  >
                </article>

                <article class="fmstr-cmp-agents-api__card">
                  <span class="fmstr-cmp-agents-api__badge fmstr-cmp-agents-api__badge--alt">API REST v2</span>
                  <h3 class="fmstr-cmp-agents-api__card-title">Envie e busque respostas de enquetes por código.</h3>
                  <div class="fmstr-cmp-agents-api__chips">
                    <span class="fmstr-cmp-agents-api__chip">Token de autoatendimento</span>
                    <span class="fmstr-cmp-agents-api__chip">Escopo no nível da organização</span>
                    <span class="fmstr-cmp-agents-api__chip">Plano Business ou superior</span>
                  </div>
                  <p class="fmstr-cmp-agents-api__body">
                    Busque os envios das enquetes, envie URLs de enquete pré-preenchidas e acione webhooks nos eventos
                    de envio. O token é emitido por autoatendimento em app.formester.com/api. A v1 (no nível do
                    formulário) está obsoleta; a v2 (no nível da organização) é o caminho daqui para a frente.
                  </p>
                  <a class="fmstr-cmp-agents-api__cta" href="https://docs.formester.com/formester-api.html"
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
          <section class="fmstr-cmp-templates-grid" aria-labelledby="fmstr-cmp-templates-grid-title">
            <div class="fmstr-cmp-templates-grid__container">
              <div class="fmstr-cmp-templates-grid__header">
                <h2 id="fmstr-cmp-templates-grid-title" class="fmstr-cmp-templates-grid__title">
                  Mais de 100 modelos de enquete prontos. Escolha um e publique em dois minutos.
                </h2>
                <p class="fmstr-cmp-templates-grid__intro">
                  Seis dos modelos de enquete mais usados da biblioteca do Formester. CSAT, NPS, engajamento, feedback
                  de evento, reconhecimento de marca, todos abrem no editor com a lógica das perguntas já configurada.
                  Os modelos estão em inglês.
                </p>
              </div>

              <div class="fmstr-cmp-templates-grid__grid">
                <a :href="lp('/templates/customer-satisfaction-survey-696/')" class="fmstr-cmp-templates-grid__card">
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <polygon
                        points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
                      ></polygon>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Customer Satisfaction (CSAT) Survey</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">
                      CSAT de uma pergunta, com acompanhamento opcional.
                    </div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>

                <a :href="lp('/templates/customer-feedback-survey-17647/')" class="fmstr-cmp-templates-grid__card">
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Customer Feedback Survey</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">
                      Cinco perguntas, pós-compra, acompanhamento condicional.
                    </div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>

                <a
                  :href="lp('/templates/employee-engagement-survey-template-17645/')"
                  class="fmstr-cmp-templates-grid__card"
                >
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                      <circle cx="9" cy="7" r="4"></circle>
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Employee Engagement Survey</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">Anônima, dez perguntas, periodicidade semanal.</div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>

                <a :href="lp('/templates/event-feedback-survey-698/')" class="fmstr-cmp-templates-grid__card">
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2"></rect>
                      <path d="M16 2v4M8 2v4M3 10h18"></path>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Event Feedback Survey</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">
                      Três perguntas, compartilhável por QR code no palco.
                    </div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>

                <a :href="lp('/templates/conference-feedback-survey-27598/')" class="fmstr-cmp-templates-grid__card">
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 3h18v4H3zM3 11h12v4H3zM3 19h18v2H3z"></path>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Conference Feedback Survey</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">Ordenação de várias sessões, com texto aberto.</div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>

                <a
                  :href="lp('/templates/brand-awareness-survey-template-1659/')"
                  class="fmstr-cmp-templates-grid__card"
                >
                  <span class="fmstr-cmp-templates-grid__icon" aria-hidden="true">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.8"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <circle cx="12" cy="12" r="10"></circle>
                      <path
                        d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"
                      ></path>
                    </svg>
                  </span>
                  <div>
                    <h3 class="fmstr-cmp-templates-grid__card-title">Brand Awareness Survey</h3>
                    <div class="fmstr-cmp-templates-grid__card-sub">Reconhecimento, lembrança, recomendação.</div>
                  </div>
                  <span class="fmstr-cmp-templates-grid__arrow" aria-hidden="true">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </span>
                </a>
              </div>

              <div class="fmstr-cmp-templates-grid__footer">
                <a class="fmstr-cmp-templates-grid__footer-link" :href="lp('/templates/categories/survey-forms/')"
                  >Ver mais de 100 modelos de enquete (em inglês) →</a
                >
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialsV2
      description="Veja o que nossos clientes dizem sobre a experiência com o Formester!"
      version="home"
      note="Os depoimentos foram traduzidos do inglês."
      :heading="c14_heading"
      :testimonials="c14_testimonials"
      class="page-component-item"
    />

    <CallToActionSection :ctaValue="c15_ctaValue" class="page-component-item" />

    <FaqSection :title="c16_title" :faqList="c16_faqList" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-more-ai-tools" aria-labelledby="fmstr-cmp-more-ai-tools-title">
            <div class="fmstr-cmp-more-ai-tools__container">
              <div class="fmstr-cmp-more-ai-tools__header">
                <h2 id="fmstr-cmp-more-ai-tools-title" class="fmstr-cmp-more-ai-tools__title">
                  Mais ferramentas de IA do Formester.
                </h2>
              </div>

              <div class="fmstr-cmp-more-ai-tools__grid">
                <a class="fmstr-cmp-more-ai-tools__tile" :href="lp('/ai-form-generator/')">
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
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
                      <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                      <path d="M9 9h6M9 13h6M9 17h3"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__tile-title">Gerador de formulários com IA</h3>
                  <p class="fmstr-cmp-more-ai-tools__tile-body">
                    Crie qualquer formulário web a partir de um prompt, PDF ou modelo.
                  </p>
                  <span class="fmstr-cmp-more-ai-tools__cta">Abrir →</span>
                </a>

                <a class="fmstr-cmp-more-ai-tools__tile" :href="lp('/ai-survey-generator/')">
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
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
                      <rect x="2" y="3" width="20" height="14" rx="2"></rect>
                      <path d="M8 21h8M12 17v4"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__tile-title">Gerador de pesquisas com IA</h3>
                  <p class="fmstr-cmp-more-ai-tools__tile-body">Gere pesquisas completas com lógica condicional.</p>
                  <span class="fmstr-cmp-more-ai-tools__cta">Abrir →</span>
                </a>

                <a class="fmstr-cmp-more-ai-tools__tile" :href="lp('/ai-quiz-maker/')">
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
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
                      <path d="M9 11l3 3L22 4"></path>
                      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__tile-title">Criador de quiz com IA</h3>
                  <p class="fmstr-cmp-more-ai-tools__tile-body">
                    Corrija quizzes automaticamente, com notas de aprovação e reprovação.
                  </p>
                  <span class="fmstr-cmp-more-ai-tools__cta">Abrir →</span>
                </a>

                <a class="fmstr-cmp-more-ai-tools__tile" :href="lp('/build-conditional-logic-forms-with-ai/')">
                  <span class="fmstr-cmp-more-ai-tools__icon" aria-hidden="true">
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
                      <circle cx="6" cy="6" r="3"></circle>
                      <circle cx="18" cy="6" r="3"></circle>
                      <circle cx="12" cy="18" r="3"></circle>
                      <path d="M6 9v3a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V9"></path>
                    </svg>
                  </span>
                  <h3 class="fmstr-cmp-more-ai-tools__tile-title">IA para lógica condicional (em inglês)</h3>
                  <p class="fmstr-cmp-more-ai-tools__tile-body">Lógica de ramificação em linguagem simples.</p>
                  <span class="fmstr-cmp-more-ai-tools__cta">Abrir →</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  </div>
</template>
<script setup>
import { TEAM_COUNT, USER_COUNT } from '@/constants/userCount.pt'
import { personalMonthly } from '@/constants/plan.pt'
import AiHero from '@/components/features/AiHero.vue'
import CallToActionSection from '@/components/CallToActionSection.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FeatureShowcase from '@/components/features/FeatureShowcase.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import ThreeColBenefits from '@/components/features/ThreeColBenefits.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/pt/criar-enquete/'
const TITLE = 'Criar enquete grátis: votação online em 30 segundos'
const DESCRIPTION =
  'Criar enquete grátis para eventos, feedback de clientes e clima da equipe. Faça uma votação online em 30 s e compartilhe por link, QR code ou incorporação.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

// Same shape as the CMS media fields FeatureShowcase and ThreeColBenefits read.
const strapiImage = (url, alt, width, height) => ({ imageAlt: alt, imageUrl: null, image: { url, width, height } })
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/'

const c0_description =
  'Digite sua pergunta, coloque as respostas e publique uma enquete online em menos de um minuto. Enquetes e respostas ilimitadas no plano gratuito, sem limites para você superar. Resultados ao vivo, compartilhamento por QR code e seis modos de incorporação, tudo no plano gratuito.'
const c0_title = [
  { id: 4944, text: 'Criar enquete grátis: ', highlight: false, color: '#000000', bold: false },
  { id: 4946, text: 'votação online', highlight: true, color: '#000000', bold: false },
  { id: 4947, text: ' em segundos.', highlight: false, color: '#000000', bold: false },
]
// The suggestions are prompts the AI receives, so they're written as short briefs.
const c0_suggestions = [
  {
    id: 44,
    text: 'Crie uma enquete de 1 pergunta com 3 opções para testar um slogan em um post.',
    label: 'Enquete de slogan',
  },
  {
    id: 43,
    text: 'Crie uma enquete ao vivo com a plateia para perguntas e respostas de uma keynote, com QR code e resultados em tempo real.',
    label: 'Enquete ao vivo com a plateia',
  },
  {
    id: 45,
    text: 'Crie uma enquete de votação de recursos com 5 recursos candidatos e votação por ordem de preferência.',
    label: 'Votação de recursos',
  },
]
const c0_footerItems = [
  { id: 2669, text: '✓ Respostas ilimitadas, grátis' },
  { id: 2670, text: '✓ Resultados ao vivo em tempo real' },
  { id: 2671, text: '✓ Seis modos de incorporação + QR code' },
  { id: 2672, text: `✓ Mais de ${TEAM_COUNT} equipes usam o Formester` },
]

const c1_title = []
// Customer logos: the alt text is each customer's name.
const c1_logos = [
  {
    id: 4097,
    imageAlt: 'Tedx Paris Organizer',
    imageUrl: `${S3}tedx_3c0e17bf72.png`,
    width: null,
    height: null,
    image: null,
  },
  { id: 4098, imageAlt: 'Vue Jobs', imageUrl: `${S3}vue_jobs_9705e4cfbe.svg`, width: 110, height: null, image: null },
  { id: 4099, imageAlt: 'Mayple', imageUrl: `${S3}mayple_67fe487816.png`, width: null, height: null, image: null },
  {
    id: 4101,
    imageAlt: 'Equipal',
    imageUrl: `${S3}equipment_connect_b753319419.png`,
    width: null,
    height: null,
    image: null,
  },
  {
    id: 4100,
    imageAlt: 'Vue Conference Toronto',
    imageUrl: `${S3}vueconf_black_43e8b6a164.png`,
    width: null,
    height: null,
    image: null,
  },
]

const c2_title = [
  {
    id: 4945,
    text: `Mais de ${USER_COUNT} empresas no mundo todo confiam no Formester`,
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_badges = []

const c3_description =
  'Crie e gerencie enquetes online envolventes, com recursos de IA poderosos, personalização fácil e análises detalhadas. O criador de enquetes com IA grátis do Formester ajuda você a criar, compartilhar e acompanhar enquetes sem esforço, para ter mais engajamento e tomar decisões melhores.'
const c3_title = [
  { id: 4949, text: 'Vantagens do nosso criador de enquetes com IA grátis', highlight: false, color: null, bold: null },
]
const c3_itemList = [
  {
    id: 2500,
    title: 'Criação de enquetes com IA',
    description:
      'Gere perguntas de enquete inteligentes na hora com nosso gerador de enquetes com IA. Economize tempo e crie enquetes online relevantes sem começar do zero.',
    description_markdown:
      'Deixe a IA montar as perguntas da sua enquete na hora. Economize tempo e crie enquetes inteligentes e relevantes sem começar do zero.',
    icon: null,
    cardImage: strapiImage(`${S3}Rocket_3a244016f9.svg`, 'ícone de estrela', 68, 68),
  },
  {
    id: 2511,
    title: 'Marca personalizada',
    description:
      'Personalize suas enquetes online com seu logo, as cores e os estilos da sua marca para manter um visual consistente e profissional.',
    description_markdown: null,
    icon: null,
    cardImage: strapiImage(`${S3}robust_analytics_756dc56363.svg`, 'ícone de estrela', 68, 68),
  },
  {
    id: 2506,
    title: 'Recursos avançados',
    description:
      'Crie enquetes mais inteligentes com ramificação por lógica, limites de respostas e controle total das configurações da enquete.\n',
    description_markdown:
      'Use ramificação de perguntas por lógica, limites de respostas e controle do formulário para criar enquetes mais inteligentes.\n\n',
    icon: null,
    cardImage: strapiImage(`${S3}robust_analytics_1_b405fd6170.svg`, 'ícone de fluxo de trabalho', 68, 68),
  },
  {
    id: 2509,
    title: 'Opções fáceis de compartilhamento',
    description:
      'Compartilhe sua enquete online grátis por link, redes sociais, código de incorporação ou QR code para alcançar mais participantes rapidamente.\n',
    description_markdown:
      'Compartilhe as enquetes geradas por IA por link, redes sociais, incorporações ou QR codes para receber respostas mais rápido.\n\n',
    icon: null,
    cardImage: strapiImage(`${S3}share_d2999e5244.svg`, 'ícone de compartilhamento', 68, 68),
  },
  {
    id: 2503,
    title: 'Colaboração em equipe',
    description:
      'Convide sua equipe para criar, editar e gerenciar enquetes em conjunto. Ideal para empresas, agências e equipes de marketing.\n',
    description_markdown:
      'Convide outras pessoas para criar, editar e revisar enquetes em conjunto. Perfeito para equipes e agências.\n\n',
    icon: null,
    cardImage: strapiImage(`${S3}users_5ce268193d.svg`, 'ícone de usuários', 68, 68),
  },
  {
    id: 2504,
    title: 'Análises detalhadas da enquete',
    description:
      'Acompanhe respostas, taxas de conclusão e abandonos para melhorar o desempenho e criar enquetes melhores com o tempo.\n',
    description_markdown:
      'Acompanhe taxas de resposta, abandonos e dados de conclusão para melhorar as próximas enquetes.',
    icon: null,
    cardImage: strapiImage(`${S3}robust_analytics_2_1d92a30aa9.svg`, 'ícone de análises', 68, 68),
  },
]

const c5_description =
  'Crie e publique uma enquete online profissional em minutos com o criador de enquetes com IA do Formester. Comece com a IA ou com modelos, personalize o design da enquete e comece a coletar respostas sem programar.'
const c5_title = [
  {
    id: 4950,
    text: 'Como criar uma enquete online com o Formester em quatro passos',
    highlight: false,
    color: null,
    bold: null,
  },
]
const c5_itemList = [
  {
    id: 2507,
    title: 'Digite sua pergunta ou cole o seu tema',
    description:
      'Use o criador integrado acima, escreva um prompt no gerador com IA ou comece por um modelo de enquete (CSAT, NPS, feedback de evento, clima da equipe, reconhecimento de marca). A IA preenche as opções de resposta, e você pode editá-las, reordená-las ou trocá-las.',
    description_markdown: null,
    icon: null,
    cardImage: strapiImage(`${S3}Component_925_406e118d52.svg`, 'Abrir a aba “Create with AI”', 682, 521),
  },
  {
    id: 2505,
    title: 'Defina as regras',
    description:
      'Escolha o tipo de pergunta, decida se as respostas serão anônimas, limite o número de respostas, defina uma data de encerramento e escolha se as pessoas veem os resultados ao vivo ao votar. Nada disso exige plano pago.',
    description_markdown: '',
    icon: null,
    cardImage: strapiImage(`${S3}Component_926_1_d3d6c9d4a9.svg`, 'Descrever o formulário', 682, 521),
  },
  {
    id: 2508,
    title: 'Publique ou compartilhe por link, QR code ou incorporação',
    description:
      'Copie o link público, baixe um QR code em JPEG, SVG ou PNG, ou pegue um dos seis trechos de incorporação para colocar no seu site, na sua apresentação, no artigo da central de ajuda ou no seu e-mail.',
    description_markdown: null,
    icon: null,
    cardImage: strapiImage(`${S3}Component_931_6d1d4e253f.png`, 'Personalizar o formulário', 682, 521),
  },
  {
    id: 2510,
    title: 'Analise os resultados e aja',
    description:
      'Abra o painel, veja a contagem de respostas e um gráfico por opção se atualizarem em tempo real, filtre por data ou origem de acesso, marque spam, exporte para CSV ou envie para o HubSpot, o Google Sheets, o Slack ou o seu CRM via Webhooks.',
    description_markdown: null,
    icon: null,
    cardImage: strapiImage(`${S3}Component_926_628193a9ba.png`, 'Compartilhar e coletar respostas', 1364, 1042),
  },
]

const c9_title = [{ id: 4948, text: 'Crie votações online avançadas', highlight: false, color: null, bold: null }]
const c9_itemList = [
  {
    id: 2499,
    title: 'Ramificação de perguntas',
    description:
      'Use a lógica condicional para guiar as pessoas de acordo com as respostas. Crie caminhos de enquete personalizados, mostre perguntas relevantes e colete informações mais úteis com enquetes online mais inteligentes.',
    description_markdown: `Use a **[lógica condicional](${lp('/features/conditional-logic/')})** para guiar as pessoas de acordo com as respostas. Crie caminhos de enquete personalizados, mostre perguntas relevantes e colete informações mais úteis com enquetes online mais inteligentes.`,
    icon: null,
    cardImage: strapiImage(`${S3}Component_942_1cfab7e277.png`, 'Tela de lógica condicional do Formester', 682, 521),
  },
  {
    id: 2498,
    title: 'Recuperação de envios parciais',
    description:
      'Com o envio parcial ativado, você vê as respostas das pessoas mesmo que elas não terminem a enquete. Assim, você não perde dados valiosos de quem sai antes. Você tem um retrato mais completo do que as pessoas pensam, sem perder respostas.',
    description_markdown: `Com o **[envio parcial](${lp('/features/partial-submissions/')})** ativado, você vê as respostas das pessoas mesmo que elas não terminem a enquete. Assim, você não perde dados valiosos de quem sai antes. Você tem um retrato mais completo do que as pessoas pensam, sem perder respostas.`,
    icon: null,
    cardImage: strapiImage(`${S3}Component_926_734dda95ed.svg`, 'Tela de envios parciais do Formester', 682, 522),
  },
  {
    id: 2502,
    title: 'Resposta automática por e-mail',
    description:
      'Envie e-mails automáticos depois que alguém responde a uma enquete. Agradeça pela participação ou compartilhe informações de acompanhamento. É um jeito fácil de manter contato e melhorar o engajamento do seu público.',
    description_markdown: `Envie e-mails automáticos depois que alguém responde a uma enquete com a **[resposta automática por e-mail](${lp('/features/autoresponder-email/')})**. Agradeça pela participação ou compartilhe informações de acompanhamento. É um jeito fácil de manter contato e melhorar o engajamento do seu público.`,
    icon: null,
    cardImage: strapiImage(
      `${S3}a_screenshot_of_formester_s_email_autoresponder_ui_d2039cda00.svg`,
      'Tela de resposta automática por e-mail do Formester',
      682,
      522,
    ),
  },
  {
    id: 2501,
    title: 'Limitador de formulário',
    description:
      'Limite o número de respostas, defina uma data de encerramento fixa, restrinja por IP ou e-mail para que ninguém vote duas vezes. Útil para enquetes com prazo (uma votação de marca de 24 horas), com capacidade limitada (os 200 primeiros votos ganham o sorteio) e com integridade (um voto por pessoa).',
    description_markdown: `Defina limites de tempo e de respostas com o **[limitador de formulário](${lp('/features/form-limiter/')})** nas suas enquetes online. Isso ajuda em enquetes com prazo curto ou exclusivas. Defina um limite de respostas para manter o controle e coletar só os dados de que você precisa.`,
    icon: null,
    cardImage: strapiImage(
      `${S3}Component_926_1_2340a59b8c.svg`,
      'Tela do limitador de formulário do Formester',
      682,
      521,
    ),
  },
  {
    id: 2497,
    title: 'Geração de QR code',
    description:
      'Baixe um QR code em JPEG, SVG ou PNG, mude a cor para a da sua marca e coloque em um slide, em um panfleto impresso ou em um encarte de embalagem. A mesma URL da enquete sustenta todos os QR codes, então a aba de análises sabe qual versão trouxe os votos.',
    description_markdown: null,
    icon: null,
    cardImage: strapiImage(`${S3}Component_925_3_35ae251d81.svg`, 'Tela do gerador de QR code do Formester', 682, 521),
  },
]

const c14_heading = [{ id: 4951, text: 'Depoimentos', highlight: false, color: null, bold: null }]
// Translated from the English reviews on pages/poll-maker.vue; the section says so.
// Names, companies and job titles stay as each person wrote them.
const c14_testimonials = [
  {
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    organization: 'Tedx',
    comment: 'Eu gosto muito do Formester. É limpo e direto, e faz bem aquilo que se propõe a fazer.',
    companyLogo: strapiImage(`${S3}tedx_2fce0eee2e.webp`, 'logo do Tedx', 109, 38),
  },
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'O Formester é muito fácil de usar e uma alternativa excepcional ao Typeform. Usamos para chamadas de trabalhos, cadastro de leads, feedback e pesquisas, e não poderia ser mais simples.',
    companyLogo: strapiImage(`${S3}vueconf_1bc3dc0827.webp`, 'foto da Vue Conference', 80, 80),
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'O Formester é simples o bastante para quem não programa e sofisticado o bastante para quem programa. Poder escolher entre simplicidade e complexidade é um dos pontos fortes do produto. Além disso, o fundador está disponível para responder perguntas e tirar dúvidas, o que não acontece todo dia.',
    companyLogo: strapiImage(`${S3}wato_coding_hub_e054f0ea9d.webp`, 'logo do Wato Coding Hub', 80, 81),
  },
  {
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Eu procurava havia muito tempo um produto para enviar newsletters e pesquisas para a minha base de contatos. Testei vários tipos de software e achei muitos deles difíceis de usar e lentos para aprender. Mas o Formester foi muito fácil de configurar, e a usabilidade é perfeita! Recomendo muito!',
    companyLogo: strapiImage(`${S3}suggesterfy_logo_d1d7f996b9.webp`, 'logo da Suggesterfy', 100, 50),
  },
]

const c15_ctaValue = {
  title: [{ text: 'Pronto para criar o seu formulário perfeito?' }],
  description: 'Tenha acesso a IA avançada, formulários ilimitados e mais. Veja os preços para saber mais.',
  // Only the first button renders; without a link it opens the Portuguese sign-up.
  buttons: [{ text: 'Comece grátis' }],
}

const c16_title = [{ id: 4952, text: 'Perguntas frequentes', highlight: false, color: null, bold: null }]
const c16_faqList = [
  {
    id: 2519,
    header: 'O criador de enquetes grátis é mesmo grátis?',
    body: `Sim. O plano gratuito inclui formulários ilimitados (enquetes inclusas) com respostas ilimitadas, todos os tipos de campo, o gerador de perguntas com IA e o painel de resultados ao vivo. A marca do Formester aparece nas enquetes gratuitas; a remoção da marca começa no plano Personal (${personalMonthly.price} por mês).`,
    body_markdown: null,
    list: [],
  },
  {
    id: 2518,
    header: 'Posso criar uma enquete sem me cadastrar?',
    body: 'Você pode criar e visualizar uma enquete direto nesta página, sem conta. Para publicar a enquete (para que outras pessoas possam votar), é preciso uma conta grátis, para que possamos guardar as respostas no seu painel. O cadastro leva cerca de 20 segundos e nunca pede cartão de crédito.\n',
    body_markdown: null,
    list: [],
  },
  {
    id: 2523,
    header: 'Existe limite de respostas no plano gratuito?',
    body: 'Não. O plano gratuito inclui respostas ilimitadas em todas as suas enquetes e formulários juntos, sem limite por enquete.\n',
    body_markdown: null,
    list: [],
  },
  {
    id: 2517,
    header: 'Como compartilho uma enquete depois de criada?',
    body: 'De seis formas. Um link público, um QR code para baixar (JPEG, SVG ou PNG), seis modos de incorporação (embutido, pop-up, barra lateral, aba lateral, popover, tela cheia) e compartilhamento nativo para Website, E-mail, Shopify, WordPress, Webflow, Canva e Wix.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2520,
    header: 'Que tipos de pergunta a IA gera?',
    body: 'Escolha única, múltipla escolha, lista suspensa, verdadeiro/falso (entregue como escolha única, com as opções Verdadeiro e Falso), avaliação (1-5 ou 1-10), ordenação e texto aberto. Escolha por imagem e escolha em matriz existem como campos manuais que você mesmo adiciona.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2524,
    header: 'Posso fazer uma enquete anônima?',
    body: 'Sim. O modo anônimo é uma configuração que se liga com um só toque. Nenhum IP, nenhum e-mail e nenhum identificador é salvo com a resposta. Você também pode fazer a enquete sem anonimato e exigir um campo de e-mail, se quiser entrar em contato depois.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2521,
    header: 'Posso mostrar os resultados ao vivo para quem está votando?',
    body: 'Sim. A opção de resultados ao vivo mostra o placar parcial a cada pessoa logo depois do voto. O painel se atualiza em tempo real do seu lado, sem precisar recarregar.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2522,
    header: 'A enquete funciona para votações ao vivo com a plateia em eventos?',
    body: 'Funciona para enquetes assíncronas com a plateia (publique um QR code, os participantes votam e os resultados chegam ao painel). Não é uma ferramenta de votação para apresentações ao vivo como o Slido. Se você precisa que os resultados da votação conduzam a troca de um slide durante uma palestra ao vivo, o Slido e o Mentimeter são a opção certa; se você precisa de uma enquete rápida com a plateia que quem organiza lê no celular, o Formester serve.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2526,
    header: 'Posso conectar os resultados da enquete ao HubSpot, ao Slack ou ao Google Sheets?',
    body: 'Sim. Integrações nativas com HubSpot, Salesforce, Google Sheets, Slack, Stripe, PayPal, Calendly, n8n, Pabbly, Webhooks (três eventos), GA4 e Google Tag Manager. Além disso, o Zapier conecta mais de 1.000 apps. Os Webhooks disparam a cada novo voto.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2525,
    header: 'Quais idiomas o criador de enquetes aceita?',
    body: 'A tradução por IA cobre mais de 180 idiomas. A tradução manual está disponível campo a campo, se você quiser um texto sob medida. A mesma enquete, várias versões de idioma, um só painel.',
    body_markdown: null,
    list: [],
  },
]

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-07-13T04:48:34.271Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', name: 'og:image:alt', content: 'Logo do Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo do Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    { hid: 'image', name: 'image', property: 'og:image', content: META_IMAGE },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'criar enquete, criar enquete grátis, votação online, enquete online, criador de enquetes, criar enquete com IA',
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
        sameAs: [
          'https://www.linkedin.com/company/formester-inc/',
          'https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ',
          'https://www.instagram.com/_formester_',
          'https://www.facebook.com/formester',
          'https://x.com/_Formester_',
        ],
        address: [
          {
            '@type': 'PostalAddress',
            streetAddress: '49D, Jugsalai',
            addressCountry: 'India',
            addressLocality: 'Jamshedpur',
          },
          {
            '@type': 'PostalAddress',
            addressRegion: 'Delaware',
            streetAddress: '2035 Sunset Lake',
            addressCountry: 'USA',
          },
        ],
        contactPoint: {
          url: 'https://formester.com/contact',
          '@type': 'ContactPoint',
          email: 'support@formester.com',
          contactType: 'customer support',
        },
      },
      {
        '@id': `${PAGE_URL}#software`,
        url: PAGE_URL,
        name: 'Criador de enquetes com IA do Formester',
        '@type': 'SoftwareApplication',
        inLanguage: 'pt',
        description:
          'O Formester é um criador de enquetes com IA grátis e um construtor de enquetes online que permite criar, personalizar e compartilhar enquetes sem programar. Gere perguntas com IA, colete respostas e analise os resultados em um só painel.',
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@id': `${PAGE_URL}#product`,
        name: 'Criador de enquetes do Formester',
        '@type': 'Product',
        brand: {
          name: 'Formester',
          '@type': 'Brand',
        },
        description:
          'Crie enquetes online grátis com IA usando o Formester. Faça enquetes envolventes, personalize o design, compartilhe em qualquer lugar e analise as respostas com análises avançadas de enquetes.',
        aggregateRating: {
          '@type': 'AggregateRating',
          bestRating: '5',
          ratingValue: '4.7',
          reviewCount: '33',
        },
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        inLanguage: 'pt',
        mainEntity: [
          {
            name: 'Qual é o melhor criador de enquetes grátis para enquetes online?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'O Formester é um criador de enquetes online grátis que permite criar e compartilhar enquetes sem programar. Você pode usar a IA para gerar perguntas, personalizar o design da enquete e coletar respostas em um só painel.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Como criar uma enquete com um criador de enquetes com IA?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Entre no Formester, escolha o gerador de enquetes com IA ou um modelo pronto, informe o seu tema, e a ferramenta cria as perguntas na hora. Personalize a enquete e publique para começar a coletar respostas.',
              '@type': 'Answer',
            },
          },
          {
            name: 'O Formester é um criador de enquetes online grátis?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sim. O Formester oferece um criador de enquetes grátis que permite criar, compartilhar e coletar respostas. Recursos avançados como análises, marca própria e integrações estão disponíveis nos planos premium.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Posso compartilhar minha enquete online em qualquer lugar?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sim. Depois de criar a enquete, você pode compartilhá-la por link, incorporá-la no seu site, publicá-la nas redes sociais ou gerar um QR code para coletar respostas de qualquer dispositivo.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Posso personalizar o design e a marca da minha enquete?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sim. Você pode personalizar cores, fontes, logo, layout e estilos de pergunta para combinar com a sua marca e criar enquetes online com aparência profissional.',
              '@type': 'Answer',
            },
          },
          {
            name: 'O criador de enquetes com IA oferece análises e resultados?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sim. O Formester oferece análises detalhadas de enquetes, incluindo número de respostas, taxa de conclusão e informações sobre os participantes, para você entender os resultados e melhorar as próximas enquetes.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Posso limitar as respostas da minha enquete online?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sim. Você pode definir limites de respostas, prazos e controles de acesso para gerenciar quantas pessoas podem responder à sua enquete e quando ela é encerrada.',
              '@type': 'Answer',
            },
          },
        ],
      },
      {
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: 'Melhor criador de enquetes grátis com IA para enquetes online',
        '@type': 'WebPage',
        inLanguage: 'pt',
        about: {
          '@id': `${PAGE_URL}#software`,
        },
        isPartOf: {
          '@id': 'https://formester.com/#organization',
        },
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>

<style scoped src="../assets/css/pages/poll-maker.css"></style>
