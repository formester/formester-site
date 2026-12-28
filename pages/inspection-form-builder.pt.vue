<template>
  <div>
    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-hero">
          <div class="fmstr-cmp-ifb-hero__container">
            <div class="fmstr-cmp-ifb-hero__content">
              <span class="fmstr-cmp-ifb-hero__badge"
                ><span class="fmstr-cmp-ifb-hero__badge-dot"></span>Grátis para sempre. Funciona offline.</span
              >
              <h1 class="fmstr-cmp-ifb-hero__h1">
                Aplicativo de inspeção que funciona em porões, em telhados e a três andares
                <span class="fmstr-cmp-ifb-hero__h1-accent">abaixo do solo</span>
              </h1>
              <p class="fmstr-cmp-ifb-hero__sub">
                Inspetores não preenchem formulários em uma mesa. O Formester é um aplicativo de inspeção que carrega
                uma vez, funciona totalmente offline em Android, iOS, tablets e notebooks e sincroniza assim que a
                conexão volta. Nenhum dado se perde quando o sinal cai.
              </p>
              <div class="fmstr-cmp-ifb-hero__ctas">
                <a class="fmstr-cmp-ifb-hero__cta-primary" href="https://app.formester.com/users/sign_up?locale=pt"
                  >Crie um formulário de inspeção grátis</a
                >
                <a class="fmstr-cmp-ifb-hero__cta-secondary" :href="lp('/templates/categories/inspection-forms/')"
                  >Veja mais de 40 modelos de inspeção (em inglês)</a
                >
              </div>
              <div class="fmstr-cmp-ifb-hero__trust">
                <span class="fmstr-cmp-ifb-hero__trust-item"
                  ><svg
                    class="fmstr-cmp-ifb-hero__trust-check"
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
                  >Offline em qualquer dispositivo</span
                >
                <span class="fmstr-cmp-ifb-hero__trust-item"
                  ><svg
                    class="fmstr-cmp-ifb-hero__trust-check"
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
                  >Fotos direto do campo</span
                >
                <span class="fmstr-cmp-ifb-hero__trust-item"
                  ><svg
                    class="fmstr-cmp-ifb-hero__trust-check"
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
                  >Sincronização automática ao reconectar</span
                >
              </div>
            </div>

            <div class="fmstr-cmp-ifb-hero__visual" aria-hidden="true">
              <div class="fmstr-cmp-ifb-hero__device">
                <div class="fmstr-cmp-ifb-hero__screen">
                  <div class="fmstr-cmp-ifb-hero__status">
                    <span>9h47 · Obra B-12</span>
                    <span class="fmstr-cmp-ifb-hero__status-meta fmstr-cmp-ifb-hero__status-meta--offline"
                      ><svg
                        width="11"
                        height="11"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="M1 1l14 14M5 11.5a4 4 0 0 1 4-1.3M2.5 8a8 8 0 0 1 6.3-2.5" /></svg
                      >OFFLINE</span
                    >
                  </div>
                  <h3 class="fmstr-cmp-ifb-hero__form-h">Ronda diária de segurança</h3>
                  <p class="fmstr-cmp-ifb-hero__form-sub">12 de 15 concluídos · Sincroniza ao reconectar</p>
                  <div class="fmstr-cmp-ifb-hero__check">
                    <span class="fmstr-cmp-ifb-hero__check-box fmstr-cmp-ifb-hero__check-box--pass"
                      ><svg
                        width="12"
                        height="12"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.6"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="3 8 6.5 11.5 13 5" /></svg></span
                    ><span class="fmstr-cmp-ifb-hero__check-text">Andaime etiquetado e inspecionado</span
                    ><span class="fmstr-cmp-ifb-hero__check-meta">9:31</span>
                  </div>
                  <div class="fmstr-cmp-ifb-hero__check">
                    <span class="fmstr-cmp-ifb-hero__check-box fmstr-cmp-ifb-hero__check-box--pass"
                      ><svg
                        width="12"
                        height="12"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.6"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="3 8 6.5 11.5 13 5" /></svg></span
                    ><span class="fmstr-cmp-ifb-hero__check-text">Verificação do uso de EPI</span
                    ><span class="fmstr-cmp-ifb-hero__check-meta">9:34</span>
                  </div>
                  <div class="fmstr-cmp-ifb-hero__check fmstr-cmp-ifb-hero__check--fail">
                    <span class="fmstr-cmp-ifb-hero__check-box fmstr-cmp-ifb-hero__check-box--fail"
                      ><svg
                        width="12"
                        height="12"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.6"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <path d="M11 5L5 11M5 5l6 6" /></svg></span
                    ><span class="fmstr-cmp-ifb-hero__check-text">Etiqueta do extintor vencida</span
                    ><span class="fmstr-cmp-ifb-hero__check-meta">9:41</span>
                  </div>
                  <div class="fmstr-cmp-ifb-hero__photo">
                    <span class="fmstr-cmp-ifb-hero__photo-icon"
                      ><svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <rect x="2" y="6" width="20" height="14" rx="2" />
                        <circle cx="12" cy="13" r="3.5" />
                        <path d="M9 6l1.5-2.5h3L15 6" /></svg></span
                    >2 fotos capturadas · 4,1 MB na fila
                  </div>
                  <div class="fmstr-cmp-ifb-hero__sign">
                    <span class="fmstr-cmp-ifb-hero__sign-label">ASSINATURA DO ENCARREGADO</span>
                    <span class="fmstr-cmp-ifb-hero__sign-name">J. Patel</span>
                  </div>
                  <div class="fmstr-cmp-ifb-hero__queue">
                    <span class="fmstr-cmp-ifb-hero__queue-num">3</span>envios na fila para sincronizar
                  </div>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-hero__chip fmstr-cmp-ifb-hero__chip--sync">
                <span class="fmstr-cmp-ifb-hero__chip-icon"
                  ><svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.6"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <polyline points="3 8 6.5 11.5 13 5" /></svg
                ></span>
                Sincroniza no wifi
              </div>
              <div class="fmstr-cmp-ifb-hero__chip fmstr-cmp-ifb-hero__chip--offline">
                <span class="fmstr-cmp-ifb-hero__chip-icon"
                  ><svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="6" y="3" width="12" height="18" rx="2" /></svg
                ></span>
                Instalável como app
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <TrustSeals
      label="Confiado por grandes organizações"
      :showTrustBadges="false"
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-mh">
          <div class="fmstr-cmp-ifb-mh__container">
            <div class="fmstr-cmp-ifb-mh__header">
              <h2 class="fmstr-cmp-ifb-mh__h2">As 4 coisas que um formulário de inspeção precisa fazer</h2>
              <p class="fmstr-cmp-ifb-mh__sub">
                A maioria dos criadores de formulários falha em pelo menos uma. Confira antes de escolher.
              </p>
            </div>
            <div class="fmstr-cmp-ifb-mh__grid">
              <div class="fmstr-cmp-ifb-mh__card">
                <span class="fmstr-cmp-ifb-mh__num">1</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-mh__title">Funciona totalmente offline e sincroniza sozinho</h3>
                  <p class="fmstr-cmp-ifb-mh__body">
                    O formulário carrega uma vez e depois funciona sem internet. O inspetor não precisa parar. Os envios
                    ficam na fila do dispositivo e sincronizam assim que a conexão volta. Os formulários offline do
                    Formester funcionam em Android, iOS, tablets e notebooks e podem ser instalados como app a partir do
                    link de compartilhamento.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-mh__card">
                <span class="fmstr-cmp-ifb-mh__num">2</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-mh__title">Foto tirada na hora com a câmera, não só upload</h3>
                  <p class="fmstr-cmp-ifb-mh__body">
                    Toque no campo, a câmera abre, tire a foto e anexe. O campo de upload de arquivos do Formester
                    inclui captura direta pela câmera, com tipos de arquivo e limites de tamanho definidos pelo
                    administrador (até 100 MB no Free, 1 GB no Personal e 50 GB no Business).
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-mh__card">
                <span class="fmstr-cmp-ifb-mh__num">3</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-mh__title">Lógica condicional que esconde o que não é relevante</h3>
                  <p class="fmstr-cmp-ifb-mh__body">
                    Um item reprovado deve abrir uma pergunta de acompanhamento. Um item aprovado deve pular os próximos
                    dez campos. O Formester inclui lógica condicional em todos os planos, até no Free, então uma
                    inspeção completa de 60 campos parece uma ronda de 12 campos.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-mh__card">
                <span class="fmstr-cmp-ifb-mh__num">4</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-mh__title">
                    Data e hora, contexto de GPS e um histórico de auditoria limpo
                  </h3>
                  <p class="fmstr-cmp-ifb-mh__body">
                    Todo envio traz data e hora. Adicione campos de localização para coordenadas de GPS. Adicione uma
                    assinatura eletrônica para o inspetor e para o cliente. Exporte tudo em PDF para a pasta de
                    auditoria.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-bs">
          <div class="fmstr-cmp-ifb-bs__container">
            <div class="fmstr-cmp-ifb-bs__header">
              <h2 class="fmstr-cmp-ifb-bs__h2">Crie seu primeiro formulário de inspeção em 5 minutos</h2>
              <p class="fmstr-cmp-ifb-bs__sub">
                Do prompt de IA a um formulário no ar, instalável e pronto para offline no tempo de servir um café.
              </p>
            </div>
            <div class="fmstr-cmp-ifb-bs__steps">
              <div class="fmstr-cmp-ifb-bs__row">
                <span class="fmstr-cmp-ifb-bs__num">1</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-bs__title">Comece por um prompt, texto colado ou PDF</h3>
                  <p class="fmstr-cmp-ifb-bs__body">
                    Digite <em>inspeção diária de segurança em obra, 15 verificações, foto a cada reprovação</em> no
                    criador de formulários com IA. Ou cole seu checklist em papel. Ou envie um PDF da ficha de inspeção
                    do ano passado. O Formester gera a estrutura em menos de um minuto.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-bs__row">
                <span class="fmstr-cmp-ifb-bs__num">2</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-bs__title">Adicione campos de foto e assinatura</h3>
                  <p class="fmstr-cmp-ifb-bs__body">
                    Coloque um campo de upload de arquivos com captura pela câmera em cada verificação que precisa de
                    prova visual. Adicione um campo de assinatura para a aprovação no final. Defina os tipos de arquivo
                    e os limites de tamanho de cada campo como administrador.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-bs__row">
                <span class="fmstr-cmp-ifb-bs__num">3</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-bs__title">Configure a lógica condicional</h3>
                  <p class="fmstr-cmp-ifb-bs__body">
                    Abra Lógica. Escolha uma pergunta. Mostre ou esconda a próxima seção conforme a resposta.
                    <em>Se o status da válvula = reprovada, mostrar: foto, gravidade, ação tomada, prazo.</em> Pronto.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-bs__row">
                <span class="fmstr-cmp-ifb-bs__num">4</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-bs__title">Adicione o histórico de auditoria</h3>
                  <p class="fmstr-cmp-ifb-bs__body">
                    Coloque um campo de data e hora com preenchimento automático. Adicione um campo com o nome do
                    inspetor. Adicione um campo de localização se precisar de coordenadas de GPS. Fixe uma página de
                    boas-vindas com o escopo da inspeção e uma página de agradecimento com a opção de enviar o PDF
                    automaticamente de volta.
                  </p>
                </div>
              </div>
              <div class="fmstr-cmp-ifb-bs__row">
                <span class="fmstr-cmp-ifb-bs__num">5</span>
                <div>
                  <h3 class="fmstr-cmp-ifb-bs__title">Publique e compartilhe</h3>
                  <p class="fmstr-cmp-ifb-bs__body">
                    Clique em Publicar. Pegue o QR code (disponível para baixar em JPEG, SVG ou PNG). Cole no painel do
                    caminhão, na prancheta ou no quadro de avisos da obra. Os inspetores escaneiam, instalam como app e
                    trabalham offline o dia todo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-ind">
          <div class="fmstr-cmp-ifb-ind__container">
            <div class="fmstr-cmp-ifb-ind__header">
              <h2 class="fmstr-cmp-ifb-ind__h2">Setores em que funciona</h2>
              <p class="fmstr-cmp-ifb-ind__sub">Onde a prancheta encontra o tempo.</p>
            </div>
            <div class="fmstr-cmp-ifb-ind__grid">
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--construct"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M4 21h16M6 21V9l6-4 6 4v12M10 21v-6h4v6" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Segurança em obras</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Diálogos diários de segurança, rondas semanais na obra, relatos de quase acidentes, fichas de análise
                  de segurança do trabalho. Foto de cada risco, pino de GPS no local, assinatura do encarregado.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--property"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M3 12l9-9 9 9M5 10v10h14V10" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Gestão de imóveis</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Vistorias de entrada e de saída, verificações periódicas das unidades, manutenção das áreas comuns.
                  Cômodo por cômodo, com fotos dos danos e assinatura do inquilino na saída.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--food"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M18 8a6 6 0 0 1-12 0M6 8h12v12H6z" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Segurança alimentar e operação de restaurantes</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Registros diários de temperatura, auditorias semanais de segurança alimentar, checklists de limpeza.
                  Modelos por estação, com fotos obrigatórias da leitura das geladeiras, guardados na pasta de
                  auditoria.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--vehicle"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="2" y="10" width="20" height="8" rx="2" />
                    <circle cx="7" cy="20" r="2" />
                    <circle cx="17" cy="20" r="2" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Inspeção de veículos e frotas</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Verificações antes da viagem, registros de danos depois dela, auditorias periódicas de manutenção. O
                  motorista preenche no celular, com fotos dos pneus e do hodômetro e assinatura, e a logística vê tudo
                  antes de o caminhão sair.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--mfg"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M3 19h18l-2-14-5 6-4-4-3 4-4 2z" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Qualidade na indústria</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Verificações de qualidade na linha, auditorias de equipamentos, rondas de 5S, inspeções de lotes.
                  Seções condicionais para cada estação e prova em foto de qualquer não conformidade.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-ind__card">
                <span class="fmstr-cmp-ifb-ind__icon fmstr-cmp-ifb-ind__icon--health"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M12 4v16M4 12h16" /></svg
                ></span>
                <h3 class="fmstr-cmp-ifb-ind__title">Verificações em unidades de saúde</h3>
                <p class="fmstr-cmp-ifb-ind__body">
                  Limpeza sala por sala, segurança dos equipamentos, rondas de controle de infecção. Envios com data e
                  hora, assinatura eletrônica do auditor e exportação em PDF para a pasta de conformidade.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-tpl">
          <div class="fmstr-cmp-ifb-tpl__container">
            <div class="fmstr-cmp-ifb-tpl__header">
              <h2 class="fmstr-cmp-ifb-tpl__h2">8 modelos de inspeção prontos para usar</h2>
              <p class="fmstr-cmp-ifb-tpl__sub">
                Cada um abre, personaliza e vai ao ar em menos de cinco minutos. Todos funcionam offline no app no
                celular. Os modelos estão em inglês.
              </p>
            </div>
            <div class="fmstr-cmp-ifb-tpl__grid">
              <a :href="lp('/templates/job-site-inspection-form-25351/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🏗️</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Job Site Inspection</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Ronda diária em obra.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Usar modelo →</span></a
              >
              <a :href="lp('/templates/construction-safety-violation-form/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">⚠️</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Safety Violation</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Registro de quase acidentes e riscos.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Usar modelo →</span></a
              >
              <a :href="lp('/templates/vehicle-inspection-checklist/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🚚</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Vehicle Inspection Checklist</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Verificação do veículo pelo motorista antes da viagem.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Usar modelo →</span></a
              >
              <a :href="lp('/templates/car-inspection-form-25343/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🚗</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Car Inspection</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Laudo de condição de frota e de veículos usados.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Usar modelo →</span></a
              >
              <a :href="lp('/templates/fire-inspection-form-2567/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🧯</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Fire Inspection</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Verificação de extintores, alarmes e saídas.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Usar modelo →</span></a
              >
              <a :href="lp('/templates/forklift-inspection-form-25347/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🚜</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Forklift Inspection</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Segurança do equipamento antes do turno.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Usar modelo →</span></a
              >
              <a :href="lp('/templates/retail-store-audit-checklist-template/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🏪</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Retail Store Audit</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Merchandising visual e operação.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Usar modelo →</span></a
              >
              <a :href="lp('/templates/maintenance-audit-form-23729/')" class="fmstr-cmp-ifb-tpl__card"
                ><span class="fmstr-cmp-ifb-tpl__emoji">🔧</span>
                <h3 class="fmstr-cmp-ifb-tpl__title">Maintenance Audit</h3>
                <p class="fmstr-cmp-ifb-tpl__copy">Revisão da manutenção de instalações e equipamentos.</p>
                <span class="fmstr-cmp-ifb-tpl__cta">Usar modelo →</span></a
              >
            </div>
            <div class="fmstr-cmp-ifb-tpl__more-wrap">
              <a :href="lp('/templates/categories/inspection-forms/')" class="fmstr-cmp-ifb-tpl__more"
                >Veja todos os modelos de formulário de inspeção (em inglês)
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
        <section class="fmstr-cmp-ifb-cmp">
          <div class="fmstr-cmp-ifb-cmp__container">
            <div class="fmstr-cmp-ifb-cmp__header">
              <h2 class="fmstr-cmp-ifb-cmp__h2">Compare pelos recursos que realmente importam no campo</h2>
              <p class="fmstr-cmp-ifb-cmp__sub">
                Funcionamento offline, fotos, lógica condicional e o que o plano gratuito realmente oferece. Todos os
                preços estão em dólares americanos (USD).
              </p>
            </div>
            <div class="fmstr-cmp-ifb-cmp__scroll">
              <table class="fmstr-cmp-ifb-cmp__table">
                <thead>
                  <tr>
                    <th>Recurso</th>
                    <th class="fmstr-cmp-ifb-cmp__col-us">Formester</th>
                    <th>Jotform</th>
                    <th>SafetyCulture (iAuditor)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Totalmente offline no celular, tablet e notebook</td>
                    <td class="fmstr-cmp-ifb-cmp__col-us">
                      Sim, instalável como app em Android, iOS, tablets e notebooks
                    </td>
                    <td>Offline só pelo app Jotform Mobile Forms</td>
                    <td>Sim, app nativo para celular</td>
                  </tr>
                  <tr>
                    <td>Foto nos campos do formulário</td>
                    <td class="fmstr-cmp-ifb-cmp__col-us">Sim, captura pela câmera dentro do upload de arquivos</td>
                    <td>Sim, pelo app para celular</td>
                    <td>Sim</td>
                  </tr>
                  <tr>
                    <td>Lógica condicional</td>
                    <td class="fmstr-cmp-ifb-cmp__col-us">
                      Sim, mostrar e ocultar no Free, avançada a partir de {{ usd(personalPrice) }}/mês
                    </td>
                    <td>Sim, incluída no plano gratuito</td>
                    <td>Sim, nos planos pagos</td>
                  </tr>
                  <tr>
                    <td>Plano gratuito</td>
                    <td class="fmstr-cmp-ifb-cmp__col-us">
                      Formulários ilimitados, respostas ilimitadas, criador com IA incluído
                    </td>
                    <td>5 formulários, 100 envios/mês</td>
                    <td>10 inspeções/mês, muito limitado</td>
                  </tr>
                  <tr>
                    <td>Formulário pensado primeiro para o celular</td>
                    <td class="fmstr-cmp-ifb-cmp__col-us">Sim, por padrão em todos os formulários</td>
                    <td>Sim, em um app para celular separado</td>
                    <td>Focado em app de inspeção, não é um criador de formulários geral</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p class="fmstr-cmp-ifb-cmp__foot">
              Se você também envia formulários a clientes, aplica quizzes ou recebe pagamentos,
              <strong>um criador de formulários geral como o Formester reúne tudo em uma só ferramenta.</strong> Se você
              só faz inspeções, o SafetyCulture é mais especializado, mas prende você a fluxos só de inspeção.
            </p>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-wf">
          <div class="fmstr-cmp-ifb-wf__container">
            <div class="fmstr-cmp-ifb-wf__header">
              <h2 class="fmstr-cmp-ifb-wf__h2">Três fluxos de trabalho tirados direto do campo</h2>
              <p class="fmstr-cmp-ifb-wf__sub">
                O que os inspetores realmente fazem com o Formester na segunda de manhã.
              </p>
            </div>
            <div class="fmstr-cmp-ifb-wf__grid">
              <div class="fmstr-cmp-ifb-wf__card">
                <span class="fmstr-cmp-ifb-wf__tag">Construção · Diário</span>
                <h3 class="fmstr-cmp-ifb-wf__title">Segurança em obra, verificação diária</h3>
                <p class="fmstr-cmp-ifb-wf__body">
                  O encarregado abre o app instalado às 6h55. Doze verificações: andaimes, cinto de segurança, kit de
                  primeiros socorros, extintor, sinalização, uso de EPI. Cada reprovação abre um campo de foto e uma
                  lista de gravidade por meio da lógica condicional. O encarregado assina no final. O celular não tem
                  sinal no porão. Os envios ficam na fila. No almoço, o caminhão chega a um ponto com cobertura, cada
                  verificação sincroniza, o painel da operação atualiza e o supervisor vê as duas reprovações antes da
                  reunião da tarde. Use a
                  <a :href="lp('/integrations/asana/#capabilities')"
                    >integração com o Asana para transformar verificações reprovadas em tarefas rastreáveis no Asana (em
                    inglês)</a
                  >.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-wf__card">
                <span class="fmstr-cmp-ifb-wf__tag">Segurança alimentar · Semanal</span>
                <h3 class="fmstr-cmp-ifb-wf__title">Segurança alimentar em restaurante, auditoria semanal</h3>
                <p class="fmstr-cmp-ifb-wf__body">
                  O gerente percorre a cozinha estação por estação. As seções condicionais carregam só para as estações
                  ativas naquele dia. As temperaturas das geladeiras são registradas com uma foto do termômetro.
                  Checklist de limpeza por zona. O gerente assina e o PDF automático segue por e-mail para a matriz e
                  para o responsável regional de saúde, segurança e meio ambiente. Fica guardado na pasta de auditoria
                  para a próxima visita da vigilância sanitária.
                </p>
              </div>
              <div class="fmstr-cmp-ifb-wf__card">
                <span class="fmstr-cmp-ifb-wf__tag">Imóveis · Entrada</span>
                <h3 class="fmstr-cmp-ifb-wf__title">Gestão de imóveis, vistoria de entrada</h3>
                <p class="fmstr-cmp-ifb-wf__body">
                  O administrador do imóvel e o inquilino percorrem a unidade cômodo por cômodo. Cada cômodo é uma seção
                  condicional: cozinha, sala, quarto um, quarto dois, banheiro. As fotos dos danos são anexadas ali
                  mesmo. O inquilino assina na tela do celular no final. As duas partes recebem o PDF na caixa de
                  entrada antes de voltar ao carro. O PDF assinado é o registro de entrada para o arquivo do contrato de
                  locação.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-testimonials" aria-labelledby="fmstr-cmp-testimonials-h2">
            <div class="fmstr-cmp-testimonials__container">
              <header class="fmstr-cmp-testimonials__header">
                <span class="fmstr-cmp-testimonials__eyebrow">Depoimentos</span>
                <h2 class="fmstr-cmp-testimonials__h2" id="fmstr-cmp-testimonials-h2">
                  O que as equipes dizem sobre o Formester
                </h2>
                <p class="fmstr-cmp-testimonials__sub">
                  Avaliações reais do G2, do Trustpilot e do Product Hunt. Os depoimentos foram traduzidos do inglês.
                </p>
                <div class="fmstr-cmp-testimonials__agg" aria-label="Notas médias">
                  <span class="fmstr-cmp-testimonials__agg-item">
                    <span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2">G2</span>
                    <span class="fmstr-cmp-testimonials__agg-rating">4,7</span>
                    <span class="fmstr-cmp-testimonials__agg-src">G2 (11 avaliações)</span>
                  </span>
                  <span class="fmstr-cmp-testimonials__agg-divider"></span>
                  <span class="fmstr-cmp-testimonials__agg-item">
                    <span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp">★</span>
                    <span class="fmstr-cmp-testimonials__agg-rating">4,7</span>
                    <span class="fmstr-cmp-testimonials__agg-src">Trustpilot (24 avaliações)</span>
                  </span>
                  <span class="fmstr-cmp-testimonials__agg-divider"></span>
                  <span class="fmstr-cmp-testimonials__agg-item">
                    <span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--ph">P</span>
                    <span class="fmstr-cmp-testimonials__agg-rating">5,0</span>
                    <span class="fmstr-cmp-testimonials__agg-src">Product Hunt</span>
                  </span>
                </div>
              </header>
            </div>

            <div class="fmstr-cmp-testimonials__tracks">
              <div v-for="(track, t) in testimonialTracks" :key="t" class="fmstr-cmp-testimonials__track">
                <div class="fmstr-cmp-testimonials__row" :class="{ 'fmstr-cmp-testimonials__row--reverse': t === 1 }">
                  <article
                    v-for="(item, i) in [...track, ...track]"
                    :key="i"
                    class="fmstr-cmp-testimonials__card"
                    :aria-hidden="i >= track.length ? 'true' : null"
                  >
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" :aria-label="i < track.length ? item.label : null">
                        <svg v-for="n in 5" :key="n" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span
                          class="fmstr-cmp-testimonials__source-logo"
                          :class="`fmstr-cmp-testimonials__source-logo--${item.logo}`"
                          >{{ item.mark }}</span
                        >{{ item.source }}</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">{{ item.quote }}</p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span
                        class="fmstr-cmp-testimonials__avatar"
                        :class="`fmstr-cmp-testimonials__avatar--${item.color}`"
                        >{{ item.initial }}</span
                      >
                      <div>
                        <div class="fmstr-cmp-testimonials__name">{{ item.name }}</div>
                        <div class="fmstr-cmp-testimonials__role">{{ item.role }}</div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-cta">
          <div class="fmstr-cmp-ifb-cta__grid" aria-hidden="true"></div>
          <div class="fmstr-cmp-ifb-cta__container">
            <span class="fmstr-cmp-ifb-cta__eyebrow"
              ><span class="fmstr-cmp-ifb-cta__eyebrow-dot"></span>PRONTO PARA OFFLINE. GRÁTIS PARA SEMPRE.</span
            >
            <h2 class="fmstr-cmp-ifb-cta__h2">Pare de perder dados de inspeção quando o sinal cai</h2>
            <p class="fmstr-cmp-ifb-cta__sub">
              O Formester é grátis para começar. Crie um formulário de inspeção funcional em cinco minutos, instale no
              celular do inspetor e use offline hoje mesmo.
            </p>
            <div class="fmstr-cmp-ifb-cta__ctas">
              <a href="https://app.formester.com/users/sign_up?locale=pt" class="fmstr-cmp-ifb-cta__primary"
                >Crie um formulário de inspeção grátis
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
              <a :href="lp('/templates/categories/inspection-forms/')" class="fmstr-cmp-ifb-cta__secondary"
                >Veja mais de 40 modelos de inspeção (em inglês)</a
              >
            </div>
            <div class="fmstr-cmp-ifb-cta__stats">
              <div class="fmstr-cmp-ifb-cta__stat">
                <span class="fmstr-cmp-ifb-cta__stat-num">100%</span
                ><span class="fmstr-cmp-ifb-cta__stat-label">Pronto para offline</span>
              </div>
              <div class="fmstr-cmp-ifb-cta__stat">
                <span class="fmstr-cmp-ifb-cta__stat-num">Ilimitadas</span
                ><span class="fmstr-cmp-ifb-cta__stat-label">Respostas grátis</span>
              </div>
              <div class="fmstr-cmp-ifb-cta__stat">
                <span class="fmstr-cmp-ifb-cta__stat-num">5 min</span
                ><span class="fmstr-cmp-ifb-cta__stat-label">Para ter o formulário no ar</span>
              </div>
              <div class="fmstr-cmp-ifb-cta__stat">
                <span class="fmstr-cmp-ifb-cta__stat-num">40+</span
                ><span class="fmstr-cmp-ifb-cta__stat-label">Modelos</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-faq">
          <div class="fmstr-cmp-ifb-faq__container">
            <div class="fmstr-cmp-ifb-faq__header">
              <h2 class="fmstr-cmp-ifb-faq__h2">Perguntas frequentes sobre formulários de inspeção</h2>
              <p class="fmstr-cmp-ifb-faq__sub">
                Funcionamento offline, fotos, assinaturas, histórico de auditoria e retenção.
              </p>
            </div>
            <div class="fmstr-cmp-ifb-faq__list">
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  O formulário de inspeção funciona sem wifi?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Sim. Os formulários do Formester carregam uma vez e depois funcionam totalmente offline em Android,
                  iOS, tablets e notebooks. Os envios ficam na fila do dispositivo e sincronizam automaticamente assim
                  que a conexão volta. Os inspetores não precisam apertar nada.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Como as fotos funcionam offline?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  As fotos são tiradas com a câmera do dispositivo pelo campo de upload de arquivos e ficam guardadas no
                  dispositivo até a sincronização. Os tipos de arquivo permitidos e os limites de tamanho são definidos
                  pelo administrador do formulário. Os limites de tamanho de arquivo são 100 MB no Free, 1 GB no
                  Personal e 50 GB no Business.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Como envio relatórios de inspeção aos clientes automaticamente?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Todo envio pode gerar um PDF automaticamente e enviá-lo por e-mail a quem respondeu. Adicione o campo
                  de e-mail do seu cliente, ative <em>enviar cópia do envio</em> e pronto. Cada resposta também pode ser
                  exportada em PDF com um clique no painel. Para um relatório de inspeção com a sua marca, crie o layout
                  uma vez no
                  <a
                    :href="lp('/features/document-generation/')"
                    style="color: #6941c6 !important; text-decoration: underline !important; text-underline-offset: 2px"
                    >editor de PDF (em inglês)</a
                  >
                  e cada envio o preenche.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Vários inspetores podem trabalhar no mesmo local?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Sim. Compartilhe o link ou o QR code do formulário com todos os inspetores da equipe. Cada envio é um
                  registro separado, ligado ao nome do inspetor e à data e hora. O plano Business aceita até 25 membros
                  da equipe, com colaboração em tempo real no design do formulário.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  O formulário captura coordenadas de GPS?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Você pode adicionar campos de localização, endereço e data e hora para registrar onde e quando a
                  inspeção foi feita. Todo envio também recebe data e hora automaticamente no servidor, o que dá um
                  histórico de auditoria difícil de adulterar.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Posso exigir assinatura eletrônica do inspetor e do cliente?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Sim. Adicione um campo de assinatura para cada parte e marque os dois como obrigatórios. A imagem da
                  assinatura é incluída na exportação em PDF e guardada junto com o envio.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Por quanto tempo os envios são mantidos?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Os logs do servidor ficam 30 dias, as análises da conta ficam 90 dias e os envios são mantidos
                  enquanto a conta existir. Excluir a conta apaga todos os dados de forma completa e irrecuperável. Os
                  backups são criptografados e mantidos por 90 dias.
                </div>
              </details>
              <details class="fmstr-cmp-ifb-faq__item">
                <summary class="fmstr-cmp-ifb-faq__summary">
                  Posso exportar os dados da inspeção em PDF?<span class="fmstr-cmp-ifb-faq__chev"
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
                <div class="fmstr-cmp-ifb-faq__answer">
                  Sim. Exportação em PDF com um clique por envio, além do PDF enviado por e-mail a quem respondeu no
                  momento do envio. Também dá para exportar todos os dados de uma vez em CSV.
                </div>
              </details>
            </div>
          </div>
        </section>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <section class="fmstr-cmp-ifb-rel">
          <div class="fmstr-cmp-ifb-rel__container">
            <div class="fmstr-cmp-ifb-rel__header">
              <h2 class="fmstr-cmp-ifb-rel__h2">Recursos e modelos relacionados</h2>
              <p class="fmstr-cmp-ifb-rel__sub">Detalhes de cada etapa do fluxo de inspeção.</p>
            </div>
            <div class="fmstr-cmp-ifb-rel__grid">
              <a :href="lp('/features/drag-and-drop-form-builder/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M9 9h6M9 13h6" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Criador de formulários arrasta e solta (em inglês)</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">O editor completo, com todos os tipos de campo.</p>
                </div></a
              >
              <a :href="lp('/ai-form-generator/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M12 2l3 6.6 7 .9-5 5 1.3 7-6.3-3.6-6.3 3.6 1.3-7-5-5 7-.9z" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Gerador de formulários com IA</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Entra um prompt, texto ou PDF. Sai um formulário pronto.</p>
                </div></a
              >
              <a :href="lp('/features/offline-forms/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M1 1l22 22M5 12.5a4 4 0 0 1 4-1.3M2.5 9a8 8 0 0 1 6.3-2.5" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Recurso de formulários offline</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Como funciona a sincronização offline por dentro.</p>
                </div></a
              >
              <a :href="lp('/features/file-upload-forms/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="2" y="6" width="20" height="14" rx="2" />
                    <circle cx="12" cy="13" r="3.5" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Upload de arquivos com captura pela câmera</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Toque, fotografe, anexe. Até 100 MB no Free.</p>
                </div></a
              >
              <a :href="lp('/features/conditional-logic/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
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
                  <h3 class="fmstr-cmp-ifb-rel__title">Lógica condicional</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Mostre ou esconda seções conforme as respostas.</p>
                </div></a
              >
              <a :href="lp('/features/electronic-signature/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <path d="M3 18l4-12 4 12 4-12 4 12" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Campo de assinatura eletrônica</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Inspetor e cliente assinam no celular.</p>
                </div></a
              >
              <a :href="lp('/templates/categories/inspection-forms/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
                  ><svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <rect x="3" y="3" width="7" height="7" rx="1" />
                    <rect x="14" y="3" width="7" height="7" rx="1" />
                    <rect x="3" y="14" width="7" height="7" rx="1" />
                    <rect x="14" y="14" width="7" height="7" rx="1" /></svg
                ></span>
                <div>
                  <h3 class="fmstr-cmp-ifb-rel__title">Modelos de formulário de inspeção (em inglês)</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Mais de 40 modelos de inspeção prontos.</p>
                </div></a
              >
              <a :href="lp('/pricing/')" class="fmstr-cmp-ifb-rel__card"
                ><span class="fmstr-cmp-ifb-rel__icon"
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
                  <h3 class="fmstr-cmp-ifb-rel__title">Preços e limites dos planos</h3>
                  <p class="fmstr-cmp-ifb-rel__copy">Free, Personal, Business, Enterprise.</p>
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
import TrustSeals from '@/components/v2/TrustSeals.vue'
import { personalMonthly } from '@/constants/plan'

