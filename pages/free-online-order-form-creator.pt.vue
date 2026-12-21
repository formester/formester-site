<template>
  <div>
    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-hero">
          <div class="fmstr-cmp-foof-hero__container">
            <div class="fmstr-cmp-foof-hero__content">
              <span class="fmstr-cmp-foof-hero__badge"
                ><span class="fmstr-cmp-foof-hero__badge-dot"></span>Grátis para sempre. Sem Shopify, sem cartão.</span
              >
              <h1 class="fmstr-cmp-foof-hero__h1">
                Crie sua <span class="fmstr-cmp-foof-hero__h1-accent">ficha de pedido online</span> grátis, com Stripe e
                PayPal integrados
              </h1>
              <p class="fmstr-cmp-foof-hero__sub">
                Comece a receber pedidos pagos hoje, sem loja na Shopify, sem programador e sem mensalidade. A ficha de
                pedido do plano gratuito já vem com Stripe, PayPal e Authorize.Net, variações de produto com estoque por
                variação, upload de arquivos e campos condicionais, e o plano gratuito aceita pedidos pagos ilimitados.
              </p>
              <div class="fmstr-cmp-foof-hero__ctas">
                <a class="fmstr-cmp-foof-hero__cta-primary" href="https://app.formester.com/users/sign_up?locale=pt"
                  >Crie uma ficha de pedido grátis</a
                >
                <a class="fmstr-cmp-foof-hero__cta-secondary" :href="lp('/templates/categories/order-forms/')"
                  >Veja modelos de ficha de pedido (em inglês)</a
                >
              </div>
              <p class="fmstr-cmp-foof-hero__tagline">
                <strong>Formulários ilimitados · pedidos ilimitados · sem cartão de crédito.</strong>
              </p>
            </div>
            <div class="fmstr-cmp-foof-hero__visual" aria-hidden="true">
              <div class="fmstr-cmp-foof-hero__card">
                <div class="fmstr-cmp-foof-hero__card-h">
                  <span class="fmstr-cmp-foof-hero__card-h-brand">pedidos.suapadaria.com.br</span>
                  <span class="fmstr-cmp-foof-hero__card-h-step">Etapa 1 de 2</span>
                </div>
                <div class="fmstr-cmp-foof-hero__product">
                  <div class="fmstr-cmp-foof-hero__product-img">🥐</div>
                  <div>
                    <p class="fmstr-cmp-foof-hero__product-name">Croissant de amêndoas</p>
                    <p class="fmstr-cmp-foof-hero__product-meta">Feito na hora, todo dia</p>
                    <p class="fmstr-cmp-foof-hero__product-price">US$ 4,50</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-hero__field">
                  <span class="fmstr-cmp-foof-hero__field-label">Tamanho</span>
                  <div class="fmstr-cmp-foof-hero__pills">
                    <span class="fmstr-cmp-foof-hero__pill">Pequeno</span>
                    <span class="fmstr-cmp-foof-hero__pill fmstr-cmp-foof-hero__pill--active">Médio</span>
                    <span class="fmstr-cmp-foof-hero__pill fmstr-cmp-foof-hero__pill--out">Grande · esgotado</span>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-hero__field">
                  <span class="fmstr-cmp-foof-hero__field-label">Quantidade</span>
                  <div class="fmstr-cmp-foof-hero__qty">
                    <span class="fmstr-cmp-foof-hero__qty-btn">−</span>
                    <span class="fmstr-cmp-foof-hero__qty-val">2</span>
                    <span class="fmstr-cmp-foof-hero__qty-btn">+</span>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-hero__total">
                  <span class="fmstr-cmp-foof-hero__total-label">Total</span>
                  <span class="fmstr-cmp-foof-hero__total-amt">US$ 9,00</span>
                </div>
                <div class="fmstr-cmp-foof-hero__pay">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                  </svg>
                  Pagar US$ 9,00 com Stripe
                </div>
              </div>
              <div class="fmstr-cmp-foof-hero__chip fmstr-cmp-foof-hero__chip--stock">
                <span class="fmstr-cmp-foof-hero__chip-icon">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M3 7l9-4 9 4M3 7v10l9 4 9-4V7M3 7l9 4 9-4M12 11v10" />
                  </svg>
                </span>
                Restam 5 no estoque
              </div>
              <div class="fmstr-cmp-foof-hero__chip fmstr-cmp-foof-hero__chip--paid">
                <span class="fmstr-cmp-foof-hero__chip-icon">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" />
                  </svg>
                </span>
                US$ 0 de taxa do Formester
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-whats">
          <div class="fmstr-cmp-foof-whats__container">
            <div class="fmstr-cmp-foof-whats__header">
              <h2 class="fmstr-cmp-foof-whats__h2">Tudo o que você precisa para começar a vender, no plano gratuito</h2>
              <p class="fmstr-cmp-foof-whats__sub">
                O plano gratuito do Formester não é uma demonstração limitada. É o mesmo criador dos planos pagos, com
                um limite de uso. Você pode vender de verdade, na sua moeda, e despachar pedidos no mesmo dia em que
                publicar o formulário.
              </p>
            </div>
            <div class="fmstr-cmp-foof-whats__grid">
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p><strong>Pedidos pagos ilimitados</strong> em formulários ativos ilimitados.</p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Stripe, PayPal e Authorize.Net</strong>, nativos e com conexão própria. Sem taxa de transação
                  do Formester.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Campo Catálogo de produtos</strong> com imagem, nome, descrição e preço unitário de cada
                  produto.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Variações de tamanho e cor</strong> dentro de um único cartão de produto, mais um segundo eixo
                  (acabamento, sabor, aroma).
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Estoque por variação</strong>, com a opção <em>desativar quando esgotar</em>, que deixa a
                  variação cinza em tempo real.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Campo de upload de arquivos</strong> com tipos permitidos definidos por você e limite de 100
                  MB por arquivo no plano gratuito.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p><strong>Lógica condicional</strong> para mostrar ou ocultar campos conforme a escolha do cliente.</p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Campos calculados</strong> para totais por item em tempo real, códigos de desconto, alíquotas
                  de imposto e frete fixo.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Análise de abandono</strong> para ver onde os clientes desistem do formulário, até no plano
                  gratuito.
                </p>
              </div>
              <div class="fmstr-cmp-foof-whats__row">
                <span class="fmstr-cmp-foof-whats__icon"
                  ><svg
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                <p>
                  <strong>Exportação em CSV e notificação por e-mail</strong> a cada pedido, com variação, quantidade e
                  status do pagamento.
                </p>
              </div>
            </div>
            <div class="fmstr-cmp-foof-whats__limits">
              <p class="fmstr-cmp-foof-whats__limits-h">
                <span class="fmstr-cmp-foof-whats__limits-h-icon"
                  ><svg
                    width="12"
                    height="12"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M8 4v5M8 12v.01" /></svg></span
                >Os limites, sem rodeios
              </p>
              <ul>
                <li>
                  <strong>A marca do Formester aparece no formulário publicado no plano gratuito.</strong> Para
                  removê-la, é preciso o plano Personal, por US$ 13 por mês.
                </li>
                <li>
                  <strong>Lógica condicional e rastreamento com GA4 / GTM</strong> são pagos nos concorrentes. No
                  Formester, estão incluídos no plano gratuito.
                </li>
                <li>
                  <strong>Acesso à API, recibos de pedido em PDF e colaboração em equipe</strong> ficam no plano
                  Business, por US$ 49 por mês.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-flow">
          <div class="fmstr-cmp-foof-flow__container">
            <div class="fmstr-cmp-foof-flow__header">
              <h2 class="fmstr-cmp-foof-flow__h2">Crie sua primeira ficha de pedido em 4 etapas</h2>
              <p class="fmstr-cmp-foof-flow__sub">
                De um formulário em branco ao primeiro pedido pago em menos de 15 minutos.
              </p>
            </div>
            <div class="fmstr-cmp-foof-flow__steps">
              <div class="fmstr-cmp-foof-flow__step">
                <div class="fmstr-cmp-foof-flow__copy">
                  <div class="fmstr-cmp-foof-flow__step-num">
                    <span class="fmstr-cmp-foof-flow__step-num-pill">1</span>Etapa 1
                  </div>
                  <h3 class="fmstr-cmp-foof-flow__step-title">Arraste o campo Catálogo de produtos</h3>
                  <p class="fmstr-cmp-foof-flow__step-body">
                    Abra o criador, encontre <strong>Catálogo de produtos</strong> na lista de campos à esquerda e
                    solte-o na tela. Esse único campo guarda todos os seus produtos, não importa quantos você venda.
                    Você não precisa de um campo para cada produto.
                  </p>
                </div>
                <div class="fmstr-cmp-foof-flow__visual" aria-hidden="true">
                  <div class="fmstr-cmp-foof-flow__panel">
                    <div class="fmstr-cmp-foof-flow__pal-h">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <rect x="2" y="2" width="12" height="12" rx="1.5" />
                        <path d="M2 6h12M6 2v12" /></svg
                      >Campos
                    </div>
                    <div class="fmstr-cmp-foof-flow__pal-list">
                      <div class="fmstr-cmp-foof-flow__pal-item">
                        <span class="fmstr-cmp-foof-flow__pal-icon"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <path d="M3 8h10" /></svg></span
                        >Texto curto
                      </div>
                      <div class="fmstr-cmp-foof-flow__pal-item">
                        <span class="fmstr-cmp-foof-flow__pal-icon"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <rect x="3" y="3" width="10" height="10" rx="1.5" /></svg></span
                        >Escolha
                      </div>
                      <div class="fmstr-cmp-foof-flow__pal-item fmstr-cmp-foof-flow__pal-item--hl">
                        <span class="fmstr-cmp-foof-flow__pal-icon" style="background: #fff; color: var(--c-violet-700)"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <rect x="2" y="3" width="12" height="10" rx="1.5" />
                            <path d="M5 6h6M5 9h4" /></svg></span
                        >Catálogo de produtos
                      </div>
                      <div class="fmstr-cmp-foof-flow__pal-item">
                        <span class="fmstr-cmp-foof-flow__pal-icon"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <rect x="2" y="5" width="12" height="6" rx="1.5" /></svg></span
                        >Pagamento
                      </div>
                      <div class="fmstr-cmp-foof-flow__pal-item">
                        <span class="fmstr-cmp-foof-flow__pal-icon"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <path d="M3 9.5L7 13.5 13 5.5" /></svg></span
                        >Caixa de seleção
                      </div>
                      <div class="fmstr-cmp-foof-flow__pal-item">
                        <span class="fmstr-cmp-foof-flow__pal-icon"
                          ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.2">
                            <path d="M11 5l-6 6M5 5v6h6" /></svg></span
                        >Upload de arquivos
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="fmstr-cmp-foof-flow__step fmstr-cmp-foof-flow__step--reverse">
                <div class="fmstr-cmp-foof-flow__copy">
                  <div class="fmstr-cmp-foof-flow__step-num">
                    <span class="fmstr-cmp-foof-flow__step-num-pill">2</span>Etapa 2
                  </div>
                  <h3 class="fmstr-cmp-foof-flow__step-title">Adicione produtos, variações e preços</h3>
                  <p class="fmstr-cmp-foof-flow__step-body">
                    Clique no campo para abrir o editor de produtos. Para cada item, adicione nome, imagem, descrição
                    curta e preço unitário. Adicione variações quando fizer sentido: tamanho, cor, sabor, acabamento.
                    <strong
                      >As variações são opções dentro de um único cartão de produto, não produtos separados.</strong
                    >
                    Uma camiseta Studio com três tamanhos e três cores é um cartão, não nove.
                  </p>
                </div>
                <div class="fmstr-cmp-foof-flow__visual" aria-hidden="true">
                  <div class="fmstr-cmp-foof-flow__panel">
                    <div class="fmstr-cmp-foof-flow__ed-h">
                      <span class="fmstr-cmp-foof-flow__ed-h-img">🥐</span>
                      <div>
                        <p class="fmstr-cmp-foof-flow__ed-h-name">Croissant de amêndoas</p>
                        <p class="fmstr-cmp-foof-flow__ed-h-price">US$ 4,50</p>
                      </div>
                    </div>
                    <div class="fmstr-cmp-foof-flow__ed-row">
                      <p class="fmstr-cmp-foof-flow__ed-label">Variação de tamanho</p>
                      <div class="fmstr-cmp-foof-flow__ed-pills">
                        <span class="fmstr-cmp-foof-flow__ed-pill">Pequeno</span>
                        <span class="fmstr-cmp-foof-flow__ed-pill fmstr-cmp-foof-flow__ed-pill--active">Médio</span>
                        <span class="fmstr-cmp-foof-flow__ed-pill">Grande</span>
                      </div>
                    </div>
                    <div class="fmstr-cmp-foof-flow__ed-row">
                      <p class="fmstr-cmp-foof-flow__ed-label">Variação de cobertura</p>
                      <div class="fmstr-cmp-foof-flow__ed-pills">
                        <span class="fmstr-cmp-foof-flow__ed-pill">Mel</span>
                        <span class="fmstr-cmp-foof-flow__ed-pill fmstr-cmp-foof-flow__ed-pill--active">Chocolate</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="fmstr-cmp-foof-flow__step">
                <div class="fmstr-cmp-foof-flow__copy">
                  <div class="fmstr-cmp-foof-flow__step-num">
                    <span class="fmstr-cmp-foof-flow__step-num-pill">3</span>Etapa 3
                  </div>
                  <h3 class="fmstr-cmp-foof-flow__step-title">
                    Defina o estoque de cada variação e ative a opção de esgotado
                  </h3>
                  <p class="fmstr-cmp-foof-flow__step-body">
                    Abra a aba Estoque de cada produto. Defina a quantidade no produto ou em uma variação específica (10
                    do Pequeno, 5 do Médio, ilimitado no Grande). Ative <strong>desativar quando esgotar</strong> e a
                    opção fica cinza assim que a última unidade é reservada. Nada de tamanho M vendido a mais, nada de
                    e-mail pedindo desculpas.
                  </p>
                </div>
                <div class="fmstr-cmp-foof-flow__visual" aria-hidden="true">
                  <div class="fmstr-cmp-foof-flow__panel">
                    <div class="fmstr-cmp-foof-flow__inv-h">
                      <p class="fmstr-cmp-foof-flow__inv-h-title">Estoque · Croissant de amêndoas</p>
                      <span class="fmstr-cmp-foof-flow__inv-h-toggle"
                        >Esgotado<span class="fmstr-cmp-foof-flow__inv-toggle-track"></span
                      ></span>
                    </div>
                    <div class="fmstr-cmp-foof-flow__inv-table">
                      <span class="fmstr-cmp-foof-flow__inv-th">Variação</span>
                      <span class="fmstr-cmp-foof-flow__inv-th">Estoque</span>
                      <span class="fmstr-cmp-foof-flow__inv-th">Status</span>
                      <span class="fmstr-cmp-foof-flow__inv-td">Pequeno</span>
                      <span class="fmstr-cmp-foof-flow__inv-td">10</span>
                      <span class="fmstr-cmp-foof-flow__inv-td"
                        ><span class="fmstr-cmp-foof-flow__inv-tag fmstr-cmp-foof-flow__inv-tag--live"
                          >ATIVO</span
                        ></span
                      >
                      <span class="fmstr-cmp-foof-flow__inv-td">Médio</span>
                      <span class="fmstr-cmp-foof-flow__inv-td">5</span>
                      <span class="fmstr-cmp-foof-flow__inv-td"
                        ><span class="fmstr-cmp-foof-flow__inv-tag fmstr-cmp-foof-flow__inv-tag--live"
                          >ATIVO</span
                        ></span
                      >
                      <span class="fmstr-cmp-foof-flow__inv-td fmstr-cmp-foof-flow__inv-td--out">Grande</span>
                      <span class="fmstr-cmp-foof-flow__inv-td fmstr-cmp-foof-flow__inv-td--out">0</span>
                      <span class="fmstr-cmp-foof-flow__inv-td"
                        ><span class="fmstr-cmp-foof-flow__inv-tag fmstr-cmp-foof-flow__inv-tag--out"
                          >ESGOTADO</span
                        ></span
                      >
                    </div>
                  </div>
                </div>
              </div>

              <div class="fmstr-cmp-foof-flow__step fmstr-cmp-foof-flow__step--reverse">
                <div class="fmstr-cmp-foof-flow__copy">
                  <div class="fmstr-cmp-foof-flow__step-num">
                    <span class="fmstr-cmp-foof-flow__step-num-pill">4</span>Etapa 4
                  </div>
                  <h3 class="fmstr-cmp-foof-flow__step-title">
                    Publique, conecte o Stripe ou o PayPal e acompanhe os pedidos chegando
                  </h3>
                  <p class="fmstr-cmp-foof-flow__step-body">
                    Conecte sua conta do Stripe ou do PayPal em Integrações (com um clique, sem colar chaves de API).
                    Publique o formulário, compartilhe o link, incorpore-o no site ou coloque um QR code em um panfleto.
                    Cada pedido aparece na aba Envios com a variação escolhida, a quantidade, os dados do cliente e o
                    status do pagamento.
                    <strong>Exporte em CSV quando precisar mandar os pedidos do dia para a cozinha.</strong>
                  </p>
                </div>
                <div class="fmstr-cmp-foof-flow__visual" aria-hidden="true">
                  <div class="fmstr-cmp-foof-flow__panel">
                    <p class="fmstr-cmp-foof-flow__sub-h">Envios · Hoje</p>
                    <div class="fmstr-cmp-foof-flow__sub-row">
                      <div>
                        <span class="fmstr-cmp-foof-flow__sub-name">Anita Sharma</span
                        ><span class="fmstr-cmp-foof-flow__sub-name-sub">2 × Croissant de amêndoas (M)</span>
                      </div>
                      <span class="fmstr-cmp-foof-flow__sub-amt">US$ 9,00</span>
                      <span class="fmstr-cmp-foof-flow__sub-tag">PAGO</span>
                    </div>
                    <div class="fmstr-cmp-foof-flow__sub-row">
                      <div>
                        <span class="fmstr-cmp-foof-flow__sub-name">Rohit Tewari</span
                        ><span class="fmstr-cmp-foof-flow__sub-name-sub">1 × Simples (P)</span>
                      </div>
                      <span class="fmstr-cmp-foof-flow__sub-amt">US$ 3,50</span>
                      <span class="fmstr-cmp-foof-flow__sub-tag">PAGO</span>
                    </div>
                    <div class="fmstr-cmp-foof-flow__sub-row">
                      <div>
                        <span class="fmstr-cmp-foof-flow__sub-name">Priya Gupta</span
                        ><span class="fmstr-cmp-foof-flow__sub-name-sub">1 × Amêndoas (P) + 1 × Simples (M)</span>
                      </div>
                      <span class="fmstr-cmp-foof-flow__sub-amt">US$ 8,00</span>
                      <span class="fmstr-cmp-foof-flow__sub-tag">PAGO</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-wnt">
          <div class="fmstr-cmp-foof-wnt__container">
            <div class="fmstr-cmp-foof-wnt__header">
              <h2 class="fmstr-cmp-foof-wnt__h2">
                Quando uma ficha de pedido grátis basta e quando você realmente precisa de uma loja
              </h2>
              <p class="fmstr-cmp-foof-wnt__sub">
                Uma ficha de pedido não é uma loja. A maioria dos vendedores não precisa de loja no primeiro dia. Sem
                rodeios:
              </p>
            </div>
            <div class="fmstr-cmp-foof-wnt__grid">
              <div class="fmstr-cmp-foof-wnt__col fmstr-cmp-foof-wnt__col--good">
                <div class="fmstr-cmp-foof-wnt__col-h">
                  <span class="fmstr-cmp-foof-wnt__col-h-pill"
                    ><svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.6"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <polyline points="3 8 6.5 11.5 13 5" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-foof-wnt__col-h-title">
                    A ficha de pedido do Formester é a ferramenta certa quando:
                  </h3>
                </div>
                <ul class="fmstr-cmp-foof-wnt__list">
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Você recebe menos de uns 200 pedidos por mês, principalmente pedidos personalizados, sob encomenda
                    ou em lotes (uma fornada de sexta, um lançamento mensal de arte, uma vaquinha da turma).
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Seu catálogo é pequeno o bastante para você saber de cabeça: menos de 30 itens, muitas vezes menos
                    de 10.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Você recebe pré-vendas, sinais ou pagamentos avulsos com mais frequência do que vendas de
                    prateleira.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Você já vende nas redes sociais ou por mensagem direta e quer um link de pagamento, não uma
                    vitrine.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Você precisa de um campo personalizado (um briefing, o upload de uma foto de referência, uma data
                    de retirada) que uma loja pronta não oferece.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Você quer os dados dos pedidos em uma planilha ou no CRM, não em um painel de e-commerce separado.
                  </li>
                </ul>
              </div>

              <div class="fmstr-cmp-foof-wnt__col fmstr-cmp-foof-wnt__col--bad">
                <div class="fmstr-cmp-foof-wnt__col-h">
                  <span class="fmstr-cmp-foof-wnt__col-h-pill"
                    ><svg
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.6"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M11 5L5 11M5 5l6 6" /></svg
                  ></span>
                  <h3 class="fmstr-cmp-foof-wnt__col-h-title">
                    Uma loja de verdade (Shopify, WooCommerce, BigCommerce) é a ferramenta certa quando:
                  </h3>
                </div>
                <ul class="fmstr-cmp-foof-wnt__list">
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Você vende todo dia, com centenas de itens de prateleira que precisam de busca e páginas de
                    categoria.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Você envia produtos físicos e precisa de frete calculado pelas APIs das transportadoras, impressão
                    de etiquetas e integrações com o armazém.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Você vende para o exterior, com várias moedas, vários idiomas e regras fiscais locais.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Você trabalha com assinaturas, cobrança recorrente ou planos de associação em grande escala.
                  </li>
                  <li class="fmstr-cmp-foof-wnt__item">
                    <span class="fmstr-cmp-foof-wnt__item-bullet"
                      ><svg viewBox="0 0 16 16" fill="currentColor"><circle cx="8" cy="8" r="3" /></svg></span
                    >Você precisa de um catálogo focado em SEO, em que cada produto tem sua própria página indexável.
                  </li>
                </ul>
              </div>
            </div>
            <p class="fmstr-cmp-foof-wnt__final">
              Se o seu negócio está na segunda lista, monte uma loja de verdade. Se está na primeira,
              <strong>uma ficha de pedido grátis faz você receber em uma tarde, não em um fim de semana</strong>, e você
              pode migrar para uma loja quando o volume justificar.
            </p>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-cmp">
          <div class="fmstr-cmp-foof-cmp__container">
            <div class="fmstr-cmp-foof-cmp__header">
              <h2 class="fmstr-cmp-foof-cmp__h2">Opções gratuitas de ficha de pedido comparadas</h2>
              <p class="fmstr-cmp-foof-cmp__sub">
                Os números são os do plano gratuito de cada fornecedor, atuais em junho de 2026.
              </p>
            </div>
            <div class="fmstr-cmp-foof-cmp__scroll">
              <table class="fmstr-cmp-foof-cmp__table">
                <thead>
                  <tr>
                    <th>Recurso</th>
                    <th class="fmstr-cmp-foof-cmp__col-us">Formester (grátis)</th>
                    <th>Google Forms</th>
                    <th>Jotform (Starter grátis)</th>
                    <th>Typeform (grátis)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Stripe / PayPal nativos</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">Stripe, PayPal, Authorize.Net</td>
                    <td>Nenhum, precisa de complemento ou link de pagamento</td>
                    <td>Stripe, PayPal, Square (Bronze ou superior)</td>
                    <td>Só Stripe, em planos pagos</td>
                  </tr>
                  <tr>
                    <td>Variações de produto (tamanho, cor)</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">Dentro de um cartão de produto, nativo</td>
                    <td>Sem campo de produto nativo</td>
                    <td>Product List com variações</td>
                    <td>Escolha por imagem, não é um campo de produto de verdade</td>
                  </tr>
                  <tr>
                    <td>Estoque por variação + opção de esgotado</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">Sim, incluído no plano gratuito</td>
                    <td>Não</td>
                    <td>Limites de estoque no Bronze ou superior</td>
                    <td>Sem controle de estoque nativo</td>
                  </tr>
                  <tr>
                    <td>Upload de arquivos pelo cliente</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">100 MB no plano gratuito</td>
                    <td>Sim, exige login no Google</td>
                    <td>100 MB no plano gratuito, 1 GB por conta</td>
                    <td>10 MB no plano gratuito</td>
                  </tr>
                  <tr>
                    <td>Limite de pedidos no plano gratuito</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">Respostas ilimitadas, formulários ilimitados</td>
                    <td>Ilimitado, sem pagamentos nativos</td>
                    <td>100 por mês, 10 envios com pagamento</td>
                    <td>10 respostas por mês</td>
                  </tr>
                  <tr>
                    <td>Marca removida no plano gratuito</td>
                    <td class="fmstr-cmp-foof-cmp__col-us">Não (Personal, US$ 13/mês)</td>
                    <td>n/d</td>
                    <td>Não (planos pagos)</td>
                    <td>Não (planos pagos)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="fmstr-cmp-foof-cmp__src">
              Fontes: páginas de preços dos fornecedores; números atuais em junho de 2026.
            </p>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-uc">
          <div class="fmstr-cmp-foof-uc__container">
            <div class="fmstr-cmp-foof-uc__header">
              <h2 class="fmstr-cmp-foof-uc__h2">
                Seis tipos de negócio que já usam uma ficha de pedido grátis do Formester
              </h2>
              <p class="fmstr-cmp-foof-uc__sub">Todos funcionam no plano gratuito, sem limite de pedidos.</p>
            </div>
            <div class="fmstr-cmp-foof-uc__grid">
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">🥐</span>
                <h3 class="fmstr-cmp-foof-uc__title">Pedidos de padaria e de bolos personalizados</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Encomendas de croissants para sexta, bolos de fim de semana com variações de tamanho e cobertura,
                  estoque por sabor para você não prometer babka que não consegue assar. O cliente paga antes de o forno
                  ser ligado.
                </p>
              </div>
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">🎨</span>
                <h3 class="fmstr-cmp-foof-uc__title">Encomendas de arte e impressões sob demanda</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Um campo para o pedido personalizado, upload de imagem de referência, uma variação de preço-base e um
                  sinal cobrado no envio. O restante vai em um segundo link, depois que você definir o escopo da peça.
                </p>
              </div>
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">📸</span>
                <h3 class="fmstr-cmp-foof-uc__title">Reservas de ensaios fotográficos</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Pacotes A / B / C como variações, um campo adicional para edições extras, um seletor de data para o
                  ensaio e um sinal de 50% pelo Stripe. A reserva e o sinal acontecem no mesmo formulário.
                </p>
              </div>
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">👕</span>
                <h3 class="fmstr-cmp-foof-uc__title">Pedidos de camisetas e brindes personalizados</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Variações de tamanho e cor em um único cartão de produto, estoque por tamanho para o M não acabar sem
                  você perceber, upload opcional de logotipo para estampas personalizadas. Uma exportação em CSV vai
                  direto para a gráfica.
                </p>
              </div>
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">🍱</span>
                <h3 class="fmstr-cmp-foof-uc__title">Pré-venda de marmitas e refeições para empresas ou escolas</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  O cardápio de terça sai no domingo à noite, pais ou colegas de trabalho escolhem pratos principais e
                  acompanhamentos com a quantidade, pagam ao enviar, e a cozinha recebe um CSV às 9h de terça.
                </p>
              </div>
              <div class="fmstr-cmp-foof-uc__card">
                <span class="fmstr-cmp-foof-uc__emoji">🎒</span>
                <h3 class="fmstr-cmp-foof-uc__title">Pedidos de arrecadação para escolas e associações de pais</h3>
                <p class="fmstr-cmp-foof-uc__copy">
                  Contribuições em faixas, com limite de estoque por faixa para as recompensas de edição limitada se
                  encerrarem sozinhas, campos de nome do responsável e da turma para a entrega, e um link para
                  compartilhar no grupo da turma.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-tpl">
          <div class="fmstr-cmp-foof-tpl__container">
            <div class="fmstr-cmp-foof-tpl__header">
              <h2 class="fmstr-cmp-foof-tpl__h2">Modelos grátis de ficha de pedido, prontos para copiar</h2>
              <p class="fmstr-cmp-foof-tpl__sub">
                Abra um modelo, clique em “Usar modelo” e o formulário vai para a sua conta com o campo de produtos, as
                variações e a lógica condicional já configurados. Troque os produtos pelos seus e publique. Os modelos
                estão em inglês.
              </p>
            </div>
            <div class="fmstr-cmp-foof-tpl__grid">
              <a :href="lp('/templates/product-order-form-33229/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--gen">
                  <span class="fmstr-cmp-foof-tpl__emoji">🛍️</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill">INICIAL</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Pedido de produto</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Ficha de pedido de produto</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">
                    O modelo inicial genérico, com Catálogo de produtos, variações, estoque e Stripe já configurados.
                  </p>
                  <span class="fmstr-cmp-foof-tpl__cta">Usar modelo →</span>
                </div></a
              >

              <a :href="lp('/templates/bakery-order-form-33214/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--bake">
                  <span class="fmstr-cmp-foof-tpl__emoji">🥐</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill" style="color: #7c2d12">COMIDA</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Padaria</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Ficha de pedido de padaria</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">
                    Janela de retirada, estoque por sabor, variações de tamanho e cobertura.
                  </p>
                  <span class="fmstr-cmp-foof-tpl__cta">Usar modelo →</span>
                </div></a
              >

              <a :href="lp('/templates/apparel-order-form-32860/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--apparel">
                  <span class="fmstr-cmp-foof-tpl__emoji">👕</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill">VESTUÁRIO</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Vestuário</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Ficha de pedido de vestuário</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">
                    Variações de tamanho e cor em um único cartão de camiseta, estoque por tamanho.
                  </p>
                  <span class="fmstr-cmp-foof-tpl__cta">Usar modelo →</span>
                </div></a
              >

              <a :href="lp('/templates/custom-sweatshirt-order-form-32862/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--sweat">
                  <span class="fmstr-cmp-foof-tpl__emoji">🎽</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill">SOB ENCOMENDA</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Moletom personalizado</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Ficha de pedido de moletom personalizado</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">
                    Upload de logotipo, cobrança de sinal, fluxo de trabalho sob encomenda.
                  </p>
                  <span class="fmstr-cmp-foof-tpl__cta">Usar modelo →</span>
                </div></a
              >

              <a :href="lp('/templates/fundraiser-order-form-32857/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--fund">
                  <span class="fmstr-cmp-foof-tpl__emoji">🎗️</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill">ARRECADAÇÃO</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Arrecadação</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Ficha de pedido de arrecadação</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">
                    Contribuições em faixas, estoque por faixa, campos de envio das recompensas.
                  </p>
                  <span class="fmstr-cmp-foof-tpl__cta">Usar modelo →</span>
                </div></a
              >

              <a :href="lp('/templates/photo-order-form-33236/')" class="fmstr-cmp-foof-tpl__card"
                ><div class="fmstr-cmp-foof-tpl__visual fmstr-cmp-foof-tpl__visual--school">
                  <span class="fmstr-cmp-foof-tpl__emoji">📸</span>
                  <div>
                    <span class="fmstr-cmp-foof-tpl__meta-pill">ESCOLA</span>
                    <p class="fmstr-cmp-foof-tpl__visual-name">Dia da foto</p>
                  </div>
                </div>
                <div class="fmstr-cmp-foof-tpl__body">
                  <h3 class="fmstr-cmp-foof-tpl__title">Ficha de pedido de fotos</h3>
                  <p class="fmstr-cmp-foof-tpl__copy">Variações de pacote, adicionais e opções de entrega.</p>
                  <span class="fmstr-cmp-foof-tpl__cta">Usar modelo →</span>
                </div></a
              >
            </div>
            <div class="fmstr-cmp-foof-tpl__more-wrap">
              <a :href="lp('/templates/categories/order-forms/')" class="fmstr-cmp-foof-tpl__more"
                >Veja todos os modelos de ficha de pedido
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
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-cta">
          <div class="fmstr-cmp-foof-cta__grid" aria-hidden="true"></div>
          <div class="fmstr-cmp-foof-cta__container">
            <span class="fmstr-cmp-foof-cta__eyebrow"
              ><span class="fmstr-cmp-foof-cta__eyebrow-dot"></span>PRIMEIRO PEDIDO EM MENOS DE UM MINUTO</span
            >
            <h2 class="fmstr-cmp-foof-cta__h2">Receba seu primeiro pedido pago hoje</h2>
            <p class="fmstr-cmp-foof-cta__sub">
              Grátis para pedidos ilimitados, sem cartão de crédito, e o Stripe e o PayPal se conectam em menos de um
              minuto.
            </p>
            <p class="fmstr-cmp-foof-cta__meta">
              Formulários ilimitados incluídos · marca removível no plano Personal, por US$ 13 por mês.
            </p>
            <div class="fmstr-cmp-foof-cta__ctas">
              <a href="https://app.formester.com/users/sign_up?locale=pt" class="fmstr-cmp-foof-cta__primary"
                >Crie uma ficha de pedido grátis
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
              <a :href="lp('/templates/categories/order-forms/')" class="fmstr-cmp-foof-cta__secondary"
                >Veja modelos de ficha de pedido (em inglês)</a
              >
            </div>
            <div class="fmstr-cmp-foof-cta__stats">
              <div class="fmstr-cmp-foof-cta__stat">
                <span class="fmstr-cmp-foof-cta__stat-num">Ilimitados</span
                ><span class="fmstr-cmp-foof-cta__stat-label">Pedidos grátis</span>
              </div>
              <div class="fmstr-cmp-foof-cta__stat">
                <span class="fmstr-cmp-foof-cta__stat-num">3</span
                ><span class="fmstr-cmp-foof-cta__stat-label">Meios de pagamento</span>
              </div>
              <div class="fmstr-cmp-foof-cta__stat">
                <span class="fmstr-cmp-foof-cta__stat-num">US$ 0</span
                ><span class="fmstr-cmp-foof-cta__stat-label">Taxa do Formester</span>
              </div>
              <div class="fmstr-cmp-foof-cta__stat">
                <span class="fmstr-cmp-foof-cta__stat-num">100MB</span
                ><span class="fmstr-cmp-foof-cta__stat-label">Upload de arquivos</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-faq">
          <div class="fmstr-cmp-foof-faq__container">
            <div class="fmstr-cmp-foof-faq__header">
              <h2 class="fmstr-cmp-foof-faq__h2">Perguntas frequentes sobre a ficha de pedido grátis</h2>
              <p class="fmstr-cmp-foof-faq__sub">
                Respostas diretas sobre taxas, processadores de pagamento, estoque e o que o plano gratuito inclui.
              </p>
            </div>
            <div class="fmstr-cmp-foof-faq__list">
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Receber pagamentos por este formulário é mesmo grátis?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Sim, do lado do criador de formulários. O Formester não cobra taxa de transação nem porcentagem sobre
                  os pedidos. Você paga a taxa padrão do Stripe ou do PayPal em cada cobrança (essas taxas são definidas
                  pelo Stripe e pelo PayPal, não pelo Formester), e o Formester continua grátis, não importa quantos
                  pedidos pagos você receba.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Preciso ter uma conta no Stripe ou no PayPal?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Sim. O Formester não processa o dinheiro, quem processa é o processador de pagamentos. Você conecta
                  uma conta existente do Stripe, do PayPal ou da Authorize.Net na aba Integrações. Se não tiver uma, no
                  Stripe e no PayPal dá para abrir uma conta em cerca de 10 minutos; basta ter uma conta bancária e um
                  documento de identificação pessoal ou da empresa.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Quais são as taxas dos processadores de pagamento?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  O Stripe e o PayPal divulgam uma taxa padrão (em geral cerca de 2,9% mais 30 centavos de dólar por
                  cobrança aprovada no cartão, nos EUA, com taxas diferentes em outros países e para certos tipos de
                  conta). O valor exato depende do seu país, do tipo de cartão e da sua conta. O Formester não cobra
                  nada por cima, então você paga a taxa divulgada pelo processador.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Posso vender produtos digitais?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Sim, com uma solução alternativa. O Formester não hospeda downloads digitais. Use a ficha de pedido
                  para receber o pagamento e depois envie o arquivo digital como anexo na resposta automática, ou cole
                  um link do Google Drive / Dropbox / S3 na página de agradecimento ou no e-mail de confirmação. Para
                  vendas digitais em grande volume, com chaves de licença ou DRM, uma ferramenta feita para isso é mais
                  indicada.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Como controlo o estoque?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Abra a aba Estoque de qualquer produto no campo Catálogo de produtos. Defina a quantidade em estoque
                  no produto ou em uma variação específica. Ative <em>desativar quando esgotar</em> e a opção fica cinza
                  assim que a última unidade é reservada. O estoque é atualizado em tempo real, então dois clientes no
                  mesmo formulário não conseguem reservar a última unidade ao mesmo tempo.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  O formulário calcula impostos e frete?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Sim, pelo bloco Campos calculados. Adicione uma alíquota de imposto em porcentagem, um frete fixo ou
                  um frete em faixas, com base no valor total do pedido. Você também pode criar códigos de desconto (em
                  porcentagem ou em valor fixo). O total geral é atualizado em tempo real enquanto o cliente preenche o
                  formulário, então o valor no botão de pagar é o mesmo que será cobrado.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  Existe um limite de pedidos que posso receber?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Não. O plano gratuito inclui envios ilimitados, então todos os pedidos chegam ao seu painel. Os planos
                  pagos acrescentam recursos como remoção da marca, lógica condicional e acesso à API.
                </div>
              </details>
              <details class="fmstr-cmp-foof-faq__item">
                <summary class="fmstr-cmp-foof-faq__summary">
                  O cliente pode pedir vários itens em um único envio?<span class="fmstr-cmp-foof-faq__chev"
                    ><svg
                      width="14"
                      height="14"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M4 6l4 4 4-4" /></svg
                  ></span>
                </summary>
                <div class="fmstr-cmp-foof-faq__answer">
                  Sim. O campo Catálogo de produtos foi feito para pedidos com vários itens. O cliente escolhe um
                  produto, escolhe as variações, define a quantidade, adiciona ao pedido e continua comprando. O resumo
                  do pedido mostra cada item, o subtotal, os descontos e impostos e o total geral. Um único pagamento
                  cobra o pedido inteiro.
                </div>
              </details>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-foof-rel">
          <div class="fmstr-cmp-foof-rel__container">
            <div class="fmstr-cmp-foof-rel__header">
              <h2 class="fmstr-cmp-foof-rel__h2">Recursos e guias relacionados</h2>
              <p class="fmstr-cmp-foof-rel__sub">
                Páginas detalhadas sobre tudo o que a ficha de pedido envolve. Estas páginas estão em inglês.
              </p>
            </div>
            <div class="fmstr-cmp-foof-rel__grid">
              <a :href="lp('/features/product-order-form/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <path d="M3 9h18M7 14h4" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Recurso de ficha de pedido de produto (em inglês)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">A página completa sobre a ficha de pedido de produto.</p>
                </div></a
              >
              <a :href="lp('/features/online-payments/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Recurso de pagamentos online (em inglês)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">
                    Todas as integrações com processadores de pagamento e como se conectam.
                  </p>
                </div></a
              >
              <a :href="lp('/integrations/stripe/')" class="fmstr-cmp-foof-rel__card"
                ><span
                  class="fmstr-cmp-foof-rel__icon"
                  style="
                    background: #635bff;
                    font-family:
                      ui-sans-serif,
                      -apple-system,
                      system-ui;
                    font-weight: 700;
                    font-size: 11.5px;
                    letter-spacing: -0.04em;
                    color: #fff;
                  "
                  >stripe</span
                >
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Integração com o Stripe (em inglês)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">Como é o fluxo de conexão com o Stripe.</p>
                </div></a
              >
              <a :href="lp('/integrations/paypal/')" class="fmstr-cmp-foof-rel__card"
                ><span
                  class="fmstr-cmp-foof-rel__icon"
                  style="
                    background: #003087;
                    color: #fff;
                    font-style: italic;
                    font-weight: 900;
                    font-size: 17px;
                    letter-spacing: -0.04em;
                    font-family:
                      ui-sans-serif,
                      -apple-system,
                      system-ui;
                  "
                  ><span style="color: #fff">P</span><span style="color: #009cde">P</span></span
                >
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Integração com o PayPal (em inglês)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">Como é o fluxo de conexão com o PayPal.</p>
                </div></a
              >
              <a :href="lp('/features/calculating-fields/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="4" y="3" width="16" height="18" rx="2" />
                    <path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M16 15h0M8 19h2M12 19h2M16 19h0" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Campos calculados (em inglês)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">Totais por item em tempo real, descontos, impostos, frete.</p>
                </div></a
              >
              <a :href="lp('/features/conditional-logic/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M4 7h6l4 5-4 5H4M14 12h6" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Lógica condicional (em inglês)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">Mostre e oculte campos conforme as escolhas do cliente.</p>
                </div></a
              >
              <a :href="lp('/features/file-upload-forms/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Formulários com upload de arquivos (em inglês)</h3>
                  <p class="fmstr-cmp-foof-rel__copy">Imagens de referência, briefings, arquivos de design.</p>
                </div></a
              >
              <a :href="lp('/pricing/')" class="fmstr-cmp-foof-rel__card"
                ><span class="fmstr-cmp-foof-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7H14a3.5 3.5 0 0 1 0 7H6" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-foof-rel__title">Preços</h3>
                  <p class="fmstr-cmp-foof-rel__copy">Limites de respostas e o que cada plano pago acrescenta.</p>
                </div></a
              >
            </div>
          </div>
        </section>
      </div>
    </section>
  </div>
