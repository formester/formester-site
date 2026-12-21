<template>
  <div>
    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-hero">
          <div class="fmstr-cmp-cfg-hero__container">
            <span class="fmstr-cmp-cfg-hero__badge">Grátis para sempre. Sem cartão de crédito</span>
            <h1 class="fmstr-cmp-cfg-hero__h1">
              <span class="fmstr-cmp-cfg-hero__h1-accent">Formulário de contato para site</span> grátis, pronto em dois
              minutos
            </h1>
            <p class="fmstr-cmp-cfg-hero__sub">
              Crie um formulário de contato para o seu site, copie uma linha de código de incorporação e cole onde
              quiser. Respostas ilimitadas no plano gratuito. Proteção contra spam, resposta automática e roteamento de
              e-mails incluídos.
            </p>
            <div class="fmstr-cmp-cfg-hero__ctas">
              <a class="fmstr-cmp-cfg-hero__cta-primary" href="https://app.formester.com/users/sign_up?locale=pt"
                >Comece grátis
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
              <a class="fmstr-cmp-cfg-hero__cta-secondary" href="#3-ways">Veja como funciona</a>
            </div>
            <div class="fmstr-cmp-cfg-hero__footer">
              <span class="fmstr-cmp-cfg-hero__footer-item"
                ><svg
                  class="fmstr-cmp-cfg-hero__check"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" /></svg
                >Mais de {{ TEAM_COUNT }} equipes confiam no Formester</span
              >
              <span class="fmstr-cmp-cfg-hero__footer-item"
                ><svg
                  class="fmstr-cmp-cfg-hero__check"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" /></svg
                >Respostas ilimitadas no plano gratuito</span
              >
              <span class="fmstr-cmp-cfg-hero__footer-item"
                ><svg
                  class="fmstr-cmp-cfg-hero__check"
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" /></svg
                >Pronto em 2 minutos</span
              >
            </div>
          </div>
        </section>
      </div>
    </section>

    <TrustSeals
      label="Organizações líderes confiam no Formester"
      :showTrustBadges="false"
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-cfg-3ways" aria-labelledby="fmstr-cmp-cfg-3ways-h2">
            <div class="fmstr-cmp-cfg-3ways__container">
              <div class="fmstr-cmp-cfg-3ways__header">
                <div class="fmstr-cmp-cfg-3ways__eyebrow">Como funciona</div>
                <h2 class="fmstr-cmp-cfg-3ways__h2" id="fmstr-cmp-cfg-3ways-h2">
                  Três jeitos de criar seu formulário de contato
                </h2>
                <p class="fmstr-cmp-cfg-3ways__sub">
                  Escolha o ponto de partida que combina com o seu jeito de trabalhar. Todos os caminhos terminam em um
                  formulário que você pode incorporar em qualquer site.
                </p>
              </div>

              <div class="fmstr-cmp-cfg-3ways__grid">
                <div class="fmstr-cmp-cfg-3ways__card">
                  <div class="fmstr-cmp-cfg-3ways__icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M3 7h18M3 12h18M3 17h12" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-cfg-3ways__title">Comece com um modelo</h3>
                  <p class="fmstr-cmp-cfg-3ways__body">
                    Coloque um modelo de formulário de contato pronto no editor. Troque os campos, conecte seu e-mail e
                    publique. No ar em dois minutos.
                  </p>
                  <p class="fmstr-cmp-cfg-3ways__example">
                    Ideal quando o site entra no ar nesta semana e você quer pular as decisões de design.
                  </p>
                </div>

                <div class="fmstr-cmp-cfg-3ways__card">
                  <div class="fmstr-cmp-cfg-3ways__icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <polyline points="14 2 14 8 20 8" />
                      <line x1="9" y1="13" x2="15" y2="13" />
                      <line x1="9" y1="17" x2="15" y2="17" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-cfg-3ways__title">Gere com IA</h3>
                  <p class="fmstr-cmp-cfg-3ways__body">
                    Escreva o que o seu formulário de contato precisa coletar. Nossa IA escolhe os tipos de campo
                    certos, configura a validação e adiciona a lógica de roteamento. Fica pronto em 30 segundos.
                  </p>
                </div>

                <div class="fmstr-cmp-cfg-3ways__card">
                  <div class="fmstr-cmp-cfg-3ways__icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                    </svg>
                  </div>
                  <h3 class="fmstr-cmp-cfg-3ways__title">Crie do zero</h3>
                  <p class="fmstr-cmp-cfg-3ways__body">
                    Arraste os campos para uma tela em branco. Controle total sobre cada tipo de campo, a ordem, as
                    regras de validação e o layout. Para quando o design precisa ser exato.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-inputs" aria-labelledby="fmstr-cmp-cfg-inputs-heading">
          <div class="fmstr-cmp-cfg-inputs__container">
            <header class="fmstr-cmp-cfg-inputs__header">
              <h2 id="fmstr-cmp-cfg-inputs-heading" class="fmstr-cmp-cfg-inputs__heading">
                Todos os tipos de campo que o seu formulário de contato precisa
              </h2>
              <p class="fmstr-cmp-cfg-inputs__sub">
                De texto curto a upload de arquivos e assinatura, todos os campos estão no plano gratuito. Arraste e
                solte para reordenar ou adicione lógica condicional para mostrar campos conforme as respostas
                anteriores.
              </p>
            </header>

            <div class="fmstr-cmp-cfg-inputs__grid">
              <article class="fmstr-cmp-cfg-inputs__card">
                <span class="fmstr-cmp-cfg-inputs__icon" aria-hidden="true">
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
                    <path
                      d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8z"
                    />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-inputs__title">Campos de texto</h3>
                <p class="fmstr-cmp-cfg-inputs__body">
                  Nome, e-mail, telefone, mensagem, URL, endereço. Todos validados na hora e todos responsivos. O e-mail
                  tem verificação de domínio e o telefone tem formatação com código do país.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-inputs__card">
                <span class="fmstr-cmp-cfg-inputs__icon" aria-hidden="true">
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
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6" />
                    <path d="M9 13h6M9 17h4" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-inputs__title">Campos de escolha</h3>
                <p class="fmstr-cmp-cfg-inputs__body">
                  Lista suspensa, botão de opção, caixa de seleção, escala de avaliação, matriz. Roteie os envios com
                  base em qualquer escolha: suporte para o Slack, vendas para o CRM,
                  <a :href="lp('/integrations/asana/') + '#capabilities'">pedidos de projeto para o Asana (em inglês)</a
                  >, feedback para o Notion.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-inputs__card">
                <span class="fmstr-cmp-cfg-inputs__icon" aria-hidden="true">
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
                    <line x1="8" y1="6" x2="21" y2="6" />
                    <line x1="8" y1="12" x2="21" y2="12" />
                    <line x1="8" y1="18" x2="21" y2="18" />
                    <line x1="3" y1="6" x2="3.01" y2="6" />
                    <line x1="3" y1="12" x2="3.01" y2="12" />
                    <line x1="3" y1="18" x2="3.01" y2="18" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-inputs__title">Campos avançados</h3>
                <p class="fmstr-cmp-cfg-inputs__body">
                  Upload de arquivos com limites de tamanho e tipo, seletor de data e hora, assinatura eletrônica para
                  consentimento junto com o contato, upload de imagem com pré-visualização.
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-quality-control" aria-labelledby="fmstr-cmp-cfg-quality-control-heading">
          <div class="fmstr-cmp-cfg-quality-control__container">
            <div class="fmstr-cmp-cfg-quality-control__inner">
              <div class="fmstr-cmp-cfg-quality-control__text">
                <span class="fmstr-cmp-cfg-quality-control__eyebrow">Controle de qualidade</span>
                <h2 id="fmstr-cmp-cfg-quality-control-heading" class="fmstr-cmp-cfg-quality-control__heading">
                  Proteção contra spam e validação nativas, não improvisadas
                </h2>
                <div class="fmstr-cmp-cfg-quality-control__body">
                  <p>
                    Quando a IA cria um rascunho de formulário, ela escolhe o tipo de campo certo para cada pergunta.
                    “Qual é o seu e-mail?” recebe validação de e-mail. “Como você nos avalia?” recebe uma escala de
                    avaliação de 1 a 5. “Escolha a opção mais parecida” recebe múltipla escolha. “Quando podemos entrar
                    em contato?” recebe um seletor de data. São as pequenas decisões que quem cria formulários
                    normalmente toma na mão, campo por campo.
                  </p>
                  <p>
                    Todo rascunho cai no editor do Formester, nunca como um resultado travado. Mude um tipo de campo,
                    adicione validação, torne uma pergunta condicional, agrupe campos relacionados ou reescreva os
                    rótulos. A IA resolve os 80% óbvios; o editor é onde os 20% finais recebem o julgamento humano.
                  </p>
                </div>
              </div>

              <aside class="fmstr-cmp-cfg-quality-control__card">
                <span class="fmstr-cmp-cfg-quality-control__pill">O que a IA faz automaticamente</span>
                <h3 class="fmstr-cmp-cfg-quality-control__card-title">
                  Cinco camadas de proteção, ativadas por padrão
                </h3>
                <ul class="fmstr-cmp-cfg-quality-control__list">
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Validação de e-mail</strong> em todo campo de e-mail, antes de a resposta chegar à sua
                      caixa de entrada.</span
                    >
                  </li>
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Formatação de telefone</strong> com código do país, sem ninguém precisar adivinhar o
                      formato certo.</span
                    >
                  </li>
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Seletores de data</strong> para perguntas de data, em vez de um campo de texto livre que
                      devolve “terça que vem”.</span
                    >
                  </li>
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Campos obrigatórios</strong> nas perguntas que o formulário realmente precisa ver
                      respondidas, e opcionais nas demais.</span
                    >
                  </li>
                  <li class="fmstr-cmp-cfg-quality-control__item">
                    <svg
                      class="fmstr-cmp-cfg-quality-control__check"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span class="fmstr-cmp-cfg-quality-control__item-text"
                      ><strong>Agrupamento de campos</strong>: os dados de contato ficam juntos, as perguntas de
                      pontuação ficam juntas e as abertas ficam no fim.</span
                    >
                  </li>
                </ul>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-who-uses" aria-labelledby="fmstr-cmp-cfg-who-uses-heading">
          <div class="fmstr-cmp-cfg-who-uses__container">
            <header class="fmstr-cmp-cfg-who-uses__header">
              <h2 id="fmstr-cmp-cfg-who-uses-heading" class="fmstr-cmp-cfg-who-uses__heading">
                Quem usa nosso gerador de formulário de contato
              </h2>
              <p class="fmstr-cmp-cfg-who-uses__sub">
                Equipes que transformam prompts em formulários no ar toda semana
              </p>
            </header>

            <div class="fmstr-cmp-cfg-who-uses__grid">
              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                    <path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1z" />
                    <path d="M16 8a4 4 0 0 1 0 8" />
                    <path d="M19 5a8 8 0 0 1 0 14" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Pequenos empresários</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Coloque um formulário de contato no seu site em dois minutos. Receba as mensagens por e-mail, envie
                  uma confirmação automática e mantenha o spam fora sem configuração extra.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                    <path d="M16 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2" />
                    <circle cx="9.5" cy="7" r="3.5" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Agências</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Crie um formulário de contato para o site de cada cliente e incorpore em WordPress, Webflow ou Framer.
                  Encaminhe as mensagens de cada cliente para a própria caixa de entrada, o Google Sheets ou o CRM.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                    <path d="M22 10 12 5 2 10l10 5 10-5z" />
                    <path d="M6 12v5c3 2 9 2 12 0v-5" />
                    <path d="M22 10v6" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Freelancers</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Adicione um formulário de contato ao seu portfólio de graça, com formulários e respostas ilimitados.
                  Receba um sinal pelo mesmo formulário com um campo do Stripe, PayPal ou Razorpay.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                    <circle cx="6" cy="6" r="3" />
                    <circle cx="18" cy="6" r="3" />
                    <circle cx="12" cy="18" r="3" />
                    <path d="M8.5 8 11 16M15.5 8 13 16" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Equipes de suporte</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Dê aos clientes um único lugar para falar com você. Envie cada mensagem para o Slack ou o seu CRM, e a
                  resposta automática confirma o recebimento na hora do envio.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                    <path d="M9 11a4 4 0 1 0-3-7" />
                    <path d="M5 21v-4a4 4 0 0 1 4-4h2" />
                    <path d="M16 11a4 4 0 1 1 3-7" />
                    <path d="M19 21v-4a4 4 0 0 0-4-4h-2" />
                    <circle cx="12" cy="14" r="1" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Equipes de marketing</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Capture leads de páginas de destino e envie para o seu CRM ou o Google Sheets. Exporte as respostas em
                  CSV, XLSX ou PDF para relatórios.
                </p>
                <hr class="fmstr-cmp-cfg-who-uses__divider" />
                <a class="fmstr-cmp-cfg-who-uses__cta" :href="lp('/features/workflows/')"
                  >Automatize o acompanhamento de leads (em inglês) &rarr;</a
                >
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                    <circle cx="11" cy="11" r="7" />
                    <path d="M21 21l-4.3-4.3" />
                    <path d="M11 8v6M8 11h6" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Pesquisadores</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Deixe participantes e colaboradores falarem com o seu laboratório ou equipe de estudo em um só
                  formulário. Exporte cada mensagem em CSV ou XLSX, ou sincronize com o Google Sheets em tempo real.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M3 9h18" />
                    <path d="M8 3v4M16 3v4" />
                    <path d="M8 14h2M8 17h6" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Organizadores de eventos</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Reúna perguntas de participantes, propostas de palestrantes e pedidos de patrocinadores em um só
                  formulário. A resposta automática confirma cada mensagem e você encaminha para a pessoa certa.
                </p>
              </article>

              <article class="fmstr-cmp-cfg-who-uses__card">
                <span class="fmstr-cmp-cfg-who-uses__icon" aria-hidden="true">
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
                    <path
                      d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
                    />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-who-uses__title">Organizações sem fins lucrativos</h3>
                <p class="fmstr-cmp-cfg-who-uses__body">
                  Permita que voluntários, doadores e parceiros entrem em contato sem custo. O plano gratuito tem
                  formulários e respostas ilimitados, então um orçamento pequeno nunca limita o seu alcance.
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-api-mcp" aria-labelledby="fmstr-cmp-cfg-api-mcp-title">
          <div class="fmstr-cmp-cfg-api-mcp__container">
            <header class="fmstr-cmp-cfg-api-mcp__header">
              <span class="fmstr-cmp-cfg-api-mcp__eyebrow">Para desenvolvedores</span>
              <h2 id="fmstr-cmp-cfg-api-mcp-title" class="fmstr-cmp-cfg-api-mcp__title">
                Seus envios, prontos para o CRM que você já usa
              </h2>
              <p class="fmstr-cmp-cfg-api-mcp__intro">
                Todo formulário do Formester vem com uma API REST e um servidor MCP, então os envios não ficam parados
                em um CSV. Leve os leads para o seu agente. Envie candidaturas para o seu copiloto de recrutamento. O
                servidor MCP permite que qualquer modelo de IA compatível com MCP trabalhe com os dados do seu
                formulário.
              </p>
            </header>

            <div class="fmstr-cmp-cfg-api-mcp__grid">
              <article class="fmstr-cmp-cfg-api-mcp__card">
                <span class="fmstr-cmp-cfg-api-mcp__icon" aria-hidden="true">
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
                    <circle cx="6" cy="6" r="2.5" />
                    <circle cx="18" cy="6" r="2.5" />
                    <circle cx="12" cy="18" r="2.5" />
                    <path d="M8 7l3 9M16 7l-3 9" />
                  </svg>
                </span>
                <span class="fmstr-cmp-cfg-api-mcp__badge">Servidor MCP</span>
                <h3 class="fmstr-cmp-cfg-api-mcp__card-title">
                  Conecte o Formester ao Claude, ao ChatGPT ou a qualquer modelo compatível com MCP
                </h3>
                <div class="fmstr-cmp-cfg-api-mcp__chips">
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Claude</span>
                  <span class="fmstr-cmp-cfg-api-mcp__chip">ChatGPT</span>
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Agentes personalizados</span>
                </div>
                <p class="fmstr-cmp-cfg-api-mcp__body">
                  Conecte o Formester a qualquer modelo compatível com MCP e deixe que ele leia os envios dos seus
                  formulários diretamente. Pergunte ao Claude “quais leads do formulário do webinar desta semana parecem
                  ser os mais adequados?”, ou peça a um agente personalizado que pontue as candidaturas de acordo com a
                  descrição da vaga e indique os melhores candidatos ao recrutador.
                </p>
                <a class="fmstr-cmp-cfg-api-mcp__cta" href="https://docs.formester.com/formester-mcp-server.html"
                  >Ler a documentação do MCP (em inglês) &rarr;</a
                >
              </article>

              <article class="fmstr-cmp-cfg-api-mcp__card">
                <span class="fmstr-cmp-cfg-api-mcp__icon" aria-hidden="true">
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
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                    <line x1="13" y1="4" x2="11" y2="20" />
                  </svg>
                </span>
                <span class="fmstr-cmp-cfg-api-mcp__badge fmstr-cmp-cfg-api-mcp__badge--alt">REST API v2</span>
                <h3 class="fmstr-cmp-cfg-api-mcp__card-title">Ou crie direto na API REST</h3>
                <div class="fmstr-cmp-cfg-api-mcp__chips">
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Token de autoatendimento</span>
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Webhooks</span>
                  <span class="fmstr-cmp-cfg-api-mcp__chip">Plano Business ou superior</span>
                </div>
                <p class="fmstr-cmp-cfg-api-mcp__body">
                  Leve os envios para o seu data warehouse, devolva URLs de formulário pré-preenchidas a partir do CRM
                  ou monte um pipeline de enriquecimento personalizado. Token de autoatendimento em
                  app.formester.com/api com dois cliques. Sem chamado de suporte, sem espera.
                </p>
                <a class="fmstr-cmp-cfg-api-mcp__cta" href="https://docs.formester.com/formester-api.html"
                  >Ler a documentação da API (em inglês) &rarr;</a
                >
              </article>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section
          class="fmstr-cmp-cfg-privacy-data-ownership"
          aria-labelledby="fmstr-cmp-cfg-privacy-data-ownership-heading"
        >
          <div class="fmstr-cmp-cfg-privacy-data-ownership__container">
            <div class="fmstr-cmp-cfg-privacy-data-ownership__inner">
              <div class="fmstr-cmp-cfg-privacy-data-ownership__text">
                <span class="fmstr-cmp-cfg-privacy-data-ownership__eyebrow">Privacidade e propriedade dos dados</span>
                <h2
                  id="fmstr-cmp-cfg-privacy-data-ownership-heading"
                  class="fmstr-cmp-cfg-privacy-data-ownership__heading"
                >
                  Os envios são seus dados. Não são nossos, nem dos nossos fornecedores
                </h2>
                <div class="fmstr-cmp-cfg-privacy-data-ownership__body">
                  <p>
                    Quando você envia um PDF, cola um prompt ou gera um formulário, esse conteúdo é usado para gerar o
                    seu formulário e para mais nada. Conforme a seção 4.4 do nosso DPA, o Formester não usa Dados do
                    Cliente para análises, publicidade, marketing nem treinamento de produto. A integração com o Google
                    Gemini que usamos para os recursos de IA segue o mesmo limite.
                  </p>
                  <p>
                    Criptografia em trânsito e em repouso, hospedagem na Heroku e na AWS, backups automáticos
                    criptografados com retenção de 90 dias e exclusão total dos dados mediante solicitação. Estamos em
                    conformidade com o GDPR, o UK GDPR e a CCPA. Ainda não temos certificação SOC 2 nem ISO 27001, e
                    dizemos isso de forma direta, sem rodeios.
                  </p>
                </div>
              </div>

              <aside class="fmstr-cmp-cfg-privacy-data-ownership__card">
                <span class="fmstr-cmp-cfg-privacy-data-ownership__pill">O que diz o DPA</span>
                <blockquote class="fmstr-cmp-cfg-privacy-data-ownership__quote">
                  “O Formester não usa Dados do Cliente para análises, publicidade, marketing nem treinamento de
                  produto.”
                </blockquote>
                <hr class="fmstr-cmp-cfg-privacy-data-ownership__divider" />
                <p class="fmstr-cmp-cfg-privacy-data-ownership__cite">
                  Seção 4.4, Formester Data Processing Agreement. Traduzido do inglês.
                </p>
                <div class="fmstr-cmp-cfg-privacy-data-ownership__links">
                  <a :href="lp('/dpa/')">Ler o DPA (em inglês) →</a>
                  <a :href="lp('/security/')">Visão geral de segurança (em inglês) →</a>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </section>

    <Trustbadges :title="c8_title" :badges="c8_badges" class="page-component-item" />

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-more-tools" aria-labelledby="fmstr-cmp-cfg-more-tools-heading">
          <div class="fmstr-cmp-cfg-more-tools__inner">
            <h2 id="fmstr-cmp-cfg-more-tools-heading" class="fmstr-cmp-cfg-more-tools__heading">
              Mais geradores do Formester
            </h2>

            <div class="fmstr-cmp-cfg-more-tools__grid">
              <a class="fmstr-cmp-cfg-more-tools__card" :href="lp('/ai-form-generator/')">
                <span class="fmstr-cmp-cfg-more-tools__icon" aria-hidden="true">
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
                      d="M9.5 2A2.5 2.5 0 0 0 7 4.5v.5a2.5 2.5 0 0 0-2 4 2.5 2.5 0 0 0 0 4 2.5 2.5 0 0 0 2 4v.5A2.5 2.5 0 0 0 9.5 20a2.5 2.5 0 0 0 2.5-2.5V4.5A2.5 2.5 0 0 0 9.5 2Z"
                    />
                    <path
                      d="M14.5 2A2.5 2.5 0 0 1 17 4.5v.5a2.5 2.5 0 0 1 2 4 2.5 2.5 0 0 1 0 4 2.5 2.5 0 0 1-2 4v.5a2.5 2.5 0 0 1-2.5 2.5 2.5 2.5 0 0 1-2.5-2.5V4.5A2.5 2.5 0 0 1 14.5 2Z"
                    />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-more-tools__title">Gerador de formulários com IA</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">
                  Descreva um formulário, cole uma URL ou envie um PDF e receba um formulário editável.
                </p>
              </a>

              <a class="fmstr-cmp-cfg-more-tools__card" :href="lp('/ai-survey-generator/')">
                <span class="fmstr-cmp-cfg-more-tools__icon" aria-hidden="true">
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
                    <line x1="3" y1="20" x2="21" y2="20" />
                    <rect x="5" y="11" width="3.5" height="9" rx="0.5" />
                    <rect x="10.25" y="6" width="3.5" height="14" rx="0.5" />
                    <rect x="15.5" y="13" width="3.5" height="7" rx="0.5" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-more-tools__title">Gerador de pesquisas com IA</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">
                  Redija perguntas, escalas e ramificações de pesquisa a partir de um prompt.
                </p>
              </a>

              <a class="fmstr-cmp-cfg-more-tools__card" :href="lp('/ai-powered-multilingual-forms/')">
                <span class="fmstr-cmp-cfg-more-tools__icon" aria-hidden="true">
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
                    <circle cx="12" cy="12" r="9" />
                    <path d="M3 12h18" />
                    <path d="M12 3a13.5 13.5 0 0 1 0 18" />
                    <path d="M12 3a13.5 13.5 0 0 0 0 18" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-more-tools__title">Formulários multilíngues (em inglês)</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">
                  Traduza um formulário com IA e deixe quem responde escolher o idioma (em inglês).
                </p>
              </a>

              <a class="fmstr-cmp-cfg-more-tools__card" :href="lp('/features/workflows/')">
                <span class="fmstr-cmp-cfg-more-tools__icon" aria-hidden="true">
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
                    <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z" />
                  </svg>
                </span>
                <h3 class="fmstr-cmp-cfg-more-tools__title">Automação de fluxo de trabalho (em inglês)</h3>
                <p class="fmstr-cmp-cfg-more-tools__desc">Dispare automações a cada envio de formulário (em inglês).</p>
              </a>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-faq">
          <div class="fmstr-cmp-cfg-faq__container">
            <div class="fmstr-cmp-cfg-faq__header">
              <h2 class="fmstr-cmp-cfg-faq__h2">Perguntas frequentes</h2>
            </div>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">O gerador de formulário de contato é mesmo grátis?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Sim. Formulários e respostas ilimitados no plano gratuito. Sem período de teste que expira, sem cartão
                de crédito no cadastro e sem limite de quantos formulários você cria.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">
                Posso incorporar o formulário no WordPress, no Webflow ou no Framer?
              </summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Sim, nos três. Copie o código de incorporação no menu de publicação e cole em um bloco de HTML
                personalizado (WordPress), em um elemento Embed (Webflow) ou em um elemento Embed (Framer). O formulário
                carrega na própria página e continua responsivo.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Para onde vão os envios por padrão?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Para o e-mail associado à sua conta do Formester, a menos que você os roteie para outro lugar. Você pode
                adicionar Google Sheets, Slack ou qualquer integração de CRM com um clique. Se você usa o Pipedrive, a
                <a :href="lp('/integrations/pipedrive/') + '#capabilities'"
                  >integração nativa pode criar uma pessoa e um negócio vinculado (em inglês)</a
                >
                a partir de envios elegíveis.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Dá para barrar spam sem usar reCAPTCHA?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Sim. Campo honeypot, limite de taxa, lista de bloqueio de palavras-chave e bloqueio por país vêm
                ativados por padrão e não exigem configuração. O reCAPTCHA v3 é um complemento opcional para formulários
                com volume muito alto.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">O formulário pode responder automaticamente a quem enviou?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Sim. Ative o e-mail de resposta automática na aba de notificações. Quem enviou recebe na hora um e-mail
                de confirmação personalizável, e você pode anexar um PDF com as respostas.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">O formulário funciona no celular?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Sim. Todo formulário é responsivo por padrão. Os campos se empilham, os botões se ajustam e o layout
                continua legível a partir de 360 px.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Posso receber pagamentos pelo mesmo formulário?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Sim. Adicione um campo do Stripe, do PayPal ou do Razorpay para pagamentos únicos ou recorrentes. A
                cobrança de pagamentos está disponível no plano gratuito.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Posso exportar as respostas para CSV?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Sim. Exporte as respostas de qualquer formulário para CSV, XLSX ou PDF pelo painel, ou conecte o Google
                Sheets para sincronizar em tempo real.
              </div>
            </details>
            <details class="fmstr-cmp-cfg-faq__item">
              <summary class="fmstr-cmp-cfg-faq__q">Meus dados estão seguros?</summary>
              <div class="fmstr-cmp-cfg-faq__a">
                Todo envio é criptografado em trânsito (TLS 1.3) e em repouso (AES-256). O Formester está em
                conformidade com o GDPR, o UK GDPR e a CCPA. Para cargas de trabalho sujeitas à HIPAA, assinamos um BAA
                no <a :href="lp('/enterprise/')">plano Enterprise (em inglês)</a>.
              </div>
            </details>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-cfg-final-cta">
          <div class="fmstr-cmp-cfg-final-cta__container">
            <span class="fmstr-cmp-cfg-final-cta__eyebrow">Grátis para sempre</span>
            <h2 class="fmstr-cmp-cfg-final-cta__h2">Publique seu formulário de contato em dois minutos</h2>
            <p class="fmstr-cmp-cfg-final-cta__sub">
              Respostas ilimitadas, proteção contra spam e roteamento de e-mails no plano gratuito. Sem cartão de
              crédito. No ar no seu site antes de acabar o café.
            </p>
            <div class="fmstr-cmp-cfg-final-cta__ctas">
              <a class="fmstr-cmp-cfg-final-cta__cta-primary" href="https://app.formester.com/users/sign_up?locale=pt"
                >Comece grátis
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M3 8h10M9 4l4 4-4 4" />
                </svg>
              </a>
              <a class="fmstr-cmp-cfg-final-cta__cta-secondary" :href="lp('/pricing/')">Ver preços</a>
            </div>
            <p class="fmstr-cmp-cfg-final-cta__meta">
              Plano gratuito para sempre &bull; Sem cartão de crédito &bull; Pronto em 2 minutos
            </p>
          </div>
        </section>
      </div>
    </section>
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.pt'
import { personalMonthly } from '@/constants/plan'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c1_title = []
const c1_logos = []
const c8_title = []
const c8_badges = []