const lp = useLocalePath()

const c1_title = []
const c1_logos = []

const PAGE_URL = 'https://formester.com/pt/aplicativo-de-inspecao/'
const TITLE = 'Aplicativo de inspeção offline e grátis | Formester'
const DESCRIPTION =
  'Crie um aplicativo de inspeção que funciona offline, tira fotos, usa lógica condicional e sincroniza ao voltar a conexão. Grátis, sem cartão de crédito.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'

// "$13" -> "13", from the same plan file the pricing page uses.
const personalPrice = personalMonthly.price.replace('$', '')
const usd = (amount) => `US$\u00a0${amount}`

const verified = 'Avaliador verificado do Trustpilot'
const testimonialTracks = [
  [
    {
      label: '5 de 5',
      logo: 'tp',
      mark: '★',
      source: 'Trustpilot',
      quote:
        'O Formester reúne uma tecnologia incrível em uma ferramenta fácil de usar. O criador de formulários com IA facilita muito a configuração: fez 75% do meu trabalho, e depois gastei os outros 25% em ajustes. Junto com a automação de fluxo de trabalho com agente de IA depois do envio dos formulários, é um pacote incrível.',
      color: 'green',
      initial: 'V',
      name: verified,
      role: 'Abril de 2026',
    },
    {
      label: '5 de 5',
      logo: 'g2',
      mark: 'G2',
      source: 'G2',
      quote:
        'Bonito e fácil de usar. Os modelos e o botão flutuante, com uma integração facílima com o Google Sheets, são demais. Eu procurava um formulário simples e bonito, de graça, para colocar no meu site.',
      color: 'blue',
      initial: 'J',
      name: 'Justin C.',
      role: 'Online Private English Teacher',
    },
    {
      label: '5 de 5',
      logo: 'tp',
      mark: '★',
      source: 'Trustpilot',
      quote:
        'Estávamos procurando uma nova plataforma para criar quizzes para o nosso programa educacional. Esta não nos decepcionou. Tem muitos recursos e é fácil de usar. A empresa responde rápido se você tem dúvidas ou precisa de ajuda com qualquer coisa.',
      color: 'orange',
      initial: 'J',
      name: 'Judy',
      role: 'Abril de 2026',
    },
  ],
  [
    {
      label: '5 de 5',
      logo: 'tp',
      mark: '★',
      source: 'Trustpilot',
      quote:
        'O Formester é uma empresa extremamente profissional. Eles ajudam muito e resolvem qualquer problema rápido. A meu pedido, recursos foram ativados e alterados em pouco tempo, e assim consegui personalizar totalmente o meu formulário de orçamento para as minhas necessidades.',
      color: 'violet',
      initial: 'V',
      name: verified,
      role: 'Fevereiro de 2026',
    },
    {
      label: '4,5 de 5',
      logo: 'g2',
      mark: 'G2',
      source: 'G2',
      quote:
        'O Formester resolve o problema da coleta de dados complicada com uma ferramenta rápida para criar formulários personalizados e automatizados. Criação de formulários ultrarrápida graças ao arrastar e soltar.',
      color: 'green',
      initial: 'G',
      name: 'Guibril D.',
      role: 'Engineer · Renewables & Environment',
    },
    {
      label: '5 de 5',
      logo: 'ph',
      mark: 'P',
      source: 'Product Hunt',
      quote:
        'Ótimo formulário e sempre um bom suporte. Fácil de configurar, fácil de compartilhar, e a equipe por trás dele realmente responde quando você precisa de algo.',
      color: 'blue',
      initial: 'B',
      name: 'Banghyun Joo',
      role: 'Dunoit',
    },
    {
      label: '4,5 de 5',
      logo: 'g2',
      mark: 'G2',
      source: 'G2',
      quote:
        'Conseguimos criar com facilidade muitos formulários para o trabalho diário da empresa. Também é fácil compartilhá-los com nossos clientes de uma só vez, na hora. Há ainda um recurso para identificar spam no preenchimento dos formulários.',
      color: 'orange',
      initial: 'A',
      name: 'Aashika S.',
      role: 'Manager',
    },
    {
      label: '5 de 5',
      logo: 'tp',
      mark: '★',
      source: 'Trustpilot',
      quote:
        'Ótimo suporte e boa relação custo-benefício. A equipe responde rápido e o produto faz exatamente o que promete.',
      color: 'pink',
      initial: 'V',
      name: verified,
      role: 'Janeiro de 2026',
    },
  ],
]