</template>
<script setup>
const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/pt/ficha-de-pedido/'
const TITLE = 'Ficha de pedido online grátis com Stripe e PayPal'
const DESCRIPTION =
  'Crie uma ficha de pedido online grátis com Stripe e PayPal. Variações de produto, estoque por variação, upload de arquivos e 100 pedidos grátis por mês.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'
const PRICING_URL = 'https://formester.com/pt/precos/'

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-07-13T04:48:48.837Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: TITLE },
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
        'ficha de pedido, ficha de pedido online, ficha de pedido grátis, formulário de pedido, formulário de pedido online, pedido online',
    },
  ],
})

const faqList = [
  {
    name: 'Receber pagamentos por este formulário é mesmo grátis?',
    text: 'Sim, do lado do criador de formulários. O Formester não cobra taxa de transação nem porcentagem sobre os pedidos. Você paga a taxa padrão do Stripe ou do PayPal em cada cobrança (essas taxas são definidas pelo Stripe e pelo PayPal, não pelo Formester), e o Formester continua grátis, não importa quantos pedidos pagos você receba.',
  },
  {
    name: 'Preciso ter uma conta no Stripe ou no PayPal?',
    text: 'Sim. O Formester não processa o dinheiro, quem processa é o processador de pagamentos. Você conecta uma conta existente do Stripe, do PayPal ou da Authorize.Net na aba Integrações. Se não tiver uma, no Stripe e no PayPal dá para abrir uma conta em cerca de 10 minutos; basta ter uma conta bancária e um documento de identificação pessoal ou da empresa.',
  },
  {
    name: 'Quais são as taxas dos processadores de pagamento?',
    text: 'O Stripe e o PayPal divulgam uma taxa padrão (em geral cerca de 2,9% mais 30 centavos de dólar por cobrança aprovada no cartão, nos EUA, com taxas diferentes em outros países e para certos tipos de conta). O valor exato depende do seu país, do tipo de cartão e da sua conta. O Formester não cobra nada por cima, então você paga a taxa divulgada pelo processador.',
  },
  {
    name: 'Posso vender produtos digitais?',
    text: 'Sim, com uma solução alternativa. O Formester não hospeda downloads digitais. Use a ficha de pedido para receber o pagamento e depois envie o arquivo digital como anexo na resposta automática, ou cole um link do Google Drive / Dropbox / S3 na página de agradecimento ou no e-mail de confirmação. Para vendas digitais em grande volume, com chaves de licença ou DRM, uma ferramenta feita para isso é mais indicada.',
  },
  {
    name: 'Como controlo o estoque?',
    text: 'Abra a aba Estoque de qualquer produto no campo Catálogo de produtos. Defina a quantidade em estoque no produto ou em uma variação específica. Ative desativar quando esgotar e a opção fica cinza assim que a última unidade é reservada. O estoque é atualizado em tempo real, então dois clientes no mesmo formulário não conseguem reservar a última unidade ao mesmo tempo.',
  },
  {
    name: 'O formulário calcula impostos e frete?',
    text: 'Sim, pelo bloco Campos calculados. Adicione uma alíquota de imposto em porcentagem, um frete fixo ou um frete em faixas, com base no valor total do pedido. Você também pode criar códigos de desconto (em porcentagem ou em valor fixo). O total geral é atualizado em tempo real enquanto o cliente preenche o formulário, então o valor no botão de pagar é o mesmo que será cobrado.',
  },
  {
    name: 'Existe um limite de pedidos que posso receber?',
    text: 'Não. O plano gratuito inclui envios ilimitados, então todos os pedidos chegam ao seu painel. Os planos pagos acrescentam recursos como remoção da marca, lógica condicional e acesso à API.',
  },
  {
    name: 'O cliente pode pedir vários itens em um único envio?',
    text: 'Sim. O campo Catálogo de produtos foi feito para pedidos com vários itens. O cliente escolhe um produto, escolhe as variações, define a quantidade, adiciona ao pedido e continua comprando. O resumo do pedido mostra cada item, o subtotal, os descontos e impostos e o total geral. Um único pagamento cobra o pedido inteiro.',
  },
]