useLocalizedHead()

const PAGE_URL = 'https://formester.com/pt/formulario-de-contato-para-site/'
const TITLE = 'Formulário de contato para site grátis | Formester'
const SHORT_TITLE = 'Formulário de contato para site grátis em 2 minutos'
const DESCRIPTION =
  'Crie um formulário de contato para site grátis, com formulários e respostas ilimitados, proteção contra spam e envio por e-mail. Sem cartão.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-07-15T09:47:57.031Z' },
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
        'formulário de contato, criar formulário de contato, formulário de contato grátis, formulário de contato para site, gerador de formulário de contato, formulário de contato online',
    },
  ],
})

useJsonld([
  {
    '@graph': [
      {
        '@id': 'https://formester.com/#organization',
        url: 'https://formester.com/',
        logo: { url: 'https://formester.com/logo.png', '@type': 'ImageObject' },
        name: 'Formester',
        '@type': 'Organization',
      },
      {
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: SHORT_TITLE,
        '@type': 'WebPage',
        headline: SHORT_TITLE,
        isPartOf: { '@id': 'https://formester.com/#organization' },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        inLanguage: 'pt',
        description: DESCRIPTION,
        dateModified: '2026-07-13',
        datePublished: '2026-07-13',
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          { item: 'https://formester.com/pt/', name: 'Início', '@type': 'ListItem', position: 1 },
          { item: PAGE_URL, name: 'Formulário de contato', '@type': 'ListItem', position: 2 },
        ],
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        mainEntity: [
          {
            name: 'O gerador de formulário de contato é mesmo grátis?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sim. Formulários e respostas ilimitados no plano gratuito. Sem período de teste que expira, sem cartão de crédito no cadastro e sem limite de quantos formulários você cria.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Posso incorporar o formulário no WordPress, no Webflow ou no Framer?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sim, nos três. Copie o código de incorporação no menu de publicação e cole em um bloco de HTML personalizado (WordPress), em um elemento Embed (Webflow) ou em um elemento Embed (Framer). O formulário carrega na própria página e continua responsivo.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Para onde vão os envios por padrão?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Para o e-mail associado à sua conta do Formester, a menos que você os roteie para outro lugar. Você pode adicionar Google Sheets, Slack ou qualquer integração de CRM com um clique. Se você usa o Pipedrive, a integração nativa pode criar uma pessoa e um negócio vinculado a partir de envios elegíveis.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Dá para barrar spam sem usar reCAPTCHA?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sim. Campo honeypot, limite de taxa, lista de bloqueio de palavras-chave e bloqueio por país vêm ativados por padrão e não exigem configuração. O reCAPTCHA v3 é um complemento opcional para formulários com volume muito alto.',
              '@type': 'Answer',
            },
          },
          {
            name: 'O formulário pode responder automaticamente a quem enviou?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sim. Ative o e-mail de resposta automática na aba de notificações. Quem enviou recebe na hora um e-mail de confirmação personalizável, e você pode anexar um PDF com as respostas.',
              '@type': 'Answer',
            },
          },
          {
            name: 'O formulário funciona no celular?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sim. Todo formulário é responsivo por padrão. Os campos se empilham, os botões se ajustam e o layout continua legível a partir de 360 px.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Posso receber pagamentos pelo mesmo formulário?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sim. Adicione um campo do Stripe, do PayPal ou do Razorpay para pagamentos únicos ou recorrentes. A cobrança de pagamentos está disponível no plano gratuito.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Posso exportar as respostas para CSV?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Sim. Exporte as respostas de qualquer formulário para CSV, XLSX ou PDF pelo painel, ou conecte o Google Sheets para sincronizar em tempo real.',
              '@type': 'Answer',
            },
          },
          {
            name: 'Meus dados estão seguros?',
            '@type': 'Question',
            acceptedAnswer: {
              text: 'Todo envio é criptografado em trânsito (TLS 1.3) e em repouso (AES-256). O Formester está em conformidade com o GDPR, o UK GDPR e a CCPA. Para cargas de trabalho sujeitas à HIPAA, assinamos um BAA no plano Enterprise.',
              '@type': 'Answer',
            },
          },
        ],
      },
      {
        '@id': 'https://formester.com/#software',
        url: 'https://formester.com/',
        name: 'Formester',
        '@type': 'SoftwareApplication',
        offers: [
          {
            url: lp('/pricing/'),
            name: 'Free',
            '@type': 'Offer',
            price: '0',
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
          {
            url: lp('/pricing/'),
            name: 'Personal',
            '@type': 'Offer',
            price: personalMonthly.price.replace('$', ''),
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
        ],
        publisher: { '@id': 'https://formester.com/#organization' },
        description:
          'Criador de formulários online confiável, com formulários e respostas ilimitados no plano gratuito.',
        aggregateRating: {
          '@type': 'AggregateRating',
          bestRating: '5',
          ratingCount: '11',
          ratingValue: '4.7',
          worstRating: '1',
        },
        operatingSystem: 'Web',
        applicationCategory: 'BusinessApplication',
      },
    ],
    '@context': 'https://schema.org',
  },
])
</script>

<style scoped src="../assets/css/pages/contact-form-generator.css"></style>