const faqs = [
  {
    name: 'O formulário de inspeção funciona sem wifi?',
    text: 'Sim. Os formulários do Formester carregam uma vez e depois funcionam totalmente offline em Android, iOS, tablets e notebooks. Os envios ficam na fila do dispositivo e sincronizam automaticamente assim que a conexão volta. Os inspetores não precisam apertar nada.',
  },
  {
    name: 'Como as fotos funcionam offline?',
    text: 'As fotos são tiradas com a câmera do dispositivo pelo campo de upload de arquivos e ficam guardadas no dispositivo até a sincronização. Os tipos de arquivo permitidos e os limites de tamanho são definidos pelo administrador do formulário. Os limites de tamanho de arquivo são 100 MB no Free, 1 GB no Personal e 50 GB no Business.',
  },
  {
    name: 'Como envio relatórios de inspeção aos clientes automaticamente?',
    text: 'Todo envio pode gerar um PDF automaticamente e enviá-lo por e-mail a quem respondeu. Adicione o campo de e-mail do seu cliente, ative enviar cópia do envio e pronto. Cada resposta também pode ser exportada em PDF com um clique no painel. Para um relatório de inspeção com a sua marca, crie o layout uma vez no editor de PDF e cada envio o preenche.',
  },
  {
    name: 'Vários inspetores podem trabalhar no mesmo local?',
    text: 'Sim. Compartilhe o link ou o QR code do formulário com todos os inspetores da equipe. Cada envio é um registro separado, ligado ao nome do inspetor e à data e hora. O plano Business aceita até 25 membros da equipe, com colaboração em tempo real no design do formulário.',
  },
  {
    name: 'O formulário captura coordenadas de GPS?',
    text: 'Você pode adicionar campos de localização, endereço e data e hora para registrar onde e quando a inspeção foi feita. Todo envio também recebe data e hora automaticamente no servidor, o que dá um histórico de auditoria difícil de adulterar.',
  },
  {
    name: 'Posso exigir assinatura eletrônica do inspetor e do cliente?',
    text: 'Sim. Adicione um campo de assinatura para cada parte e marque os dois como obrigatórios. A imagem da assinatura é incluída na exportação em PDF e guardada junto com o envio.',
  },
  {
    name: 'Por quanto tempo os envios são mantidos?',
    text: 'Os logs do servidor ficam 30 dias, as análises da conta ficam 90 dias e os envios são mantidos enquanto a conta existir. Excluir a conta apaga todos os dados de forma completa e irrecuperável. Os backups são criptografados e mantidos por 90 dias.',
  },
  {
    name: 'Posso exportar os dados da inspeção em PDF?',
    text: 'Sim. Exportação em PDF com um clique por envio, além do PDF enviado por e-mail a quem respondeu no momento do envio. Também dá para exportar todos os dados de uma vez em CSV.',
  },
]

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Logo do Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo do Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@id': `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: TITLE,
        '@type': 'WebPage',
        headline: TITLE,
        isPartOf: { '@id': 'https://formester.com/#website' },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        inLanguage: 'pt',
        description: DESCRIPTION,
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          { item: 'https://formester.com/pt/', name: 'Início', '@type': 'ListItem', position: 1 },
          { item: PAGE_URL, name: TITLE, '@type': 'ListItem', position: 2 },
        ],
      },
      {
        '@id': `${PAGE_URL}#software`,
        url: PAGE_URL,
        name: 'Aplicativo de inspeção do Formester',
        '@type': 'SoftwareApplication',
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
            price: personalPrice,
            availability: 'https://schema.org/InStock',
            priceCurrency: 'USD',
          },
        ],
        publisher: {
          url: 'https://formester.com/pt/',
          logo: { url: 'https://formester.com/logo.png', '@type': 'ImageObject' },
          name: 'Formester',
          '@type': 'Organization',
        },
        description:
          'Formulários de inspeção que funcionam totalmente offline em Android, iOS, tablets e notebooks. Foto pela câmera, lógica condicional, GPS, assinaturas eletrônicas e sincronização automática ao reconectar.',
        aggregateRating: { '@type': 'AggregateRating', bestRating: '5', ratingCount: '11', ratingValue: '4.7' },
        operatingSystem: 'Web, iOS, Android',
        applicationCategory: 'BusinessApplication',
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        mainEntity: faqs.map(({ name, text }) => ({
          name,
          '@type': 'Question',
          acceptedAnswer: { text, '@type': 'Answer' },
        })),
      },
      {
        '@id': `${PAGE_URL}#howto`,
        name: 'Como criar um formulário de inspeção pronto para offline',
        step: [
          {
            name: 'Comece por um prompt, texto colado ou PDF',
            text: 'Digite o resumo da sua inspeção no criador de formulários com IA, cole um checklist em papel ou envie o PDF do ano passado. O Formester gera a estrutura em menos de um minuto.',
            '@type': 'HowToStep',
            position: 1,
          },
          {
            name: 'Adicione campos de foto e assinatura',
            text: 'Coloque um campo de upload de arquivos com captura pela câmera em cada verificação que precisa de prova visual. Adicione um campo de assinatura para a aprovação.',
            '@type': 'HowToStep',
            position: 2,
          },
          {
            name: 'Configure a lógica condicional',
            text: 'Abra Lógica. Mostre ou esconda a próxima seção conforme a resposta. Se uma verificação for reprovada, mostre um campo de foto, uma lista de gravidade e um prazo.',
            '@type': 'HowToStep',
            position: 3,
          },
          {
            name: 'Adicione o histórico de auditoria',
            text: 'Coloque um campo de data e hora com preenchimento automático, um campo com o nome do inspetor e um campo de localização para coordenadas de GPS. Adicione páginas de boas-vindas e de agradecimento com envio automático do PDF.',
            '@type': 'HowToStep',
            position: 4,
          },
          {
            name: 'Publique e compartilhe por QR code',
            text: 'Clique em Publicar. Baixe o QR code em JPEG, SVG ou PNG. Os inspetores escaneiam, instalam como app e trabalham offline o dia todo.',
            '@type': 'HowToStep',
            position: 5,
          },
        ],
        '@type': 'HowTo',
        totalTime: 'PT5M',
      },
    ],
  },
])
</script>

<style scoped src="../assets/css/pages/inspection-form-builder.css"></style>