useJsonld([
  {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        headline: TITLE,
        isPartOf: { '@id': 'https://formester.com/#website' },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        inLanguage: 'pt',
        description: DESCRIPTION,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: 'https://formester.com/pt/' },
          { '@type': 'ListItem', position: 2, name: TITLE, item: PAGE_URL },
        ],
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${PAGE_URL}#software`,
        url: PAGE_URL,
        name: 'Ficha de pedido online grátis do Formester',
        offers: [
          {
            '@type': 'Offer',
            name: 'Free',
            url: PRICING_URL,
            price: '0',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
          },
          {
            '@type': 'Offer',
            name: 'Personal',
            url: PRICING_URL,
            price: '12',
            priceCurrency: 'USD',
            availability: 'https://schema.org/InStock',
          },
        ],
        publisher: {
          '@type': 'Organization',
          name: 'Formester',
          url: 'https://formester.com/',
          logo: { '@type': 'ImageObject', url: 'https://formester.com/logo.png' },
        },
        description:
          'Ficha de pedido online grátis com Stripe, PayPal e Authorize.Net nativos. Variações de produto com estoque por variação, upload de arquivos, campos condicionais e pedidos pagos ilimitados.',
        aggregateRating: {
          '@type': 'AggregateRating',
          bestRating: '5',
          ratingCount: '11',
          ratingValue: '4.7',
        },
        operatingSystem: 'Web, iOS, Android',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@type': 'FAQPage',
        '@id': `${PAGE_URL}#faq`,
        mainEntity: faqList.map(({ name, text }) => ({
          '@type': 'Question',
          name,
          acceptedAnswer: { '@type': 'Answer', text },
        })),
      },
      {
        '@type': 'HowTo',
        '@id': `${PAGE_URL}#howto`,
        name: 'Como criar uma ficha de pedido online com pagamentos e estoque',
        totalTime: 'PT15M',
        step: [
          {
            '@type': 'HowToStep',
            position: 1,
            name: 'Arraste o campo Catálogo de produtos',
            text: 'Abra o criador, encontre Catálogo de produtos na lista de campos à esquerda e solte-o na tela. Esse único campo guarda todos os seus produtos.',
          },
          {
            '@type': 'HowToStep',
            position: 2,
            name: 'Adicione produtos, variações e preços',
            text: 'Clique no campo para abrir o editor de produtos. Para cada item, adicione nome, imagem, descrição e preço unitário. Adicione variações de tamanho, cor, sabor ou acabamento.',
          },
          {
            '@type': 'HowToStep',
            position: 3,
            name: 'Defina o estoque de cada variação e ative a opção de esgotado',
            text: 'Abra a aba Estoque. Defina a quantidade em estoque no produto ou em uma variação específica. Ative desativar quando esgotar para a opção ficar cinza assim que a última unidade for reservada.',
          },
          {
            '@type': 'HowToStep',
            position: 4,
            name: 'Publique e conecte o Stripe ou o PayPal',
            text: 'Conecte sua conta do Stripe ou do PayPal em Integrações (com um clique, sem chaves de API). Publique o formulário, compartilhe o link, incorpore-o ou use um QR code. Cada pedido aparece na aba Envios.',
          },
        ],
      },
    ],
  },
])
</script>

<style scoped src="../assets/css/pages/free-online-order-form-creator.css"></style>
