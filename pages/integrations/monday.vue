<template>
  <div>
    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-mdy-hero" aria-labelledby="fmstr-cmp-mdy-hero-h1">
            <div class="fmstr-cmp-mdy-hero__container">
              <div class="fmstr-cmp-mdy-hero__copy">
                <span class="fmstr-cmp-mdy-hero__badge">
                  <span class="fmstr-cmp-mdy-hero__badge-dot" aria-hidden="true">
                    <svg
                      width="10"
                      height="10"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="3"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </span>
                  Native monday.com integration. No Zapier. No webhook code.
                </span>
                <h1 class="fmstr-cmp-mdy-hero__h1" id="fmstr-cmp-mdy-hero-h1">
                  Send Formester submissions straight to your monday.com board
                </h1>
                <p class="fmstr-cmp-mdy-hero__sub">
                  Connect once. Every form response lands as a new item, mapped to the right columns, with file uploads
                  attached. Native integration, a few clicks, one minute to live.
                </p>
                <div class="fmstr-cmp-mdy-hero__ctas">
                  <a class="fmstr-cmp-mdy-hero__cta-primary" href="https://app.formester.com/users/sign_up">
                    Connect monday.com
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </a>
                  <a class="fmstr-cmp-mdy-hero__cta-secondary" href="#setup">See setup steps</a>
                </div>
                <div class="fmstr-cmp-mdy-hero__trust">
                  <span class="fmstr-cmp-mdy-hero__trust-dot" aria-hidden="true"></span>
                  Used by sales, HR, and ops teams, part of {{ USER_COUNT }} Formester users
                </div>
              </div>

              <div class="fmstr-cmp-mdy-hero__visual" aria-hidden="true">
                <div class="fmstr-cmp-mdy-hero__panel">
                  <div class="fmstr-cmp-mdy-hero__panel-bar">
                    <span class="fmstr-cmp-mdy-hero__panel-dot"></span>
                    <span class="fmstr-cmp-mdy-hero__panel-dot"></span>
                    <span class="fmstr-cmp-mdy-hero__panel-dot"></span>
                    <span class="fmstr-cmp-mdy-hero__panel-title">Inbound Leads · monday board</span>
                  </div>
                  <div class="fmstr-cmp-mdy-hero__pipe">
                    <div class="fmstr-cmp-mdy-hero__tile">
                      <span class="fmstr-cmp-mdy-hero__tile-logo" aria-label="Formester">
                        <svg viewBox="0 0 175 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                          <path
                            d="M7.53719 8.56006C7.53719 9.36966 6.82677 10.026 5.95041 10.026C5.07406 10.026 4.36364 9.36966 4.36364 8.56006C4.36364 7.75045 5.07406 7.11688 5.95041 7.11688C6.82677 7.11688 7.53719 7.75045 7.53719 8.56006Z"
                            fill="#6434D0"
                          ></path>
                          <path
                            d="M13.0909 8.57143C13.0909 9.37475 12.3805 10.026 11.5041 10.026C10.6278 10.026 9.91736 9.37475 9.91736 8.57143C9.91736 7.76811 10.6278 7.11688 11.5041 7.11688C12.3805 7.11688 13.0909 7.76811 13.0909 8.57143Z"
                            fill="#6434D0"
                          ></path>
                          <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M2.18182 0C0.976833 0 0 1.02335 0 2.28571V21.7143C0 22.9767 0.976833 24 2.18182 24H15.2727C16.4777 24 17.4545 22.9767 17.4545 21.7143V2.28571C17.4545 1.02335 16.4777 0 15.2727 0H2.18182ZM4.90909 5.71429C3.40286 5.71429 2.18182 6.99347 2.18182 8.57143C2.18182 10.1494 3.40286 11.4286 4.90909 11.4286H12.5455C14.0517 11.4286 15.2727 10.1494 15.2727 8.57143C15.2727 6.99347 14.0517 5.71429 12.5455 5.71429H4.90909Z"
                            fill="#6434D0"
                          ></path>
                          <path
                            d="M27.9076 23V3.12H41.2636V6.508H31.7716V11.632H39.6676V14.768H31.7716V23H27.9076ZM50.0828 23.28C48.8881 23.28 47.8148 23.084 46.8628 22.692C45.9108 22.2813 45.0988 21.7213 44.4268 21.012C43.7734 20.3027 43.2694 19.4907 42.9148 18.576C42.5601 17.6613 42.3828 16.7 42.3828 15.692C42.3828 14.6653 42.5601 13.6947 42.9148 12.78C43.2694 11.8653 43.7734 11.0533 44.4268 10.344C45.0988 9.63467 45.9108 9.084 46.8628 8.692C47.8148 8.28133 48.8881 8.076 50.0828 8.076C51.2774 8.076 52.3414 8.28133 53.2748 8.692C54.2268 9.084 55.0388 9.63467 55.7108 10.344C56.3828 11.0533 56.8868 11.8653 57.2228 12.78C57.5774 13.6947 57.7548 14.6653 57.7548 15.692C57.7548 16.7 57.5774 17.6613 57.2228 18.576C56.8868 19.4907 56.3828 20.3027 55.7108 21.012C55.0574 21.7213 54.2548 22.2813 53.3028 22.692C52.3508 23.084 51.2774 23.28 50.0828 23.28ZM46.2468 15.692C46.2468 16.5507 46.4148 17.316 46.7508 17.988C47.0868 18.6413 47.5441 19.1547 48.1228 19.528C48.7014 19.9013 49.3548 20.088 50.0828 20.088C50.7921 20.088 51.4361 19.9013 52.0148 19.528C52.5934 19.136 53.0508 18.6133 53.3868 17.96C53.7414 17.288 53.9188 16.5227 53.9188 15.664C53.9188 14.824 53.7414 14.068 53.3868 13.396C53.0508 12.724 52.5934 12.2013 52.0148 11.828C51.4361 11.4547 50.7921 11.268 50.0828 11.268C49.3548 11.268 48.7014 11.464 48.1228 11.856C47.5441 12.2293 47.0868 12.752 46.7508 13.424C46.4148 14.0773 46.2468 14.8333 46.2468 15.692ZM69.5832 11.576C68.4446 11.576 67.4272 11.8 66.5312 12.248C65.6352 12.6773 64.9912 13.3027 64.5992 14.124V23H60.8472V8.328H64.2912V11.464C64.8139 10.456 65.4766 9.66267 66.2792 9.084C67.0819 8.50533 67.9312 8.188 68.8272 8.132C69.0326 8.132 69.1912 8.132 69.3032 8.132C69.4152 8.132 69.5086 8.14133 69.5832 8.16V11.576ZM95.0273 23H91.2753V14.768C91.2753 13.6107 91.07 12.7613 90.6593 12.22C90.2673 11.66 89.7167 11.38 89.0073 11.38C88.2793 11.38 87.5793 11.6693 86.9073 12.248C86.254 12.808 85.7873 13.5453 85.5073 14.46V23H81.7553V14.768C81.7553 13.592 81.55 12.7333 81.1393 12.192C80.7473 11.6507 80.1967 11.38 79.4873 11.38C78.7593 11.38 78.0593 11.66 77.3873 12.22C76.734 12.78 76.2673 13.5173 75.9873 14.432V23H72.2353V8.328H75.6233V11.044C76.1833 10.092 76.93 9.364 77.8633 8.86C78.7967 8.33733 79.87 8.076 81.0833 8.076C82.2967 8.076 83.2393 8.37467 83.9113 8.972C84.602 9.56933 85.0407 10.3067 85.2273 11.184C85.8247 10.176 86.5807 9.41067 87.4953 8.888C88.4287 8.34667 89.474 8.076 90.6313 8.076C91.546 8.076 92.2833 8.244 92.8433 8.58C93.422 8.89733 93.87 9.336 94.1873 9.896C94.5047 10.4373 94.7193 11.0533 94.8313 11.744C94.962 12.4347 95.0273 13.1347 95.0273 13.844V23ZM105.658 23.28C104.482 23.28 103.418 23.084 102.466 22.692C101.514 22.2813 100.702 21.7307 100.03 21.04C99.3579 20.3307 98.8353 19.528 98.4619 18.632C98.1073 17.7173 97.9299 16.756 97.9299 15.748C97.9299 14.348 98.2379 13.0693 98.8539 11.912C99.4886 10.7547 100.385 9.83067 101.542 9.14C102.718 8.43067 104.099 8.076 105.686 8.076C107.291 8.076 108.663 8.43067 109.802 9.14C110.941 9.83067 111.809 10.7547 112.406 11.912C113.022 13.0507 113.33 14.2827 113.33 15.608C113.33 15.832 113.321 16.0653 113.302 16.308C113.283 16.532 113.265 16.7187 113.246 16.868H101.906C101.981 17.6147 102.195 18.268 102.55 18.828C102.923 19.388 103.39 19.8173 103.95 20.116C104.529 20.396 105.145 20.536 105.798 20.536C106.545 20.536 107.245 20.3587 107.898 20.004C108.57 19.6307 109.027 19.1453 109.27 18.548L112.49 19.444C112.135 20.1907 111.622 20.8533 110.95 21.432C110.297 22.0107 109.522 22.468 108.626 22.804C107.73 23.1213 106.741 23.28 105.658 23.28ZM101.822 14.488H109.494C109.419 13.7413 109.205 13.0973 108.85 12.556C108.514 11.996 108.066 11.5667 107.506 11.268C106.946 10.9507 106.321 10.792 105.63 10.792C104.958 10.792 104.342 10.9507 103.782 11.268C103.241 11.5667 102.793 11.996 102.438 12.556C102.102 13.0973 101.897 13.7413 101.822 14.488ZM121.58 23.28C120.329 23.28 119.134 23.0747 117.996 22.664C116.857 22.2533 115.877 21.6467 115.056 20.844L116.4 18.408C117.277 19.1173 118.136 19.64 118.976 19.976C119.834 20.312 120.656 20.48 121.44 20.48C122.168 20.48 122.746 20.3493 123.176 20.088C123.624 19.8267 123.848 19.4347 123.848 18.912C123.848 18.5573 123.726 18.2867 123.484 18.1C123.241 17.8947 122.886 17.7173 122.42 17.568C121.972 17.4187 121.421 17.2507 120.768 17.064C119.685 16.7093 118.78 16.364 118.052 16.028C117.324 15.692 116.773 15.272 116.4 14.768C116.045 14.2453 115.868 13.5827 115.868 12.78C115.868 11.8093 116.11 10.9787 116.596 10.288C117.1 9.57867 117.79 9.028 118.668 8.636C119.564 8.244 120.609 8.048 121.804 8.048C122.849 8.048 123.838 8.216 124.772 8.552C125.705 8.86933 126.554 9.392 127.32 10.12L125.808 12.5C125.061 11.9213 124.352 11.5013 123.68 11.24C123.008 10.96 122.326 10.82 121.636 10.82C121.244 10.82 120.87 10.8667 120.516 10.96C120.18 11.0533 119.9 11.212 119.676 11.436C119.47 11.6413 119.368 11.94 119.368 12.332C119.368 12.6867 119.461 12.9667 119.648 13.172C119.853 13.3587 120.152 13.5267 120.544 13.676C120.954 13.8253 121.449 13.9933 122.028 14.18C123.204 14.516 124.193 14.8613 124.996 15.216C125.817 15.5707 126.433 16.0093 126.844 16.532C127.254 17.036 127.46 17.736 127.46 18.632C127.46 20.088 126.928 21.2267 125.864 22.048C124.8 22.8693 123.372 23.28 121.58 23.28ZM139.282 22.244C138.964 22.3747 138.582 22.524 138.134 22.692C137.686 22.86 137.2 22.9907 136.678 23.084C136.174 23.196 135.66 23.252 135.138 23.252C134.447 23.252 133.812 23.1307 133.234 22.888C132.655 22.6453 132.188 22.2627 131.834 21.74C131.498 21.1987 131.33 20.4987 131.33 19.64V11.212H129.398V8.328H131.33V3.568H135.082V8.328H138.162V11.212H135.082V18.38C135.1 18.884 135.24 19.248 135.502 19.472C135.763 19.696 136.09 19.808 136.482 19.808C136.874 19.808 137.256 19.7427 137.63 19.612C138.003 19.4813 138.302 19.3693 138.526 19.276L139.282 22.244ZM148.436 23.28C147.26 23.28 146.196 23.084 145.244 22.692C144.292 22.2813 143.48 21.7307 142.808 21.04C142.136 20.3307 141.613 19.528 141.24 18.632C140.885 17.7173 140.708 16.756 140.708 15.748C140.708 14.348 141.016 13.0693 141.632 11.912C142.266 10.7547 143.162 9.83067 144.32 9.14C145.496 8.43067 146.877 8.076 148.464 8.076C150.069 8.076 151.441 8.43067 152.58 9.14C153.718 9.83067 154.586 10.7547 155.184 11.912C155.8 13.0507 156.108 14.2827 156.108 15.608C156.108 15.832 156.098 16.0653 156.08 16.308C156.061 16.532 156.042 16.7187 156.024 16.868H144.684C144.758 17.6147 144.973 18.268 145.328 18.828C145.701 19.388 146.168 19.8173 146.728 20.116C147.306 20.396 147.922 20.536 148.576 20.536C149.322 20.536 150.022 20.3587 150.676 20.004C151.348 19.6307 151.805 19.1453 152.048 18.548L155.268 19.444C154.913 20.1907 154.4 20.8533 153.728 21.432C153.074 22.0107 152.3 22.468 151.404 22.804C150.508 23.1213 149.518 23.28 148.436 23.28ZM144.6 14.488H152.272C152.197 13.7413 151.982 13.0973 151.628 12.556C151.292 11.996 150.844 11.5667 150.284 11.268C149.724 10.9507 149.098 10.792 148.408 10.792C147.736 10.792 147.12 10.9507 146.56 11.268C146.018 11.5667 145.57 11.996 145.216 12.556C144.88 13.0973 144.674 13.7413 144.6 14.488ZM167.689 11.576C166.551 11.576 165.533 11.8 164.637 12.248C163.741 12.6773 163.097 13.3027 162.705 14.124V23H158.953V8.328H162.397V11.464C162.92 10.456 163.583 9.66267 164.385 9.084C165.188 8.50533 166.037 8.188 166.933 8.132C167.139 8.132 167.297 8.132 167.409 8.132C167.521 8.132 167.615 8.14133 167.689 8.16V11.576Z"
                            fill="#5B2FBD"
                          ></path>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-mdy-hero__tile-name">Formester</span>
                      <span class="fmstr-cmp-mdy-hero__tile-status"
                        ><span class="fmstr-cmp-mdy-hero__tile-status-dot"></span>Connected</span
                      >
                    </div>
                    <div class="fmstr-cmp-mdy-hero__arrow">
                      <span class="fmstr-cmp-mdy-hero__arrow-line"></span>
                      <span class="fmstr-cmp-mdy-hero__arrow-tip">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="2.4"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        >
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </span>
                    </div>
                    <div class="fmstr-cmp-mdy-hero__tile">
                      <span class="fmstr-cmp-mdy-hero__tile-logo" aria-label="monday.com">
                        <img
                          src="https://cdn.prod.website-files.com/64d0dd4b31aeec4c6cd8e685/64d0dd4b31aeec4c6cd8e6f4_monday.com.png"
                          alt="monday.com"
                        />
                      </span>
                      <span class="fmstr-cmp-mdy-hero__tile-name">monday.com</span>
                      <span class="fmstr-cmp-mdy-hero__tile-status"
                        ><span class="fmstr-cmp-mdy-hero__tile-status-dot"></span>Authorized</span
                      >
                    </div>
                  </div>
                  <div class="fmstr-cmp-mdy-hero__board">
                    <div class="fmstr-cmp-mdy-hero__board-header">
                      <span></span>
                      <span>Item</span>
                      <span>Status</span>
                      <span>Owner</span>
                    </div>
                    <div class="fmstr-cmp-mdy-hero__board-row">
                      <span class="fmstr-cmp-mdy-hero__board-stripe fmstr-cmp-mdy-hero__board-stripe--new"></span>
                      <span class="fmstr-cmp-mdy-hero__board-item">Maya Patel · Senior Eng</span>
                      <span class="fmstr-cmp-mdy-hero__board-status fmstr-cmp-mdy-hero__board-status--new">New</span>
                      <span class="fmstr-cmp-mdy-hero__board-owner">MP</span>
                    </div>
                    <div class="fmstr-cmp-mdy-hero__board-row">
                      <span class="fmstr-cmp-mdy-hero__board-stripe fmstr-cmp-mdy-hero__board-stripe--work"></span>
                      <span class="fmstr-cmp-mdy-hero__board-item">Jordan L. · PM</span>
                      <span class="fmstr-cmp-mdy-hero__board-status fmstr-cmp-mdy-hero__board-status--work"
                        >Working</span
                      >
                      <span class="fmstr-cmp-mdy-hero__board-owner">SK</span>
                    </div>
                    <div class="fmstr-cmp-mdy-hero__board-row">
                      <span class="fmstr-cmp-mdy-hero__board-stripe fmstr-cmp-mdy-hero__board-stripe--hot"></span>
                      <span class="fmstr-cmp-mdy-hero__board-item">Acme Corp · Trial</span>
                      <span class="fmstr-cmp-mdy-hero__board-status fmstr-cmp-mdy-hero__board-status--hot">Hot</span>
                      <span class="fmstr-cmp-mdy-hero__board-owner">RA</span>
                    </div>
                  </div>
                </div>
                <span class="fmstr-cmp-mdy-hero__timer">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                  Item created in <span class="fmstr-cmp-mdy-hero__timer-num">0.3s</span>
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TrustSeals
      label="Trusted by leading organisations"
      :showTrustBadges="false"
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-mdy-syncs" aria-labelledby="fmstr-cmp-mdy-syncs-h2">
            <div class="fmstr-cmp-mdy-syncs__container">
              <header class="fmstr-cmp-mdy-syncs__header">
                <h2 class="fmstr-cmp-mdy-syncs__h2" id="fmstr-cmp-mdy-syncs-h2">
                  Every field on the form, mapped to a column on the board
                </h2>
                <p class="fmstr-cmp-mdy-syncs__sub">
                  Set the mapping once. Every submission after that arrives already populated, not as a generic "see
                  attached" entry.
                </p>
              </header>

              <div class="fmstr-cmp-mdy-syncs__grid">
                <article class="fmstr-cmp-mdy-syncs__card">
                  <div class="fmstr-cmp-mdy-syncs__card-head">
                    <span class="fmstr-cmp-mdy-syncs__logo" aria-label="Formester">
                      <svg viewBox="0 0 175 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <path
                          d="M7.53719 8.56006C7.53719 9.36966 6.82677 10.026 5.95041 10.026C5.07406 10.026 4.36364 9.36966 4.36364 8.56006C4.36364 7.75045 5.07406 7.11688 5.95041 7.11688C6.82677 7.11688 7.53719 7.75045 7.53719 8.56006Z"
                          fill="#6434D0"
                        ></path>
                        <path
                          d="M13.0909 8.57143C13.0909 9.37475 12.3805 10.026 11.5041 10.026C10.6278 10.026 9.91736 9.37475 9.91736 8.57143C9.91736 7.76811 10.6278 7.11688 11.5041 7.11688C12.3805 7.11688 13.0909 7.76811 13.0909 8.57143Z"
                          fill="#6434D0"
                        ></path>
                        <path
                          fill-rule="evenodd"
                          clip-rule="evenodd"
                          d="M2.18182 0C0.976833 0 0 1.02335 0 2.28571V21.7143C0 22.9767 0.976833 24 2.18182 24H15.2727C16.4777 24 17.4545 22.9767 17.4545 21.7143V2.28571C17.4545 1.02335 16.4777 0 15.2727 0H2.18182ZM4.90909 5.71429C3.40286 5.71429 2.18182 6.99347 2.18182 8.57143C2.18182 10.1494 3.40286 11.4286 4.90909 11.4286H12.5455C14.0517 11.4286 15.2727 10.1494 15.2727 8.57143C15.2727 6.99347 14.0517 5.71429 12.5455 5.71429H4.90909Z"
                          fill="#6434D0"
                        ></path>
                        <path
                          d="M27.9076 23V3.12H41.2636V6.508H31.7716V11.632H39.6676V14.768H31.7716V23H27.9076ZM50.0828 23.28C48.8881 23.28 47.8148 23.084 46.8628 22.692C45.9108 22.2813 45.0988 21.7213 44.4268 21.012C43.7734 20.3027 43.2694 19.4907 42.9148 18.576C42.5601 17.6613 42.3828 16.7 42.3828 15.692C42.3828 14.6653 42.5601 13.6947 42.9148 12.78C43.2694 11.8653 43.7734 11.0533 44.4268 10.344C45.0988 9.63467 45.9108 9.084 46.8628 8.692C47.8148 8.28133 48.8881 8.076 50.0828 8.076C51.2774 8.076 52.3414 8.28133 53.2748 8.692C54.2268 9.084 55.0388 9.63467 55.7108 10.344C56.3828 11.0533 56.8868 11.8653 57.2228 12.78C57.5774 13.6947 57.7548 14.6653 57.7548 15.692C57.7548 16.7 57.5774 17.6613 57.2228 18.576C56.8868 19.4907 56.3828 20.3027 55.7108 21.012C55.0574 21.7213 54.2548 22.2813 53.3028 22.692C52.3508 23.084 51.2774 23.28 50.0828 23.28ZM46.2468 15.692C46.2468 16.5507 46.4148 17.316 46.7508 17.988C47.0868 18.6413 47.5441 19.1547 48.1228 19.528C48.7014 19.9013 49.3548 20.088 50.0828 20.088C50.7921 20.088 51.4361 19.9013 52.0148 19.528C52.5934 19.136 53.0508 18.6133 53.3868 17.96C53.7414 17.288 53.9188 16.5227 53.9188 15.664C53.9188 14.824 53.7414 14.068 53.3868 13.396C53.0508 12.724 52.5934 12.2013 52.0148 11.828C51.4361 11.4547 50.7921 11.268 50.0828 11.268C49.3548 11.268 48.7014 11.464 48.1228 11.856C47.5441 12.2293 47.0868 12.752 46.7508 13.424C46.4148 14.0773 46.2468 14.8333 46.2468 15.692ZM69.5832 11.576C68.4446 11.576 67.4272 11.8 66.5312 12.248C65.6352 12.6773 64.9912 13.3027 64.5992 14.124V23H60.8472V8.328H64.2912V11.464C64.8139 10.456 65.4766 9.66267 66.2792 9.084C67.0819 8.50533 67.9312 8.188 68.8272 8.132C69.0326 8.132 69.1912 8.132 69.3032 8.132C69.4152 8.132 69.5086 8.14133 69.5832 8.16V11.576ZM95.0273 23H91.2753V14.768C91.2753 13.6107 91.07 12.7613 90.6593 12.22C90.2673 11.66 89.7167 11.38 89.0073 11.38C88.2793 11.38 87.5793 11.6693 86.9073 12.248C86.254 12.808 85.7873 13.5453 85.5073 14.46V23H81.7553V14.768C81.7553 13.592 81.55 12.7333 81.1393 12.192C80.7473 11.6507 80.1967 11.38 79.4873 11.38C78.7593 11.38 78.0593 11.66 77.3873 12.22C76.734 12.78 76.2673 13.5173 75.9873 14.432V23H72.2353V8.328H75.6233V11.044C76.1833 10.092 76.93 9.364 77.8633 8.86C78.7967 8.33733 79.87 8.076 81.0833 8.076C82.2967 8.076 83.2393 8.37467 83.9113 8.972C84.602 9.56933 85.0407 10.3067 85.2273 11.184C85.8247 10.176 86.5807 9.41067 87.4953 8.888C88.4287 8.34667 89.474 8.076 90.6313 8.076C91.546 8.076 92.2833 8.244 92.8433 8.58C93.422 8.89733 93.87 9.336 94.1873 9.896C94.5047 10.4373 94.7193 11.0533 94.8313 11.744C94.962 12.4347 95.0273 13.1347 95.0273 13.844V23ZM105.658 23.28C104.482 23.28 103.418 23.084 102.466 22.692C101.514 22.2813 100.702 21.7307 100.03 21.04C99.3579 20.3307 98.8353 19.528 98.4619 18.632C98.1073 17.7173 97.9299 16.756 97.9299 15.748C97.9299 14.348 98.2379 13.0693 98.8539 11.912C99.4886 10.7547 100.385 9.83067 101.542 9.14C102.718 8.43067 104.099 8.076 105.686 8.076C107.291 8.076 108.663 8.43067 109.802 9.14C110.941 9.83067 111.809 10.7547 112.406 11.912C113.022 13.0507 113.33 14.2827 113.33 15.608C113.33 15.832 113.321 16.0653 113.302 16.308C113.283 16.532 113.265 16.7187 113.246 16.868H101.906C101.981 17.6147 102.195 18.268 102.55 18.828C102.923 19.388 103.39 19.8173 103.95 20.116C104.529 20.396 105.145 20.536 105.798 20.536C106.545 20.536 107.245 20.3587 107.898 20.004C108.57 19.6307 109.027 19.1453 109.27 18.548L112.49 19.444C112.135 20.1907 111.622 20.8533 110.95 21.432C110.297 22.0107 109.522 22.468 108.626 22.804C107.73 23.1213 106.741 23.28 105.658 23.28ZM101.822 14.488H109.494C109.419 13.7413 109.205 13.0973 108.85 12.556C108.514 11.996 108.066 11.5667 107.506 11.268C106.946 10.9507 106.321 10.792 105.63 10.792C104.958 10.792 104.342 10.9507 103.782 11.268C103.241 11.5667 102.793 11.996 102.438 12.556C102.102 13.0973 101.897 13.7413 101.822 14.488ZM121.58 23.28C120.329 23.28 119.134 23.0747 117.996 22.664C116.857 22.2533 115.877 21.6467 115.056 20.844L116.4 18.408C117.277 19.1173 118.136 19.64 118.976 19.976C119.834 20.312 120.656 20.48 121.44 20.48C122.168 20.48 122.746 20.3493 123.176 20.088C123.624 19.8267 123.848 19.4347 123.848 18.912C123.848 18.5573 123.726 18.2867 123.484 18.1C123.241 17.8947 122.886 17.7173 122.42 17.568C121.972 17.4187 121.421 17.2507 120.768 17.064C119.685 16.7093 118.78 16.364 118.052 16.028C117.324 15.692 116.773 15.272 116.4 14.768C116.045 14.2453 115.868 13.5827 115.868 12.78C115.868 11.8093 116.11 10.9787 116.596 10.288C117.1 9.57867 117.79 9.028 118.668 8.636C119.564 8.244 120.609 8.048 121.804 8.048C122.849 8.048 123.838 8.216 124.772 8.552C125.705 8.86933 126.554 9.392 127.32 10.12L125.808 12.5C125.061 11.9213 124.352 11.5013 123.68 11.24C123.008 10.96 122.326 10.82 121.636 10.82C121.244 10.82 120.87 10.8667 120.516 10.96C120.18 11.0533 119.9 11.212 119.676 11.436C119.47 11.6413 119.368 11.94 119.368 12.332C119.368 12.6867 119.461 12.9667 119.648 13.172C119.853 13.3587 120.152 13.5267 120.544 13.676C120.954 13.8253 121.449 13.9933 122.028 14.18C123.204 14.516 124.193 14.8613 124.996 15.216C125.817 15.5707 126.433 16.0093 126.844 16.532C127.254 17.036 127.46 17.736 127.46 18.632C127.46 20.088 126.928 21.2267 125.864 22.048C124.8 22.8693 123.372 23.28 121.58 23.28ZM139.282 22.244C138.964 22.3747 138.582 22.524 138.134 22.692C137.686 22.86 137.2 22.9907 136.678 23.084C136.174 23.196 135.66 23.252 135.138 23.252C134.447 23.252 133.812 23.1307 133.234 22.888C132.655 22.6453 132.188 22.2627 131.834 21.74C131.498 21.1987 131.33 20.4987 131.33 19.64V11.212H129.398V8.328H131.33V3.568H135.082V8.328H138.162V11.212H135.082V18.38C135.1 18.884 135.24 19.248 135.502 19.472C135.763 19.696 136.09 19.808 136.482 19.808C136.874 19.808 137.256 19.7427 137.63 19.612C138.003 19.4813 138.302 19.3693 138.526 19.276L139.282 22.244ZM148.436 23.28C147.26 23.28 146.196 23.084 145.244 22.692C144.292 22.2813 143.48 21.7307 142.808 21.04C142.136 20.3307 141.613 19.528 141.24 18.632C140.885 17.7173 140.708 16.756 140.708 15.748C140.708 14.348 141.016 13.0693 141.632 11.912C142.266 10.7547 143.162 9.83067 144.32 9.14C145.496 8.43067 146.877 8.076 148.464 8.076C150.069 8.076 151.441 8.43067 152.58 9.14C153.718 9.83067 154.586 10.7547 155.184 11.912C155.8 13.0507 156.108 14.2827 156.108 15.608C156.108 15.832 156.098 16.0653 156.08 16.308C156.061 16.532 156.042 16.7187 156.024 16.868H144.684C144.758 17.6147 144.973 18.268 145.328 18.828C145.701 19.388 146.168 19.8173 146.728 20.116C147.306 20.396 147.922 20.536 148.576 20.536C149.322 20.536 150.022 20.3587 150.676 20.004C151.348 19.6307 151.805 19.1453 152.048 18.548L155.268 19.444C154.913 20.1907 154.4 20.8533 153.728 21.432C153.074 22.0107 152.3 22.468 151.404 22.804C150.508 23.1213 149.518 23.28 148.436 23.28ZM144.6 14.488H152.272C152.197 13.7413 151.982 13.0973 151.628 12.556C151.292 11.996 150.844 11.5667 150.284 11.268C149.724 10.9507 149.098 10.792 148.408 10.792C147.736 10.792 147.12 10.9507 146.56 11.268C146.018 11.5667 145.57 11.996 145.216 12.556C144.88 13.0973 144.674 13.7413 144.6 14.488ZM167.689 11.576C166.551 11.576 165.533 11.8 164.637 12.248C163.741 12.6773 163.097 13.3027 162.705 14.124V23H158.953V8.328H162.397V11.464C162.92 10.456 163.583 9.66267 164.385 9.084C165.188 8.50533 166.037 8.188 166.933 8.132C167.139 8.132 167.297 8.132 167.409 8.132C167.521 8.132 167.615 8.14133 167.689 8.16V11.576Z"
                          fill="#5B2FBD"
                        ></path>
                      </svg>
                    </span>
                    <h3 class="fmstr-cmp-mdy-syncs__h3">From Formester</h3>
                  </div>
                  <ul class="fmstr-cmp-mdy-syncs__list">
                    <li class="fmstr-cmp-mdy-syncs__item">
                      <svg
                        class="fmstr-cmp-mdy-syncs__item-icon"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline></svg
                      ><span
                        ><span class="fmstr-cmp-mdy-syncs__item-label">Text fields:</span> short text, long text, email,
                        phone, URL</span
                      >
                    </li>
                    <li class="fmstr-cmp-mdy-syncs__item">
                      <svg
                        class="fmstr-cmp-mdy-syncs__item-icon"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline></svg
                      ><span
                        ><span class="fmstr-cmp-mdy-syncs__item-label">Choice fields:</span> single-choice,
                        multi-choice, dropdown</span
                      >
                    </li>
                    <li class="fmstr-cmp-mdy-syncs__item">
                      <svg
                        class="fmstr-cmp-mdy-syncs__item-icon"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline></svg
                      ><span
                        ><span class="fmstr-cmp-mdy-syncs__item-label">Date and time:</span> date, time, scheduler</span
                      >
                    </li>
                    <li class="fmstr-cmp-mdy-syncs__item">
                      <svg
                        class="fmstr-cmp-mdy-syncs__item-icon"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline></svg
                      ><span
                        ><span class="fmstr-cmp-mdy-syncs__item-label">Numeric:</span> number, currency, calculated
                        total</span
                      >
                    </li>
                    <li class="fmstr-cmp-mdy-syncs__item">
                      <svg
                        class="fmstr-cmp-mdy-syncs__item-icon"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline></svg
                      ><span
                        ><span class="fmstr-cmp-mdy-syncs__item-label">File upload:</span> single or multiple
                        files</span
                      >
                    </li>
                    <li class="fmstr-cmp-mdy-syncs__item">
                      <svg
                        class="fmstr-cmp-mdy-syncs__item-icon"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline></svg
                      ><span><span class="fmstr-cmp-mdy-syncs__item-label">Signature:</span> attached as an image</span>
                    </li>
                    <li class="fmstr-cmp-mdy-syncs__item">
                      <svg
                        class="fmstr-cmp-mdy-syncs__item-icon"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline></svg
                      ><span
                        ><span class="fmstr-cmp-mdy-syncs__item-label">Hidden fields:</span> UTM, source, campaign,
                        custom</span
                      >
                    </li>
                    <li class="fmstr-cmp-mdy-syncs__item">
                      <svg
                        class="fmstr-cmp-mdy-syncs__item-icon"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline></svg
                      ><span
                        ><span class="fmstr-cmp-mdy-syncs__item-label">Meta:</span> submission ID and timestamp</span
                      >
                    </li>
                  </ul>
                </article>

                <span class="fmstr-cmp-mdy-syncs__arrow" aria-hidden="true">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </span>

                <article class="fmstr-cmp-mdy-syncs__card">
                  <div class="fmstr-cmp-mdy-syncs__card-head">
                    <span class="fmstr-cmp-mdy-syncs__logo" aria-label="monday.com">
                      <img
                        src="https://cdn.prod.website-files.com/64d0dd4b31aeec4c6cd8e685/64d0dd4b31aeec4c6cd8e6f4_monday.com.png"
                        alt="monday.com"
                      />
                    </span>
                    <h3 class="fmstr-cmp-mdy-syncs__h3">To monday.com</h3>
                  </div>
                  <ul class="fmstr-cmp-mdy-syncs__list">
                    <li class="fmstr-cmp-mdy-syncs__item">
                      <svg
                        class="fmstr-cmp-mdy-syncs__item-icon"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline></svg
                      ><span><span class="fmstr-cmp-mdy-syncs__item-label">New item</span> in the board you pick</span>
                    </li>
                    <li class="fmstr-cmp-mdy-syncs__item">
                      <svg
                        class="fmstr-cmp-mdy-syncs__item-icon"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline></svg
                      ><span
                        ><span class="fmstr-cmp-mdy-syncs__item-label">Status column:</span> set the initial status on
                        create</span
                      >
                    </li>
                    <li class="fmstr-cmp-mdy-syncs__item">
                      <svg
                        class="fmstr-cmp-mdy-syncs__item-icon"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline></svg
                      ><span
                        ><span class="fmstr-cmp-mdy-syncs__item-label">Person column:</span> auto-assign by team or
                        rotation rule</span
                      >
                    </li>
                    <li class="fmstr-cmp-mdy-syncs__item">
                      <svg
                        class="fmstr-cmp-mdy-syncs__item-icon"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline></svg
                      ><span
                        ><span class="fmstr-cmp-mdy-syncs__item-label"
                          >Date, numbers, text, email, phone, country, link, dropdown</span
                        >
                        columns</span
                      >
                    </li>
                    <li class="fmstr-cmp-mdy-syncs__item">
                      <svg
                        class="fmstr-cmp-mdy-syncs__item-icon"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline></svg
                      ><span
                        ><span class="fmstr-cmp-mdy-syncs__item-label">File / Files column:</span> upload attached
                        directly to the item</span
                      >
                    </li>
                    <li class="fmstr-cmp-mdy-syncs__item">
                      <svg
                        class="fmstr-cmp-mdy-syncs__item-icon"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline></svg
                      ><span
                        ><span class="fmstr-cmp-mdy-syncs__item-label">Update / comment:</span> structured submission
                        summary on the item</span
                      >
                    </li>
                  </ul>
                </article>
              </div>

              <p class="fmstr-cmp-mdy-syncs__caveat">
                Custom column types (formula, mirror, board relations) can be written to via
                <a href="https://developer.monday.com/api-reference/docs/mutations">monday's mutation API</a>. For
                mirrored columns, write to the source column on the linked board, not the mirror.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-mdy-set" id="setup" aria-labelledby="fmstr-cmp-mdy-set-h2">
            <div class="fmstr-cmp-mdy-set__container">
              <header class="fmstr-cmp-mdy-set__header">
                <h2 class="fmstr-cmp-mdy-set__h2" id="fmstr-cmp-mdy-set-h2">
                  Connect in under a minute, no developer needed
                </h2>
                <p class="fmstr-cmp-mdy-set__sub">
                  The native integration handles the connection in a few clicks. No Zapier subscription, no webhook JSON
                  to map, no middleware to maintain.
                </p>
              </header>

              <div class="fmstr-cmp-mdy-set__grid">
                <article class="fmstr-cmp-mdy-set__card">
                  <span class="fmstr-cmp-mdy-set__num" aria-hidden="true">1</span>
                  <h3 class="fmstr-cmp-mdy-set__h3">Open the monday.com integration in Formester</h3>
                  <p class="fmstr-cmp-mdy-set__body">
                    In your Formester form's Integrations tab, find monday.com in the integration list and click
                    Connect. Sign into your monday account in the popup, authorize Formester, and pick the board and
                    group where new items should land.
                  </p>
                  <div class="fmstr-cmp-mdy-set__visual" aria-hidden="true">
                    <div class="fmstr-cmp-mdy-set__int-row">
                      <span class="fmstr-cmp-mdy-set__int-logo" aria-label="monday.com">
                        <img
                          src="https://cdn.prod.website-files.com/64d0dd4b31aeec4c6cd8e685/64d0dd4b31aeec4c6cd8e6f4_monday.com.png"
                          alt="monday.com"
                        />
                      </span>
                      <span class="fmstr-cmp-mdy-set__int-name">monday.com</span>
                      <span class="fmstr-cmp-mdy-set__int-btn">Connect</span>
                    </div>
                    <div class="fmstr-cmp-mdy-set__int-row">
                      <span class="fmstr-cmp-mdy-set__int-logo" aria-label="Asana">
                        <svg width="14" height="14" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <circle cx="12" cy="16.6" r="4.2" fill="#F06A6A"></circle>
                          <circle cx="7.4" cy="8.4" r="4.2" fill="#F06A6A"></circle>
                          <circle cx="16.6" cy="8.4" r="4.2" fill="#F06A6A"></circle>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-mdy-set__int-name">Asana</span>
                      <span class="fmstr-cmp-mdy-set__int-btn">Connect</span>
                    </div>
                    <div class="fmstr-cmp-mdy-set__int-row">
                      <span class="fmstr-cmp-mdy-set__int-logo" aria-label="ClickUp">
                        <svg width="14" height="14" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path
                            fill="#7B68EE"
                            d="M2 18.4l3.7-2.85c1.97 2.6 4.07 3.8 6.43 3.8 2.35 0 4.4-1.18 6.27-3.78L22 18.42c-2.7 3.74-6.06 5.7-9.87 5.7-3.82 0-7.2-1.96-10.13-5.72z"
                          ></path>
                          <path
                            fill="#7B68EE"
                            d="M12.12 5.18L5.7 10.72l3.04 3.52 3.39-2.91 3.39 2.91 3.04-3.52z"
                          ></path>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-mdy-set__int-name">ClickUp</span>
                      <span class="fmstr-cmp-mdy-set__int-btn fmstr-cmp-mdy-set__int-btn--done">Connected</span>
                    </div>
                  </div>
                </article>

                <article class="fmstr-cmp-mdy-set__card">
                  <span class="fmstr-cmp-mdy-set__num" aria-hidden="true">2</span>
                  <h3 class="fmstr-cmp-mdy-set__h3">Map fields to columns</h3>
                  <p class="fmstr-cmp-mdy-set__body">
                    Drag each form field to a monday column. The board's actual column names appear in the dropdown,
                    pulled live from monday. Standard fields (name, email, phone) auto-map. Set up the mapping once; the
                    integration remembers it for every future submission.
                  </p>
                  <div class="fmstr-cmp-mdy-set__visual" aria-hidden="true">
                    <div class="fmstr-cmp-mdy-set__map">
                      <div class="fmstr-cmp-mdy-set__map-row">
                        <span class="fmstr-cmp-mdy-set__map-from">Full name</span>
                        <span class="fmstr-cmp-mdy-set__map-arrow">→</span>
                        <span class="fmstr-cmp-mdy-set__map-to fmstr-cmp-mdy-set__map-to--text">Item name</span>
                      </div>
                      <div class="fmstr-cmp-mdy-set__map-row">
                        <span class="fmstr-cmp-mdy-set__map-from">Lead status</span>
                        <span class="fmstr-cmp-mdy-set__map-arrow">→</span>
                        <span class="fmstr-cmp-mdy-set__map-to fmstr-cmp-mdy-set__map-to--status">Status</span>
                      </div>
                      <div class="fmstr-cmp-mdy-set__map-row">
                        <span class="fmstr-cmp-mdy-set__map-from">Budget</span>
                        <span class="fmstr-cmp-mdy-set__map-arrow">→</span>
                        <span class="fmstr-cmp-mdy-set__map-to fmstr-cmp-mdy-set__map-to--number">Numbers</span>
                      </div>
                      <div class="fmstr-cmp-mdy-set__map-row">
                        <span class="fmstr-cmp-mdy-set__map-from">Resume.pdf</span>
                        <span class="fmstr-cmp-mdy-set__map-arrow">→</span>
                        <span class="fmstr-cmp-mdy-set__map-to fmstr-cmp-mdy-set__map-to--file">Files</span>
                      </div>
                    </div>
                  </div>
                </article>

                <article class="fmstr-cmp-mdy-set__card">
                  <span class="fmstr-cmp-mdy-set__num" aria-hidden="true">3</span>
                  <h3 class="fmstr-cmp-mdy-set__h3">Submit a test response</h3>
                  <p class="fmstr-cmp-mdy-set__body">
                    Fire a test response, confirm the new item appears on the right board with the right columns
                    populated and any file uploads attached, flip live.
                  </p>
                  <div class="fmstr-cmp-mdy-set__visual" aria-hidden="true">
                    <div class="fmstr-cmp-mdy-set__confirm">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.4"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      Test item created on Inbound Leads
                    </div>
                    <div class="fmstr-cmp-mdy-set__confirm-item">
                      <span class="fmstr-cmp-mdy-set__confirm-stripe"></span>
                      <span class="fmstr-cmp-mdy-set__confirm-name">Test lead</span>
                      <span class="fmstr-cmp-mdy-set__confirm-status">New</span>
                    </div>
                  </div>
                </article>
              </div>

              <div class="fmstr-cmp-mdy-set__cta-row">
                <a class="fmstr-cmp-mdy-set__cta" href="https://app.formester.com/users/sign_up">
                  Connect monday.com
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>
              </div>

              <p class="fmstr-cmp-mdy-set__fallback">
                Need more control? Formester also supports raw webhook and Zapier as fallbacks for power users. The
                native integration covers every flow listed on this page without either of them.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-mdy-vs" aria-labelledby="fmstr-cmp-mdy-vs-h2">
            <div class="fmstr-cmp-mdy-vs__container">
              <header class="fmstr-cmp-mdy-vs__header">
                <h2 class="fmstr-cmp-mdy-vs__h2" id="fmstr-cmp-mdy-vs-h2">When Formester is the better fit</h2>
                <p class="fmstr-cmp-mdy-vs__sub">
                  <a href="https://support.monday.com/hc/en-us/articles/360011602139-WorkForms-Overview"
                    >monday's WorkForms</a
                  >
                  ships free with monday and works fine for internal-only intake. Where it stops short for anything
                  externally-facing:
                </p>
              </header>

              <div class="fmstr-cmp-mdy-vs__table-wrap">
                <table class="fmstr-cmp-mdy-vs__table">
                  <thead>
                    <tr>
                      <th>Capability</th>
                      <th>
                        <span class="fmstr-cmp-mdy-vs__col-brand">
                          <span class="fmstr-cmp-mdy-vs__col-logo" aria-label="monday.com">
                            <img
                              src="https://cdn.prod.website-files.com/64d0dd4b31aeec4c6cd8e685/64d0dd4b31aeec4c6cd8e6f4_monday.com.png"
                              alt="monday.com"
                            />
                          </span>
                          monday WorkForms
                        </span>
                      </th>
                      <th>
                        <span class="fmstr-cmp-mdy-vs__col-brand">
                          <span class="fmstr-cmp-mdy-vs__col-logo" aria-label="Formester">
                            <svg viewBox="0 0 175 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                              <path
                                d="M7.53719 8.56006C7.53719 9.36966 6.82677 10.026 5.95041 10.026C5.07406 10.026 4.36364 9.36966 4.36364 8.56006C4.36364 7.75045 5.07406 7.11688 5.95041 7.11688C6.82677 7.11688 7.53719 7.75045 7.53719 8.56006Z"
                                fill="#6434D0"
                              ></path>
                              <path
                                d="M13.0909 8.57143C13.0909 9.37475 12.3805 10.026 11.5041 10.026C10.6278 10.026 9.91736 9.37475 9.91736 8.57143C9.91736 7.76811 10.6278 7.11688 11.5041 7.11688C12.3805 7.11688 13.0909 7.76811 13.0909 8.57143Z"
                                fill="#6434D0"
                              ></path>
                              <path
                                fill-rule="evenodd"
                                clip-rule="evenodd"
                                d="M2.18182 0C0.976833 0 0 1.02335 0 2.28571V21.7143C0 22.9767 0.976833 24 2.18182 24H15.2727C16.4777 24 17.4545 22.9767 17.4545 21.7143V2.28571C17.4545 1.02335 16.4777 0 15.2727 0H2.18182ZM4.90909 5.71429C3.40286 5.71429 2.18182 6.99347 2.18182 8.57143C2.18182 10.1494 3.40286 11.4286 4.90909 11.4286H12.5455C14.0517 11.4286 15.2727 10.1494 15.2727 8.57143C15.2727 6.99347 14.0517 5.71429 12.5455 5.71429H4.90909Z"
                                fill="#6434D0"
                              ></path>
                              <path
                                d="M27.9076 23V3.12H41.2636V6.508H31.7716V11.632H39.6676V14.768H31.7716V23H27.9076ZM50.0828 23.28C48.8881 23.28 47.8148 23.084 46.8628 22.692C45.9108 22.2813 45.0988 21.7213 44.4268 21.012C43.7734 20.3027 43.2694 19.4907 42.9148 18.576C42.5601 17.6613 42.3828 16.7 42.3828 15.692C42.3828 14.6653 42.5601 13.6947 42.9148 12.78C43.2694 11.8653 43.7734 11.0533 44.4268 10.344C45.0988 9.63467 45.9108 9.084 46.8628 8.692C47.8148 8.28133 48.8881 8.076 50.0828 8.076C51.2774 8.076 52.3414 8.28133 53.2748 8.692C54.2268 9.084 55.0388 9.63467 55.7108 10.344C56.3828 11.0533 56.8868 11.8653 57.2228 12.78C57.5774 13.6947 57.7548 14.6653 57.7548 15.692C57.7548 16.7 57.5774 17.6613 57.2228 18.576C56.8868 19.4907 56.3828 20.3027 55.7108 21.012C55.0574 21.7213 54.2548 22.2813 53.3028 22.692C52.3508 23.084 51.2774 23.28 50.0828 23.28ZM46.2468 15.692C46.2468 16.5507 46.4148 17.316 46.7508 17.988C47.0868 18.6413 47.5441 19.1547 48.1228 19.528C48.7014 19.9013 49.3548 20.088 50.0828 20.088C50.7921 20.088 51.4361 19.9013 52.0148 19.528C52.5934 19.136 53.0508 18.6133 53.3868 17.96C53.7414 17.288 53.9188 16.5227 53.9188 15.664C53.9188 14.824 53.7414 14.068 53.3868 13.396C53.0508 12.724 52.5934 12.2013 52.0148 11.828C51.4361 11.4547 50.7921 11.268 50.0828 11.268C49.3548 11.268 48.7014 11.464 48.1228 11.856C47.5441 12.2293 47.0868 12.752 46.7508 13.424C46.4148 14.0773 46.2468 14.8333 46.2468 15.692ZM69.5832 11.576C68.4446 11.576 67.4272 11.8 66.5312 12.248C65.6352 12.6773 64.9912 13.3027 64.5992 14.124V23H60.8472V8.328H64.2912V11.464C64.8139 10.456 65.4766 9.66267 66.2792 9.084C67.0819 8.50533 67.9312 8.188 68.8272 8.132C69.0326 8.132 69.1912 8.132 69.3032 8.132C69.4152 8.132 69.5086 8.14133 69.5832 8.16V11.576ZM95.0273 23H91.2753V14.768C91.2753 13.6107 91.07 12.7613 90.6593 12.22C90.2673 11.66 89.7167 11.38 89.0073 11.38C88.2793 11.38 87.5793 11.6693 86.9073 12.248C86.254 12.808 85.7873 13.5453 85.5073 14.46V23H81.7553V14.768C81.7553 13.592 81.55 12.7333 81.1393 12.192C80.7473 11.6507 80.1967 11.38 79.4873 11.38C78.7593 11.38 78.0593 11.66 77.3873 12.22C76.734 12.78 76.2673 13.5173 75.9873 14.432V23H72.2353V8.328H75.6233V11.044C76.1833 10.092 76.93 9.364 77.8633 8.86C78.7967 8.33733 79.87 8.076 81.0833 8.076C82.2967 8.076 83.2393 8.37467 83.9113 8.972C84.602 9.56933 85.0407 10.3067 85.2273 11.184C85.8247 10.176 86.5807 9.41067 87.4953 8.888C88.4287 8.34667 89.474 8.076 90.6313 8.076C91.546 8.076 92.2833 8.244 92.8433 8.58C93.422 8.89733 93.87 9.336 94.1873 9.896C94.5047 10.4373 94.7193 11.0533 94.8313 11.744C94.962 12.4347 95.0273 13.1347 95.0273 13.844V23ZM105.658 23.28C104.482 23.28 103.418 23.084 102.466 22.692C101.514 22.2813 100.702 21.7307 100.03 21.04C99.3579 20.3307 98.8353 19.528 98.4619 18.632C98.1073 17.7173 97.9299 16.756 97.9299 15.748C97.9299 14.348 98.2379 13.0693 98.8539 11.912C99.4886 10.7547 100.385 9.83067 101.542 9.14C102.718 8.43067 104.099 8.076 105.686 8.076C107.291 8.076 108.663 8.43067 109.802 9.14C110.941 9.83067 111.809 10.7547 112.406 11.912C113.022 13.0507 113.33 14.2827 113.33 15.608C113.33 15.832 113.321 16.0653 113.302 16.308C113.283 16.532 113.265 16.7187 113.246 16.868H101.906C101.981 17.6147 102.195 18.268 102.55 18.828C102.923 19.388 103.39 19.8173 103.95 20.116C104.529 20.396 105.145 20.536 105.798 20.536C106.545 20.536 107.245 20.3587 107.898 20.004C108.57 19.6307 109.027 19.1453 109.27 18.548L112.49 19.444C112.135 20.1907 111.622 20.8533 110.95 21.432C110.297 22.0107 109.522 22.468 108.626 22.804C107.73 23.1213 106.741 23.28 105.658 23.28ZM101.822 14.488H109.494C109.419 13.7413 109.205 13.0973 108.85 12.556C108.514 11.996 108.066 11.5667 107.506 11.268C106.946 10.9507 106.321 10.792 105.63 10.792C104.958 10.792 104.342 10.9507 103.782 11.268C103.241 11.5667 102.793 11.996 102.438 12.556C102.102 13.0973 101.897 13.7413 101.822 14.488ZM121.58 23.28C120.329 23.28 119.134 23.0747 117.996 22.664C116.857 22.2533 115.877 21.6467 115.056 20.844L116.4 18.408C117.277 19.1173 118.136 19.64 118.976 19.976C119.834 20.312 120.656 20.48 121.44 20.48C122.168 20.48 122.746 20.3493 123.176 20.088C123.624 19.8267 123.848 19.4347 123.848 18.912C123.848 18.5573 123.726 18.2867 123.484 18.1C123.241 17.8947 122.886 17.7173 122.42 17.568C121.972 17.4187 121.421 17.2507 120.768 17.064C119.685 16.7093 118.78 16.364 118.052 16.028C117.324 15.692 116.773 15.272 116.4 14.768C116.045 14.2453 115.868 13.5827 115.868 12.78C115.868 11.8093 116.11 10.9787 116.596 10.288C117.1 9.57867 117.79 9.028 118.668 8.636C119.564 8.244 120.609 8.048 121.804 8.048C122.849 8.048 123.838 8.216 124.772 8.552C125.705 8.86933 126.554 9.392 127.32 10.12L125.808 12.5C125.061 11.9213 124.352 11.5013 123.68 11.24C123.008 10.96 122.326 10.82 121.636 10.82C121.244 10.82 120.87 10.8667 120.516 10.96C120.18 11.0533 119.9 11.212 119.676 11.436C119.47 11.6413 119.368 11.94 119.368 12.332C119.368 12.6867 119.461 12.9667 119.648 13.172C119.853 13.3587 120.152 13.5267 120.544 13.676C120.954 13.8253 121.449 13.9933 122.028 14.18C123.204 14.516 124.193 14.8613 124.996 15.216C125.817 15.5707 126.433 16.0093 126.844 16.532C127.254 17.036 127.46 17.736 127.46 18.632C127.46 20.088 126.928 21.2267 125.864 22.048C124.8 22.8693 123.372 23.28 121.58 23.28ZM139.282 22.244C138.964 22.3747 138.582 22.524 138.134 22.692C137.686 22.86 137.2 22.9907 136.678 23.084C136.174 23.196 135.66 23.252 135.138 23.252C134.447 23.252 133.812 23.1307 133.234 22.888C132.655 22.6453 132.188 22.2627 131.834 21.74C131.498 21.1987 131.33 20.4987 131.33 19.64V11.212H129.398V8.328H131.33V3.568H135.082V8.328H138.162V11.212H135.082V18.38C135.1 18.884 135.24 19.248 135.502 19.472C135.763 19.696 136.09 19.808 136.482 19.808C136.874 19.808 137.256 19.7427 137.63 19.612C138.003 19.4813 138.302 19.3693 138.526 19.276L139.282 22.244ZM148.436 23.28C147.26 23.28 146.196 23.084 145.244 22.692C144.292 22.2813 143.48 21.7307 142.808 21.04C142.136 20.3307 141.613 19.528 141.24 18.632C140.885 17.7173 140.708 16.756 140.708 15.748C140.708 14.348 141.016 13.0693 141.632 11.912C142.266 10.7547 143.162 9.83067 144.32 9.14C145.496 8.43067 146.877 8.076 148.464 8.076C150.069 8.076 151.441 8.43067 152.58 9.14C153.718 9.83067 154.586 10.7547 155.184 11.912C155.8 13.0507 156.108 14.2827 156.108 15.608C156.108 15.832 156.098 16.0653 156.08 16.308C156.061 16.532 156.042 16.7187 156.024 16.868H144.684C144.758 17.6147 144.973 18.268 145.328 18.828C145.701 19.388 146.168 19.8173 146.728 20.116C147.306 20.396 147.922 20.536 148.576 20.536C149.322 20.536 150.022 20.3587 150.676 20.004C151.348 19.6307 151.805 19.1453 152.048 18.548L155.268 19.444C154.913 20.1907 154.4 20.8533 153.728 21.432C153.074 22.0107 152.3 22.468 151.404 22.804C150.508 23.1213 149.518 23.28 148.436 23.28ZM144.6 14.488H152.272C152.197 13.7413 151.982 13.0973 151.628 12.556C151.292 11.996 150.844 11.5667 150.284 11.268C149.724 10.9507 149.098 10.792 148.408 10.792C147.736 10.792 147.12 10.9507 146.56 11.268C146.018 11.5667 145.57 11.996 145.216 12.556C144.88 13.0973 144.674 13.7413 144.6 14.488ZM167.689 11.576C166.551 11.576 165.533 11.8 164.637 12.248C163.741 12.6773 163.097 13.3027 162.705 14.124V23H158.953V8.328H162.397V11.464C162.92 10.456 163.583 9.66267 164.385 9.084C165.188 8.50533 166.037 8.188 166.933 8.132C167.139 8.132 167.297 8.132 167.409 8.132C167.521 8.132 167.615 8.14133 167.689 8.16V11.576Z"
                                fill="#5B2FBD"
                              ></path>
                            </svg>
                          </span>
                          Formester → monday
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Multi-step forms with progress bar</td>
                      <td><span class="fmstr-cmp-mdy-vs__limited">Linear questions only</span></td>
                      <td><span class="fmstr-cmp-mdy-vs__yes">Yes, with branching steps</span></td>
                    </tr>
                    <tr>
                      <td>Conditional logic across pages</td>
                      <td><span class="fmstr-cmp-mdy-vs__limited">Single-question show/hide</span></td>
                      <td><span class="fmstr-cmp-mdy-vs__yes">Full multi-field, multi-page</span></td>
                    </tr>
                    <tr>
                      <td>Custom design (fonts, CSS, custom domain)</td>
                      <td><span class="fmstr-cmp-mdy-vs__limited">monday-branded</span></td>
                      <td><span class="fmstr-cmp-mdy-vs__yes">Full design control, white-label</span></td>
                    </tr>
                    <tr>
                      <td>File upload with size and type controls</td>
                      <td><span class="fmstr-cmp-mdy-vs__limited">Yes, monday's limits</span></td>
                      <td><span class="fmstr-cmp-mdy-vs__yes">Yes, configurable per field</span></td>
                    </tr>
                    <tr>
                      <td>Payments (Stripe, PayPal, Authorize.Net)</td>
                      <td><span class="fmstr-cmp-mdy-vs__no">Not native</span></td>
                      <td>
                        <span class="fmstr-cmp-mdy-vs__yes"
                          >Native, see
                          <a href="https://formester.com/features/product-order-form/">online order form</a></span
                        >
                      </td>
                    </tr>
                    <tr>
                      <td>Signature capture</td>
                      <td><span class="fmstr-cmp-mdy-vs__no">No native field</span></td>
                      <td>
                        <span class="fmstr-cmp-mdy-vs__yes"
                          >Yes, see
                          <a href="https://formester.com/features/electronic-signature/">electronic signature</a></span
                        >
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p class="fmstr-cmp-mdy-vs__takeaway">
                <strong>Takeaway:</strong> Internal team intake, WorkForms is fine. Anything customer-facing, branded,
                or money-handling, Formester sends to monday.
              </p>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-mdy-fm" aria-labelledby="fmstr-cmp-mdy-fm-h2">
            <div class="fmstr-cmp-mdy-fm__container">
              <header class="fmstr-cmp-mdy-fm__header">
                <h2 class="fmstr-cmp-mdy-fm__h2" id="fmstr-cmp-mdy-fm-h2">What the mapping looks like in practice</h2>
                <p class="fmstr-cmp-mdy-fm__sub">Three boards Formester customers set up most often.</p>
              </header>

              <div class="fmstr-cmp-mdy-fm__grid">
                <article class="fmstr-cmp-mdy-fm__card">
                  <span class="fmstr-cmp-mdy-fm__chip">Sales</span>
                  <h3 class="fmstr-cmp-mdy-fm__h3">Sales lead routing</h3>
                  <p class="fmstr-cmp-mdy-fm__row">
                    <strong>Form:</strong> name, email, company, team size, budget, source (hidden UTM).
                  </p>
                  <div class="fmstr-cmp-mdy-fm__board">
                    <div class="fmstr-cmp-mdy-fm__board-name">Board · Inbound Leads</div>
                    <div class="fmstr-cmp-mdy-fm__chips">
                      <span class="fmstr-cmp-mdy-fm__col-chip fmstr-cmp-mdy-fm__col-chip--owner">Person</span>
                      <span class="fmstr-cmp-mdy-fm__col-chip fmstr-cmp-mdy-fm__col-chip--status">Status: New</span>
                      <span class="fmstr-cmp-mdy-fm__col-chip fmstr-cmp-mdy-fm__col-chip--drop">Source</span>
                      <span class="fmstr-cmp-mdy-fm__col-chip fmstr-cmp-mdy-fm__col-chip--num">Budget</span>
                    </div>
                  </div>
                </article>

                <article class="fmstr-cmp-mdy-fm__card">
                  <span class="fmstr-cmp-mdy-fm__chip">Agency</span>
                  <h3 class="fmstr-cmp-mdy-fm__h3">Agency client intake</h3>
                  <p class="fmstr-cmp-mdy-fm__row">
                    <strong>Form:</strong> company, primary contact, project brief, deliverables (multi-select), budget,
                    deadline, brand assets (file upload).
                  </p>
                  <div class="fmstr-cmp-mdy-fm__board">
                    <div class="fmstr-cmp-mdy-fm__board-name">Board · New Engagements</div>
                    <div class="fmstr-cmp-mdy-fm__chips">
                      <span class="fmstr-cmp-mdy-fm__col-chip fmstr-cmp-mdy-fm__col-chip--status"
                        >Status: Briefing</span
                      >
                      <span class="fmstr-cmp-mdy-fm__col-chip fmstr-cmp-mdy-fm__col-chip--date">Deadline</span>
                      <span class="fmstr-cmp-mdy-fm__col-chip fmstr-cmp-mdy-fm__col-chip--file">Brand assets</span>
                      <span class="fmstr-cmp-mdy-fm__col-chip fmstr-cmp-mdy-fm__col-chip--drop">Deliverables</span>
                      <span class="fmstr-cmp-mdy-fm__col-chip fmstr-cmp-mdy-fm__col-chip--owner">Owner</span>
                    </div>
                  </div>
                </article>

                <article class="fmstr-cmp-mdy-fm__card">
                  <span class="fmstr-cmp-mdy-fm__chip">HR</span>
                  <h3 class="fmstr-cmp-mdy-fm__h3">Candidate applications</h3>
                  <p class="fmstr-cmp-mdy-fm__row">
                    <strong>Form:</strong> name, email, role applied for, resume (PDF), portfolio link, years
                    experience.
                  </p>
                  <div class="fmstr-cmp-mdy-fm__board">
                    <div class="fmstr-cmp-mdy-fm__board-name">Board · Pipeline</div>
                    <div class="fmstr-cmp-mdy-fm__chips">
                      <span class="fmstr-cmp-mdy-fm__col-chip fmstr-cmp-mdy-fm__col-chip--status">Status: New</span>
                      <span class="fmstr-cmp-mdy-fm__col-chip fmstr-cmp-mdy-fm__col-chip--file">Resume</span>
                      <span class="fmstr-cmp-mdy-fm__col-chip fmstr-cmp-mdy-fm__col-chip--link">Portfolio</span>
                      <span class="fmstr-cmp-mdy-fm__col-chip fmstr-cmp-mdy-fm__col-chip--num">Years</span>
                      <span class="fmstr-cmp-mdy-fm__col-chip fmstr-cmp-mdy-fm__col-chip--owner">Recruiter</span>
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
          <section class="fmstr-cmp-mdy-faq" aria-labelledby="fmstr-cmp-mdy-faq-h2">
            <div class="fmstr-cmp-mdy-faq__container">
              <header class="fmstr-cmp-mdy-faq__header">
                <h2 class="fmstr-cmp-mdy-faq__h2" id="fmstr-cmp-mdy-faq-h2">Common questions</h2>
              </header>

              <div class="fmstr-cmp-mdy-faq__list">
                <details class="fmstr-cmp-mdy-faq__item">
                  <summary>
                    <h3 class="fmstr-cmp-mdy-faq__h3">Why use the native integration over Zapier or a webhook?</h3>
                  </summary>
                  <div class="fmstr-cmp-mdy-faq__answer">
                    <p>
                      The native integration ships inside Formester. A few clicks, one minute, no per-task fees, no JSON
                      mapping, no middleware to maintain. Zapier costs around $20 to $40 per month for moderate volume
                      and adds a 1-to-15-minute delay on free tiers. A raw webhook is free but you write and maintain
                      the JSON-to-monday field mapping yourself. The native integration does the same job, faster to set
                      up, with no recurring cost or code.
                    </p>
                  </div>
                </details>

                <details class="fmstr-cmp-mdy-faq__item">
                  <summary><h3 class="fmstr-cmp-mdy-faq__h3">Do I need a paid monday plan?</h3></summary>
                  <div class="fmstr-cmp-mdy-faq__answer">
                    <p>
                      monday's free plan caps boards and integrations. Most form-to-board flows need monday's Standard
                      plan ($12/seat) or higher for unlimited boards and integration runs. Check your current limits
                      before connecting. Full monday pricing at
                      <a href="https://monday.com/pricing/">monday.com/pricing</a>.
                    </p>
                  </div>
                </details>

                <details class="fmstr-cmp-mdy-faq__item">
                  <summary><h3 class="fmstr-cmp-mdy-faq__h3">What happens to file uploads?</h3></summary>
                  <div class="fmstr-cmp-mdy-faq__answer">
                    <p>
                      Files attach to the monday File / Files column directly on the item. The recruiter or PM sees the
                      resume, contract, or asset on the item without leaving monday.
                    </p>
                  </div>
                </details>

                <details class="fmstr-cmp-mdy-faq__item">
                  <summary>
                    <h3 class="fmstr-cmp-mdy-faq__h3">Can it update an existing item instead of creating a new one?</h3>
                  </summary>
                  <div class="fmstr-cmp-mdy-faq__answer">
                    <p>
                      Yes, with a unique-identifier field (email, submission ID, or a custom field). Set the mapping to
                      "Update if match found, else create." Useful for re-submissions, edits, and forms behind a
                      logged-in portal.
                    </p>
                  </div>
                </details>

                <details class="fmstr-cmp-mdy-faq__item">
                  <summary>
                    <h3 class="fmstr-cmp-mdy-faq__h3">Will it slow down the form submission for the user?</h3>
                  </summary>
                  <div class="fmstr-cmp-mdy-faq__answer">
                    <p>
                      No. The post-to-monday step runs asynchronously after the respondent sees the thank-you page. A
                      delay or failure on monday's side never blocks the form from submitting on Formester's side.
                    </p>
                  </div>
                </details>

                <details class="fmstr-cmp-mdy-faq__item">
                  <summary><h3 class="fmstr-cmp-mdy-faq__h3">How do I test before going live?</h3></summary>
                  <div class="fmstr-cmp-mdy-faq__answer">
                    <p>
                      Connect to a sandbox board, submit a test response, verify it lands correctly, then point the
                      integration at the live board. Submissions log inside Formester so you can replay any failed send.
                    </p>
                  </div>
                </details>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="raw-html-embed">
          <section class="fmstr-cmp-mdy-cta" aria-labelledby="fmstr-cmp-mdy-cta-h2">
            <div class="fmstr-cmp-mdy-cta__container">
              <span class="fmstr-cmp-mdy-cta__eyebrow">
                <span class="fmstr-cmp-mdy-cta__eyebrow-dot" aria-hidden="true"></span>
                Native monday.com integration
              </span>

              <h2 class="fmstr-cmp-mdy-cta__h2" id="fmstr-cmp-mdy-cta-h2">
                Connect Formester to monday.com in under a minute
              </h2>

              <p class="fmstr-cmp-mdy-cta__sub">
                Native integration inside Formester. No Zapier subscription, no webhook code, no middleware. A few
                clicks and your form is live with monday.
              </p>

              <div class="fmstr-cmp-mdy-cta__ctas">
                <a class="fmstr-cmp-mdy-cta__cta-primary" href="https://app.formester.com/users/sign_up">
                  Start for free
                  <svg
                    class="fmstr-cmp-mdy-cta__cta-arrow"
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                    <polyline points="12 5 19 12 12 19"></polyline>
                  </svg>
                </a>
                <a class="fmstr-cmp-mdy-cta__cta-secondary" href="https://formester.com/integrations/"
                  >See all integrations</a
                >
              </div>

              <p class="fmstr-cmp-mdy-cta__meta">
                A few clicks. No Zapier subscription. No JSON-to-column mapping. No middleware.
              </p>

              <div class="fmstr-cmp-mdy-cta__stats">
                <div class="fmstr-cmp-mdy-cta__stat">
                  <span class="fmstr-cmp-mdy-cta__stat-value">60s</span>
                  <span class="fmstr-cmp-mdy-cta__stat-label">To connect</span>
                </div>
                <div class="fmstr-cmp-mdy-cta__stat">
                  <span class="fmstr-cmp-mdy-cta__stat-value">&lt;1s</span>
                  <span class="fmstr-cmp-mdy-cta__stat-label">Item created</span>
                </div>
                <div class="fmstr-cmp-mdy-cta__stat">
                  <span class="fmstr-cmp-mdy-cta__stat-value">$0</span>
                  <span class="fmstr-cmp-mdy-cta__stat-label">Per-task fees</span>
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
          <section class="fmstr-cmp-testimonials" aria-labelledby="fmstr-cmp-testimonials-h2">
            <div class="fmstr-cmp-testimonials__container">
              <header class="fmstr-cmp-testimonials__header">
                <span class="fmstr-cmp-testimonials__eyebrow">Testimonials</span>
                <h2 class="fmstr-cmp-testimonials__h2" id="fmstr-cmp-testimonials-h2">
                  What teams are saying about Formester
                </h2>
                <p class="fmstr-cmp-testimonials__sub">Real reviews from G2, Trustpilot, and Product Hunt.</p>
                <div class="fmstr-cmp-testimonials__agg" aria-label="Aggregate ratings">
                  <span class="fmstr-cmp-testimonials__agg-item">
                    <span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2">G2</span>
                    <span class="fmstr-cmp-testimonials__agg-rating">4.7</span>
                    <span class="fmstr-cmp-testimonials__agg-src">G2 (11 reviews)</span>
                  </span>
                  <span class="fmstr-cmp-testimonials__agg-divider"></span>
                  <span class="fmstr-cmp-testimonials__agg-item">
                    <span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp">★</span>
                    <span class="fmstr-cmp-testimonials__agg-rating">4.7</span>
                    <span class="fmstr-cmp-testimonials__agg-src">Trustpilot (24 reviews)</span>
                  </span>
                  <span class="fmstr-cmp-testimonials__agg-divider"></span>
                  <span class="fmstr-cmp-testimonials__agg-item">
                    <span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--ph">P</span>
                    <span class="fmstr-cmp-testimonials__agg-rating">5.0</span>
                    <span class="fmstr-cmp-testimonials__agg-src">Product Hunt</span>
                  </span>
                </div>
              </header>
            </div>

            <div class="fmstr-cmp-testimonials__tracks">
              <!-- Row 1: scrolls left -->
              <div class="fmstr-cmp-testimonials__track">
                <div class="fmstr-cmp-testimonials__row">
                  <!-- Karthik B. — G2 -->
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 out of 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester offers a ton of features and my developer loves using it to integrate to various
                      marketing pages. It's quick and easy to create using drag and drop. It allowed me to remove
                      branding unlike Typeform that has branding even in paid plans. Their support is top notch.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--violet">K</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Karthik B.</div>
                        <div class="fmstr-cmp-testimonials__role">Social Media Manager · B2C, SaaS, EdTech</div>
                      </div>
                    </div>
                  </article>

                  <!-- Trustpilot — Apr 21, 2026 -->
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 out of 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester brings together some amazing technology all in one easy to use tool. The AI form builder
                      makes things a breeze to set up and completed 75% of my build and then another 25% tweaking.
                      Combined with the AI agent workflow automation after forms are submitted, it's one amazing
                      package.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--green">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Verified Trustpilot reviewer</div>
                        <div class="fmstr-cmp-testimonials__role">April 2026</div>
                      </div>
                    </div>
                  </article>

                  <!-- Justin C. — G2 -->
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 out of 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Beautiful and easy to use. The templates and the floating button feature with easy-to-use
                      integration with Google Sheet is crazy. I was looking for a simple and beautiful form to put on my
                      website for free.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--blue">J</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Justin C.</div>
                        <div class="fmstr-cmp-testimonials__role">Online Private English Teacher</div>
                      </div>
                    </div>
                  </article>

                  <!-- Trustpilot — Judy, Apr 1, 2026 -->
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 out of 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      We were looking for a new platform for building quizzes for our educational program. This one has
                      not let us down. It has tons of features and is easy to use. The company is super responsive if
                      you have questions or need help with anything.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--orange">J</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Judy</div>
                        <div class="fmstr-cmp-testimonials__role">April 2026</div>
                      </div>
                    </div>
                  </article>

                  <!-- Deepika K. — G2 -->
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="4.5 out of 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester form builder has lots of customisation options. It's very easy to generate online forms.
                      The UI is very attractive and easy to use. No prior experience is required to use it.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--pink">D</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Deepika K.</div>
                        <div class="fmstr-cmp-testimonials__role">Business Development Executive</div>
                      </div>
                    </div>
                  </article>

                  <!-- Duplicate set A for seamless loop -->
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester offers a ton of features and my developer loves using it to integrate to various
                      marketing pages. It's quick and easy to create using drag and drop. It allowed me to remove
                      branding unlike Typeform that has branding even in paid plans. Their support is top notch.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--violet">K</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Karthik B.</div>
                        <div class="fmstr-cmp-testimonials__role">Social Media Manager · B2C, SaaS, EdTech</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester brings together some amazing technology all in one easy to use tool. The AI form builder
                      makes things a breeze to set up and completed 75% of my build and then another 25% tweaking.
                      Combined with the AI agent workflow automation after forms are submitted, it's one amazing
                      package.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--green">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Verified Trustpilot reviewer</div>
                        <div class="fmstr-cmp-testimonials__role">April 2026</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Beautiful and easy to use. The templates and the floating button feature with easy-to-use
                      integration with Google Sheet is crazy. I was looking for a simple and beautiful form to put on my
                      website for free.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--blue">J</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Justin C.</div>
                        <div class="fmstr-cmp-testimonials__role">Online Private English Teacher</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      We were looking for a new platform for building quizzes for our educational program. This one has
                      not let us down. It has tons of features and is easy to use. The company is super responsive if
                      you have questions or need help with anything.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--orange">J</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Judy</div>
                        <div class="fmstr-cmp-testimonials__role">April 2026</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester form builder has lots of customisation options. It's very easy to generate online forms.
                      The UI is very attractive and easy to use. No prior experience is required to use it.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--pink">D</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Deepika K.</div>
                        <div class="fmstr-cmp-testimonials__role">Business Development Executive</div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>

              <!-- Row 2: scrolls right -->
              <div class="fmstr-cmp-testimonials__track">
                <div class="fmstr-cmp-testimonials__row fmstr-cmp-testimonials__row--reverse">
                  <!-- Trustpilot — Feb 5, 2026 -->
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 out of 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester is an incredibly professional company. They are very helpful, they help solve any
                      problems quickly. At my request, features were enabled and changed in a short time, so I was able
                      to completely customize my Quote Form to my needs.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--violet">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Verified Trustpilot reviewer</div>
                        <div class="fmstr-cmp-testimonials__role">February 2026</div>
                      </div>
                    </div>
                  </article>

                  <!-- Guibril D. — G2 -->
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="4.5 out of 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester solves the problem of complicated data collection by providing a quick tool to create
                      customized and automated forms. Ultra-fast form creation thanks to drag and drop.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--green">G</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Guibril D.</div>
                        <div class="fmstr-cmp-testimonials__role">Engineer · Renewables &amp; Environment</div>
                      </div>
                    </div>
                  </article>

                  <!-- Joo, Banghyun — Product Hunt -->
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 out of 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--ph"
                          >P</span
                        >Product Hunt</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Great form and always good support. Easy to set up, easy to share, and the team behind it actually
                      responds when you need something.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--blue">B</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Banghyun Joo</div>
                        <div class="fmstr-cmp-testimonials__role">Dunoit</div>
                      </div>
                    </div>
                  </article>

                  <!-- Aashika S. — G2 -->
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="4.5 out of 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      We are able to easily build so many forms for our daily business work. These are easy for sharing
                      too with our clients at one time instantly. There is also a feature for identifying if there is
                      any spam in the form filling process.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--orange">A</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Aashika S.</div>
                        <div class="fmstr-cmp-testimonials__role">Manager</div>
                      </div>
                    </div>
                  </article>

                  <!-- Trustpilot — Jan 28 -->
                  <article class="fmstr-cmp-testimonials__card">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars" aria-label="5 out of 5">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon>
                        </svg>
                      </span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Great support and the price-performance ratio is good. The team is quick to reply and the product
                      does exactly what it promises.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--pink">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Verified Trustpilot reviewer</div>
                        <div class="fmstr-cmp-testimonials__role">January 2026</div>
                      </div>
                    </div>
                  </article>

                  <!-- Duplicate set B for seamless loop -->
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester is an incredibly professional company. They are very helpful, they help solve any
                      problems quickly. At my request, features were enabled and changed in a short time, so I was able
                      to completely customize my Quote Form to my needs.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--violet">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Verified Trustpilot reviewer</div>
                        <div class="fmstr-cmp-testimonials__role">February 2026</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Formester solves the problem of complicated data collection by providing a quick tool to create
                      customized and automated forms. Ultra-fast form creation thanks to drag and drop.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--green">G</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Guibril D.</div>
                        <div class="fmstr-cmp-testimonials__role">Engineer · Renewables &amp; Environment</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--ph"
                          >P</span
                        >Product Hunt</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Great form and always good support. Easy to set up, easy to share, and the team behind it actually
                      responds when you need something.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--blue">B</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Banghyun Joo</div>
                        <div class="fmstr-cmp-testimonials__role">Dunoit</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--g2"
                          >G2</span
                        >G2</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      We are able to easily build so many forms for our daily business work. These are easy for sharing
                      too with our clients at one time instantly. There is also a feature for identifying if there is
                      any spam in the form filling process.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--orange">A</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Aashika S.</div>
                        <div class="fmstr-cmp-testimonials__role">Manager</div>
                      </div>
                    </div>
                  </article>
                  <article class="fmstr-cmp-testimonials__card" aria-hidden="true">
                    <div class="fmstr-cmp-testimonials__card-top">
                      <span class="fmstr-cmp-testimonials__stars"
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                        ><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                          <polygon
                            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26"
                          ></polygon></svg
                      ></span>
                      <span class="fmstr-cmp-testimonials__source"
                        ><span class="fmstr-cmp-testimonials__source-logo fmstr-cmp-testimonials__source-logo--tp"
                          >★</span
                        >Trustpilot</span
                      >
                    </div>
                    <p class="fmstr-cmp-testimonials__quote">
                      Great support and the price-performance ratio is good. The team is quick to reply and the product
                      does exactly what it promises.
                    </p>
                    <div class="fmstr-cmp-testimonials__foot">
                      <span class="fmstr-cmp-testimonials__avatar fmstr-cmp-testimonials__avatar--pink">V</span>
                      <div>
                        <div class="fmstr-cmp-testimonials__name">Verified Trustpilot reviewer</div>
                        <div class="fmstr-cmp-testimonials__role">January 2026</div>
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
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const c1_title = []
const c1_logos = []

useHead({
  title: ' monday.com Integration: Send Form Submissions to Your Boards',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/integrations/monday/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-01T05:22:36.001Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Connect Formester to monday.com with the native integration. A few clicks, one minute, and every form submission becomes a new item on the right board with fields mapped to columns and files attached. No Zapier, no webhook code.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: ' monday.com Integration: Send Form Submissions to Your Boards',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/integrations/monday/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: ' monday.com Integration: Send Form Submissions to Your Boards',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Connect Formester to monday.com with the native integration. A few clicks, one minute, and every form submission becomes a new item on the right board with fields mapped to columns and files attached. No Zapier, no webhook code.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formester Logo',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/integrations/monday/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: ' monday.com Integration: Send Form Submissions to Your Boards',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Connect Formester to monday.com with the native integration. A few clicks, one minute, and every form submission becomes a new item on the right board with fields mapped to columns and files attached. No Zapier, no webhook code.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Formester Logo',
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
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [],
    },
  ],
})
</script>

<style scoped>
/* host-link-override */
.fmstr-cmp-mdy-hero a {
  text-decoration: none !important;
}

.fmstr-cmp-mdy-hero {
  --c-bg: #ffffff;
  --c-soft: #f9fafb;
  --c-tint: #f7f3ff;
  --c-edge: #e4d7ff;
  --c-fg-1: #101828;
  --c-fg-2: #475467;
  --c-fg-3: #697586;
  --c-violet-500: #7f56d9;
  --c-violet-600: #6941c6;
  --c-violet-700: #5b34b1;
  --c-green-500: #12b76a;
  --c-mdy-red: #ff3d57;
  --c-mdy-yellow: #ffcb00;
  --c-mdy-green: #00ca72;
  --c-border: #eaecf0;
  --c-shadow-sm: 0 1px 3px rgba(16, 24, 40, 0.06), 0 1px 2px rgba(16, 24, 40, 0.04);
  --c-shadow-md: 0 8px 24px rgba(16, 24, 40, 0.08);
  --c-shadow-lg: 0 20px 50px rgba(16, 24, 40, 0.12);

  position: relative;
  background: linear-gradient(180deg, #ffffff 0%, #fbfaff 60%, #f7f3ff 100%);
  padding: 96px 24px 80px;
  font-family: inherit;
  overflow-x: hidden;
  color: var(--c-fg-1);
}
.fmstr-cmp-mdy-hero *,
.fmstr-cmp-mdy-hero *::before,
.fmstr-cmp-mdy-hero *::after {
  box-sizing: border-box;
}
.fmstr-cmp-mdy-hero > *,
.fmstr-cmp-mdy-hero > * > * {
  min-width: 0;
}

.fmstr-cmp-mdy-hero__container {
  max-width: 1180px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  gap: 56px;
  align-items: center;
  position: relative;
  z-index: 1;
}

.fmstr-cmp-mdy-hero__copy {
  max-width: 560px;
}

.fmstr-cmp-mdy-hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px 6px 8px;
  margin-bottom: 24px;
  background: #ffffff;
  border: 1px solid var(--c-edge);
  border-radius: 9999px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--c-violet-700);
  box-shadow: var(--c-shadow-sm);
}
.fmstr-cmp-mdy-hero__badge-dot {
  width: 18px;
  height: 18px;
  border-radius: 9999px;
  background: var(--c-violet-500);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.fmstr-cmp-mdy-hero__h1 {
  margin: 0 0 18px;
  font-size: clamp(36px, 5vw, 56px);
  line-height: 1.05;
  letter-spacing: -0.025em;
  font-weight: 700;
  color: var(--c-fg-1);
}

.fmstr-cmp-mdy-hero__sub {
  margin: 0 0 32px;
  font-size: 18px;
  line-height: 1.6;
  color: var(--c-fg-2);
}

.fmstr-cmp-mdy-hero__ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 24px;
}
.fmstr-cmp-mdy-hero a.fmstr-cmp-mdy-hero__cta-primary,
.fmstr-cmp-mdy-hero a.fmstr-cmp-mdy-hero__cta-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 22px;
  border-radius: 9999px;
  font-size: 15.5px;
  font-weight: 600;
  line-height: 1;
  min-height: 48px;
  transition:
    background 0.2s,
    color 0.2s,
    border-color 0.2s,
    transform 0.2s,
    box-shadow 0.2s;
}
.fmstr-cmp-mdy-hero a.fmstr-cmp-mdy-hero__cta-primary {
  background: var(--c-violet-500) !important;
  color: #ffffff !important;
  border: 1px solid var(--c-violet-500);
  box-shadow: 0 6px 16px rgba(127, 86, 217, 0.28);
}
.fmstr-cmp-mdy-hero a.fmstr-cmp-mdy-hero__cta-primary:hover {
  background: var(--c-violet-600) !important;
  border-color: var(--c-violet-600);
  transform: translateY(-1px);
  box-shadow: 0 10px 22px rgba(127, 86, 217, 0.34);
}
.fmstr-cmp-mdy-hero a.fmstr-cmp-mdy-hero__cta-secondary {
  background: #ffffff !important;
  color: var(--c-fg-1) !important;
  border: 1px solid var(--c-border);
}
.fmstr-cmp-mdy-hero a.fmstr-cmp-mdy-hero__cta-secondary:hover {
  border-color: var(--c-edge);
  background: var(--c-soft) !important;
}

.fmstr-cmp-mdy-hero__trust {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 13.5px;
  color: var(--c-fg-3);
}
.fmstr-cmp-mdy-hero__trust-dot {
  width: 6px;
  height: 6px;
  border-radius: 9999px;
  background: var(--c-green-500);
  flex-shrink: 0;
}

/* MOCKUP */
.fmstr-cmp-mdy-hero__visual {
  position: relative;
  max-width: 100%;
}
.fmstr-cmp-mdy-hero__panel {
  background: #ffffff;
  border: 1px solid var(--c-border);
  border-radius: 18px;
  box-shadow: var(--c-shadow-lg);
  overflow: hidden;
  position: relative;
}
.fmstr-cmp-mdy-hero__panel-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: #f9fafb;
  border-bottom: 1px solid var(--c-border);
  font-size: 12px;
  font-weight: 600;
  color: var(--c-fg-2);
}
.fmstr-cmp-mdy-hero__panel-dot {
  width: 9px;
  height: 9px;
  border-radius: 9999px;
  background: #d0d5dd;
  flex-shrink: 0;
}
.fmstr-cmp-mdy-hero__panel-title {
  margin-left: 8px;
}

.fmstr-cmp-mdy-hero__pipe {
  display: grid;
  grid-template-columns: 1fr 56px 1fr;
  gap: 0;
  align-items: stretch;
  padding: 28px 20px;
}
.fmstr-cmp-mdy-hero__tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  padding: 18px 12px;
  border: 1px solid var(--c-border);
  border-radius: 12px;
  background: #ffffff;
}
.fmstr-cmp-mdy-hero__tile-logo {
  height: 40px;
  padding: 0 14px;
  border-radius: 10px;
  background: #ffffff;
  border: 1px solid var(--c-border);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.fmstr-cmp-mdy-hero__tile-logo svg,
.fmstr-cmp-mdy-hero__tile-logo img {
  display: block;
  height: 18px;
  width: auto;
}
.fmstr-cmp-mdy-hero__tile-name {
  font-size: 13px;
  font-weight: 700;
  color: var(--c-fg-1);
}
.fmstr-cmp-mdy-hero__tile-status {
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #027a48;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.fmstr-cmp-mdy-hero__tile-status-dot {
  width: 6px;
  height: 6px;
  border-radius: 9999px;
  background: var(--c-green-500);
  box-shadow: 0 0 0 0 rgba(18, 183, 106, 0.5);
  animation: fmstr-cmp-mdy-hero-pulse 1.8s ease-out infinite;
}
@keyframes fmstr-cmp-mdy-hero-pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(18, 183, 106, 0.55);
  }
  70% {
    box-shadow: 0 0 0 8px rgba(18, 183, 106, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(18, 183, 106, 0);
  }
}

.fmstr-cmp-mdy-hero__arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}
.fmstr-cmp-mdy-hero__arrow-line {
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 2px;
  background: repeating-linear-gradient(
    to right,
    var(--c-violet-500) 0,
    var(--c-violet-500) 6px,
    transparent 6px,
    transparent 11px
  );
  transform: translateY(-50%);
}
.fmstr-cmp-mdy-hero__arrow-tip {
  position: relative;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--c-violet-500), var(--c-violet-700));
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 6px 14px rgba(127, 86, 217, 0.32);
  z-index: 1;
}

/* monday board mockup */
.fmstr-cmp-mdy-hero__board {
  padding: 0 20px 20px;
  border-top: 1px dashed var(--c-border);
  padding-top: 16px;
  margin-top: -4px;
}
.fmstr-cmp-mdy-hero__board-header {
  display: grid;
  grid-template-columns: 14px 1fr 70px 70px;
  gap: 10px;
  align-items: center;
  padding: 4px 10px;
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--c-fg-3);
  margin-bottom: 4px;
}
.fmstr-cmp-mdy-hero__board-row {
  display: grid;
  grid-template-columns: 14px 1fr 70px 70px;
  gap: 10px;
  align-items: center;
  padding: 8px 10px;
  background: #f9fafb;
  border-radius: 8px;
  font-size: 12px;
  margin-bottom: 4px;
}
.fmstr-cmp-mdy-hero__board-stripe {
  width: 4px;
  height: 18px;
  border-radius: 2px;
}
.fmstr-cmp-mdy-hero__board-stripe--new {
  background: var(--c-mdy-green);
}
.fmstr-cmp-mdy-hero__board-stripe--work {
  background: var(--c-mdy-yellow);
}
.fmstr-cmp-mdy-hero__board-stripe--hot {
  background: var(--c-mdy-red);
}
.fmstr-cmp-mdy-hero__board-item {
  color: var(--c-fg-1);
  font-weight: 600;
}
.fmstr-cmp-mdy-hero__board-status {
  padding: 3px 8px;
  border-radius: 4px;
  color: #ffffff;
  font-size: 10.5px;
  font-weight: 700;
  text-align: center;
}
.fmstr-cmp-mdy-hero__board-status--new {
  background: var(--c-mdy-green);
}
.fmstr-cmp-mdy-hero__board-status--work {
  background: var(--c-mdy-yellow);
  color: #5d4400;
}
.fmstr-cmp-mdy-hero__board-status--hot {
  background: var(--c-mdy-red);
}
.fmstr-cmp-mdy-hero__board-owner {
  font-size: 10.5px;
  color: var(--c-fg-3);
  text-align: right;
}

.fmstr-cmp-mdy-hero__timer {
  position: absolute;
  right: -14px;
  bottom: -22px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  background: #ffffff;
  border: 1px solid var(--c-edge);
  border-radius: 9999px;
  font-size: 12.5px;
  font-weight: 600;
  color: var(--c-violet-700);
  box-shadow: var(--c-shadow-md);
}
.fmstr-cmp-mdy-hero__timer-num {
  font-variant-numeric: tabular-nums;
  color: var(--c-fg-1);
  font-weight: 700;
}

@media (max-width: 980px) {
  .fmstr-cmp-mdy-hero__container {
    grid-template-columns: 1fr;
    gap: 48px;
  }
  .fmstr-cmp-mdy-hero__copy {
    max-width: 100%;
  }
  .fmstr-cmp-mdy-hero__timer {
    right: 8px;
    bottom: -18px;
  }
}
@media (max-width: 760px) {
  .fmstr-cmp-mdy-hero {
    padding: 72px 16px 64px;
  }
  .fmstr-cmp-mdy-hero__ctas {
    flex-direction: column;
    align-items: stretch;
  }
  .fmstr-cmp-mdy-hero a.fmstr-cmp-mdy-hero__cta-primary,
  .fmstr-cmp-mdy-hero a.fmstr-cmp-mdy-hero__cta-secondary {
    justify-content: center;
  }
  .fmstr-cmp-mdy-hero__timer {
    position: static;
    margin-top: 18px;
  }
  .fmstr-cmp-mdy-hero__pipe {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .fmstr-cmp-mdy-hero__arrow {
    display: none;
  }
}

/* host-link-override */
.fmstr-cmp-mdy-syncs a {
  color: var(--c-violet-600) !important;
  text-decoration: none !important;
}
.fmstr-cmp-mdy-syncs a:hover {
  text-decoration: underline !important;
}

.fmstr-cmp-mdy-syncs {
  --c-bg: #ffffff;
  --c-soft: #f9fafb;
  --c-tint: #f7f3ff;
  --c-edge: #e4d7ff;
  --c-fg-1: #101828;
  --c-fg-2: #475467;
  --c-fg-3: #697586;
  --c-violet-500: #7f56d9;
  --c-violet-600: #6941c6;
  --c-violet-700: #5b34b1;
  --c-border: #eaecf0;
  --c-shadow-sm: 0 1px 3px rgba(16, 24, 40, 0.05);
  --c-shadow-md: 0 4px 20px rgba(16, 24, 40, 0.06);

  background: var(--c-bg);
  padding: 88px 24px;
  font-family: inherit;
  overflow-x: hidden;
  color: var(--c-fg-1);
}
.fmstr-cmp-mdy-syncs *,
.fmstr-cmp-mdy-syncs *::before,
.fmstr-cmp-mdy-syncs *::after {
  box-sizing: border-box;
}
.fmstr-cmp-mdy-syncs > *,
.fmstr-cmp-mdy-syncs > * > * {
  min-width: 0;
}

.fmstr-cmp-mdy-syncs__container {
  max-width: 1180px;
  margin: 0 auto;
}

.fmstr-cmp-mdy-syncs__header {
  max-width: 820px;
  margin: 0 auto 48px;
  text-align: center;
}
.fmstr-cmp-mdy-syncs__h2 {
  margin: 0 0 14px;
  font-size: clamp(28px, 3.6vw, 42px);
  line-height: 1.12;
  letter-spacing: -0.02em;
  font-weight: 700;
  color: var(--c-fg-1);
}
.fmstr-cmp-mdy-syncs__sub {
  margin: 0;
  font-size: 17px;
  line-height: 1.6;
  color: var(--c-fg-2);
}

.fmstr-cmp-mdy-syncs__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  position: relative;
}

.fmstr-cmp-mdy-syncs__card {
  background: #ffffff;
  border: 1px solid var(--c-border);
  border-radius: 16px;
  box-shadow: var(--c-shadow-sm);
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  position: relative;
  z-index: 1;
}

.fmstr-cmp-mdy-syncs__card-head {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--c-border);
}
.fmstr-cmp-mdy-syncs__logo {
  height: 36px;
  padding: 0 14px;
  border-radius: 10px;
  background: #ffffff;
  border: 1px solid var(--c-border);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.fmstr-cmp-mdy-syncs__logo svg,
.fmstr-cmp-mdy-syncs__logo img {
  display: block;
  height: 18px;
  width: auto;
}
.fmstr-cmp-mdy-syncs__h3 {
  margin: 0;
  font-size: 18px;
  line-height: 1.3;
  font-weight: 700;
  color: var(--c-fg-1);
}

.fmstr-cmp-mdy-syncs__list {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.fmstr-cmp-mdy-syncs__item {
  display: grid;
  grid-template-columns: 20px 1fr;
  gap: 10px;
  align-items: start;
  font-size: 14.5px;
  line-height: 1.55;
  color: var(--c-fg-2);
}
.fmstr-cmp-mdy-syncs__item-icon {
  margin-top: 2px;
  color: var(--c-violet-600);
  flex-shrink: 0;
}
.fmstr-cmp-mdy-syncs__item-label {
  color: var(--c-fg-1);
  font-weight: 600;
}

.fmstr-cmp-mdy-syncs__arrow {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--c-violet-500), var(--c-violet-700));
  color: #ffffff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 10px 24px rgba(127, 86, 217, 0.28);
  z-index: 2;
}

.fmstr-cmp-mdy-syncs__caveat {
  margin: 28px auto 0;
  max-width: 820px;
  padding: 16px 22px;
  background: var(--c-tint);
  border: 1px solid var(--c-edge);
  border-radius: 12px;
  font-size: 14.5px;
  line-height: 1.6;
  color: var(--c-fg-2);
  text-align: center;
}

@media (max-width: 880px) {
  .fmstr-cmp-mdy-syncs__grid {
    grid-template-columns: 1fr;
    gap: 16px;
  }
  .fmstr-cmp-mdy-syncs__arrow {
    top: auto;
    left: 50%;
    transform: translate(-50%, -50%) rotate(90deg);
    position: relative;
    margin: -8px auto;
  }
}
@media (max-width: 640px) {
  .fmstr-cmp-mdy-syncs {
    padding: 64px 16px;
  }
  .fmstr-cmp-mdy-syncs__card {
    padding: 22px;
  }
}

/* host-link-override */
.fmstr-cmp-mdy-set a {
  text-decoration: none !important;
}

.fmstr-cmp-mdy-set {
  --c-bg: #ffffff;
  --c-soft: #f9fafb;
  --c-tint: #f7f3ff;
  --c-edge: #e4d7ff;
  --c-fg-1: #101828;
  --c-fg-2: #475467;
  --c-fg-3: #697586;
  --c-violet-500: #7f56d9;
  --c-violet-600: #6941c6;
  --c-violet-700: #5b34b1;
  --c-green-500: #12b76a;
  --c-mdy-green: #00ca72;
  --c-border: #eaecf0;
  --c-shadow-sm: 0 1px 3px rgba(16, 24, 40, 0.05), 0 1px 2px rgba(16, 24, 40, 0.03);
  --c-shadow-md: 0 4px 20px rgba(16, 24, 40, 0.06);

  background: var(--c-soft);
  padding: 88px 24px;
  font-family: inherit;
  overflow-x: hidden;
  color: var(--c-fg-1);
}
.fmstr-cmp-mdy-set *,
.fmstr-cmp-mdy-set *::before,
.fmstr-cmp-mdy-set *::after {
  box-sizing: border-box;
}
.fmstr-cmp-mdy-set > *,
.fmstr-cmp-mdy-set > * > * {
  min-width: 0;
}

.fmstr-cmp-mdy-set__container {
  max-width: 1180px;
  margin: 0 auto;
}

.fmstr-cmp-mdy-set__header {
  max-width: 760px;
  margin: 0 auto 48px;
  text-align: center;
}
.fmstr-cmp-mdy-set__h2 {
  margin: 0 0 14px;
  font-size: clamp(28px, 3.6vw, 42px);
  line-height: 1.12;
  letter-spacing: -0.02em;
  font-weight: 700;
  color: var(--c-fg-1);
}
.fmstr-cmp-mdy-set__sub {
  margin: 0;
  font-size: 17px;
  line-height: 1.6;
  color: var(--c-fg-2);
}

.fmstr-cmp-mdy-set__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.fmstr-cmp-mdy-set__card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 28px;
  background: #ffffff;
  border: 1px solid var(--c-border);
  border-radius: 16px;
  box-shadow: var(--c-shadow-sm);
}

.fmstr-cmp-mdy-set__num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--c-violet-500), var(--c-violet-700));
  color: #ffffff;
  font-weight: 700;
  font-size: 15px;
  flex-shrink: 0;
}

.fmstr-cmp-mdy-set__h3 {
  margin: 0;
  font-size: 18px;
  line-height: 1.3;
  font-weight: 700;
  color: var(--c-fg-1);
}
.fmstr-cmp-mdy-set__body {
  margin: 0;
  font-size: 15px;
  line-height: 1.65;
  color: var(--c-fg-2);
}

.fmstr-cmp-mdy-set__visual {
  margin-top: auto;
  padding: 14px;
  background: var(--c-soft);
  border: 1px solid var(--c-border);
  border-radius: 10px;
  font-size: 12.5px;
}

/* Step 1: integration row */
.fmstr-cmp-mdy-set__int-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  background: #ffffff;
  border: 1px solid var(--c-border);
  border-radius: 8px;
}
.fmstr-cmp-mdy-set__int-row + .fmstr-cmp-mdy-set__int-row {
  margin-top: 6px;
}
.fmstr-cmp-mdy-set__int-logo {
  height: 28px;
  padding: 0 8px;
  border-radius: 6px;
  background: #ffffff;
  border: 1px solid var(--c-border);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.fmstr-cmp-mdy-set__int-logo svg,
.fmstr-cmp-mdy-set__int-logo img {
  display: block;
  height: 14px;
  width: auto;
}
.fmstr-cmp-mdy-set__int-name {
  font-size: 12.5px;
  color: var(--c-fg-1);
  font-weight: 500;
  flex: 1;
}
.fmstr-cmp-mdy-set__int-btn {
  padding: 4px 10px;
  background: var(--c-violet-500);
  color: #ffffff;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 600;
}
.fmstr-cmp-mdy-set__int-btn--done {
  background: #ecfdf3;
  color: #027a48;
}

/* Step 2: field mapping */
.fmstr-cmp-mdy-set__map {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.fmstr-cmp-mdy-set__map-row {
  display: grid;
  grid-template-columns: 1fr 18px 1fr;
  gap: 8px;
  align-items: center;
  font-size: 11.5px;
}
.fmstr-cmp-mdy-set__map-from {
  padding: 6px 8px;
  background: var(--c-tint);
  border-radius: 6px;
  color: var(--c-violet-700);
  font-weight: 600;
}
.fmstr-cmp-mdy-set__map-arrow {
  text-align: center;
  color: var(--c-violet-500);
  font-weight: 700;
}
.fmstr-cmp-mdy-set__map-to {
  padding: 6px 8px;
  border-radius: 6px;
  font-weight: 600;
  color: #ffffff;
}
.fmstr-cmp-mdy-set__map-to--status {
  background: var(--c-mdy-green);
}
.fmstr-cmp-mdy-set__map-to--text {
  background: #2c3e50;
}
.fmstr-cmp-mdy-set__map-to--number {
  background: #007eb5;
}
.fmstr-cmp-mdy-set__map-to--file {
  background: #ab47bc;
}

/* Step 3: confirmation */
.fmstr-cmp-mdy-set__confirm {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  background: #ecfdf3;
  border: 1px solid #abefc6;
  border-radius: 8px;
  font-size: 12px;
  color: #027a48;
  font-weight: 600;
}
.fmstr-cmp-mdy-set__confirm-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  margin-top: 6px;
  background: #ffffff;
  border: 1px solid var(--c-border);
  border-radius: 8px;
  font-size: 12px;
  color: var(--c-fg-1);
}
.fmstr-cmp-mdy-set__confirm-stripe {
  width: 4px;
  height: 18px;
  border-radius: 2px;
  background: var(--c-mdy-green);
}
.fmstr-cmp-mdy-set__confirm-name {
  font-weight: 600;
  flex: 1;
}
.fmstr-cmp-mdy-set__confirm-status {
  padding: 2px 7px;
  background: var(--c-mdy-green);
  color: #ffffff;
  border-radius: 4px;
  font-size: 10.5px;
  font-weight: 700;
}

.fmstr-cmp-mdy-set__cta-row {
  margin-top: 40px;
  text-align: center;
}
.fmstr-cmp-mdy-set a.fmstr-cmp-mdy-set__cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 14px 22px;
  background: var(--c-violet-500) !important;
  color: #ffffff !important;
  border-radius: 9999px;
  font-size: 15.5px;
  font-weight: 600;
  box-shadow: 0 6px 16px rgba(127, 86, 217, 0.28);
}
.fmstr-cmp-mdy-set a.fmstr-cmp-mdy-set__cta:hover {
  background: var(--c-violet-600) !important;
}

.fmstr-cmp-mdy-set__fallback {
  margin: 24px auto 0;
  max-width: 720px;
  padding: 14px 18px;
  background: #ffffff;
  border: 1px dashed var(--c-border);
  border-radius: 10px;
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--c-fg-3);
  text-align: center;
}

@media (max-width: 1000px) {
  .fmstr-cmp-mdy-set__grid {
    grid-template-columns: 1fr;
    max-width: 520px;
    margin: 0 auto;
  }
}
@media (max-width: 640px) {
  .fmstr-cmp-mdy-set {
    padding: 64px 16px;
  }
  .fmstr-cmp-mdy-set__card {
    padding: 22px;
  }
}

/* host-link-override */
.fmstr-cmp-mdy-vs a {
  color: var(--c-violet-600) !important;
  text-decoration: none !important;
}
.fmstr-cmp-mdy-vs a:hover {
  text-decoration: underline !important;
}

.fmstr-cmp-mdy-vs {
  --c-bg: #ffffff;
  --c-soft: #f9fafb;
  --c-tint: #f7f3ff;
  --c-edge: #e4d7ff;
  --c-fg-1: #101828;
  --c-fg-2: #475467;
  --c-fg-3: #697586;
  --c-violet-500: #7f56d9;
  --c-violet-600: #6941c6;
  --c-violet-700: #5b34b1;
  --c-border: #eaecf0;
  --c-shadow-sm: 0 1px 3px rgba(16, 24, 40, 0.05);

  background: var(--c-bg);
  padding: 88px 24px;
  font-family: inherit;
  overflow-x: hidden;
  color: var(--c-fg-1);
}
.fmstr-cmp-mdy-vs *,
.fmstr-cmp-mdy-vs *::before,
.fmstr-cmp-mdy-vs *::after {
  box-sizing: border-box;
}
.fmstr-cmp-mdy-vs > *,
.fmstr-cmp-mdy-vs > * > * {
  min-width: 0;
}

.fmstr-cmp-mdy-vs__container {
  max-width: 1100px;
  margin: 0 auto;
}

.fmstr-cmp-mdy-vs__header {
  max-width: 760px;
  margin: 0 auto 48px;
  text-align: center;
}
.fmstr-cmp-mdy-vs__h2 {
  margin: 0 0 14px;
  font-size: clamp(28px, 3.6vw, 42px);
  line-height: 1.12;
  letter-spacing: -0.02em;
  font-weight: 700;
  color: var(--c-fg-1);
}
.fmstr-cmp-mdy-vs__sub {
  margin: 0;
  font-size: 17px;
  line-height: 1.6;
  color: var(--c-fg-2);
}

.fmstr-cmp-mdy-vs__table-wrap {
  border: 1px solid var(--c-border);
  border-radius: 16px;
  overflow: hidden;
  box-shadow: var(--c-shadow-sm);
  background: #ffffff;
}
.fmstr-cmp-mdy-vs__table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14.5px;
}
.fmstr-cmp-mdy-vs__table thead th {
  padding: 18px 20px;
  text-align: left;
  font-weight: 700;
  font-size: 13.5px;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--c-fg-3);
  background: var(--c-soft);
  border-bottom: 1px solid var(--c-border);
}
.fmstr-cmp-mdy-vs__table thead th:nth-child(2),
.fmstr-cmp-mdy-vs__table thead th:nth-child(3) {
  text-align: center;
}

.fmstr-cmp-mdy-vs__col-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.fmstr-cmp-mdy-vs__col-logo {
  height: 30px;
  padding: 0 10px;
  border-radius: 6px;
  background: #ffffff;
  border: 1px solid var(--c-border);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.fmstr-cmp-mdy-vs__col-logo svg,
.fmstr-cmp-mdy-vs__col-logo img {
  display: block;
  height: 16px;
  width: auto;
}

.fmstr-cmp-mdy-vs__table tbody tr {
  border-bottom: 1px solid var(--c-border);
}
.fmstr-cmp-mdy-vs__table tbody tr:last-child {
  border-bottom: none;
}
.fmstr-cmp-mdy-vs__table tbody td {
  padding: 14px 20px;
  vertical-align: middle;
  color: var(--c-fg-2);
}
.fmstr-cmp-mdy-vs__table tbody td:first-child {
  color: var(--c-fg-1);
  font-weight: 600;
}
.fmstr-cmp-mdy-vs__table tbody td:nth-child(2),
.fmstr-cmp-mdy-vs__table tbody td:nth-child(3) {
  text-align: center;
}

.fmstr-cmp-mdy-vs__yes {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #027a48;
  font-weight: 600;
  font-size: 13.5px;
}
.fmstr-cmp-mdy-vs__limited {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #b54708;
  font-weight: 600;
  font-size: 13.5px;
}
.fmstr-cmp-mdy-vs__no {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #b42318;
  font-weight: 600;
  font-size: 13.5px;
}

.fmstr-cmp-mdy-vs__takeaway {
  margin: 28px auto 0;
  max-width: 820px;
  padding: 18px 22px;
  background: var(--c-tint);
  border: 1px solid var(--c-edge);
  border-radius: 12px;
  font-size: 15px;
  line-height: 1.6;
  color: var(--c-fg-2);
  text-align: center;
}
.fmstr-cmp-mdy-vs__takeaway strong {
  color: var(--c-violet-700);
  font-weight: 600;
}

@media (max-width: 760px) {
  .fmstr-cmp-mdy-vs {
    padding: 64px 16px;
  }
  .fmstr-cmp-mdy-vs__table thead th,
  .fmstr-cmp-mdy-vs__table tbody td {
    padding: 12px 12px;
    font-size: 13px;
  }
  .fmstr-cmp-mdy-vs__col-brand {
    gap: 6px;
  }
  .fmstr-cmp-mdy-vs__col-logo {
    height: 24px;
    padding: 0 6px;
  }
  .fmstr-cmp-mdy-vs__col-logo svg,
  .fmstr-cmp-mdy-vs__col-logo img {
    height: 14px;
  }
  .fmstr-cmp-mdy-vs__yes,
  .fmstr-cmp-mdy-vs__limited,
  .fmstr-cmp-mdy-vs__no {
    font-size: 12.5px;
  }
}

/* host-link-override */
.fmstr-cmp-mdy-fm a {
  text-decoration: none !important;
}

.fmstr-cmp-mdy-fm {
  --c-bg: #ffffff;
  --c-soft: #f9fafb;
  --c-tint: #f7f3ff;
  --c-edge: #e4d7ff;
  --c-fg-1: #101828;
  --c-fg-2: #475467;
  --c-fg-3: #697586;
  --c-violet-500: #7f56d9;
  --c-violet-600: #6941c6;
  --c-violet-700: #5b34b1;
  --c-mdy-green: #00ca72;
  --c-mdy-yellow: #ffcb00;
  --c-mdy-red: #ff3d57;
  --c-border: #eaecf0;
  --c-shadow-sm: 0 1px 3px rgba(16, 24, 40, 0.05), 0 1px 2px rgba(16, 24, 40, 0.03);

  background: var(--c-bg);
  padding: 88px 24px;
  font-family: inherit;
  overflow-x: hidden;
  color: var(--c-fg-1);
}
.fmstr-cmp-mdy-fm *,
.fmstr-cmp-mdy-fm *::before,
.fmstr-cmp-mdy-fm *::after {
  box-sizing: border-box;
}
.fmstr-cmp-mdy-fm > *,
.fmstr-cmp-mdy-fm > * > * {
  min-width: 0;
}

.fmstr-cmp-mdy-fm__container {
  max-width: 1180px;
  margin: 0 auto;
}

.fmstr-cmp-mdy-fm__header {
  max-width: 760px;
  margin: 0 auto 48px;
  text-align: center;
}
.fmstr-cmp-mdy-fm__h2 {
  margin: 0 0 14px;
  font-size: clamp(28px, 3.6vw, 42px);
  line-height: 1.12;
  letter-spacing: -0.02em;
  font-weight: 700;
  color: var(--c-fg-1);
}
.fmstr-cmp-mdy-fm__sub {
  margin: 0;
  font-size: 17px;
  line-height: 1.6;
  color: var(--c-fg-2);
}

.fmstr-cmp-mdy-fm__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

.fmstr-cmp-mdy-fm__card {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 28px;
  background: #ffffff;
  border: 1px solid var(--c-border);
  border-radius: 16px;
  box-shadow: var(--c-shadow-sm);
}

.fmstr-cmp-mdy-fm__chip {
  display: inline-block;
  padding: 4px 10px;
  background: var(--c-tint);
  border-radius: 9999px;
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--c-violet-700);
  align-self: flex-start;
}
.fmstr-cmp-mdy-fm__h3 {
  margin: 0;
  font-size: 18px;
  line-height: 1.3;
  font-weight: 700;
  color: var(--c-fg-1);
}

.fmstr-cmp-mdy-fm__row {
  font-size: 14px;
  line-height: 1.55;
  color: var(--c-fg-2);
}
.fmstr-cmp-mdy-fm__row strong {
  color: var(--c-fg-1);
  font-weight: 600;
}

.fmstr-cmp-mdy-fm__board {
  margin-top: auto;
  padding: 12px;
  background: var(--c-soft);
  border: 1px solid var(--c-border);
  border-radius: 10px;
}
.fmstr-cmp-mdy-fm__board-name {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--c-fg-3);
  margin-bottom: 8px;
}
.fmstr-cmp-mdy-fm__chips {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.fmstr-cmp-mdy-fm__col-chip {
  padding: 4px 8px;
  border-radius: 5px;
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
}
.fmstr-cmp-mdy-fm__col-chip--status {
  background: var(--c-mdy-green);
}
.fmstr-cmp-mdy-fm__col-chip--owner {
  background: #00838f;
}
.fmstr-cmp-mdy-fm__col-chip--num {
  background: #007eb5;
}
.fmstr-cmp-mdy-fm__col-chip--file {
  background: #ab47bc;
}
.fmstr-cmp-mdy-fm__col-chip--date {
  background: var(--c-mdy-red);
}
.fmstr-cmp-mdy-fm__col-chip--drop {
  background: #2c3e50;
}
.fmstr-cmp-mdy-fm__col-chip--link {
  background: #ff7575;
}

@media (max-width: 1000px) {
  .fmstr-cmp-mdy-fm__grid {
    grid-template-columns: 1fr;
    max-width: 520px;
    margin: 0 auto;
  }
}
@media (max-width: 640px) {
  .fmstr-cmp-mdy-fm {
    padding: 64px 16px;
  }
  .fmstr-cmp-mdy-fm__card {
    padding: 22px;
  }
}

/* host-link-override */
.fmstr-cmp-mdy-faq a {
  text-decoration: none !important;
}

.fmstr-cmp-mdy-faq {
  --c-card: #ffffff;
  --c-soft: #f9fafb;
  --c-fg-1: #101828;
  --c-fg-2: #475467;
  --c-fg-3: #697586;
  --c-violet-600: #6941c6;
  --c-tint: #f7f3ff;
  --c-edge: #e4d7ff;
  --c-border: #eaecf0;
  --c-chip-bg: #f4f4f7;
  --c-shadow-sm: 0 1px 3px rgba(16, 24, 40, 0.05);

  background: var(--c-card);
  padding: 88px 24px;
  font-family: inherit;
  overflow-x: hidden;
  color: var(--c-fg-1);
}
.fmstr-cmp-mdy-faq *,
.fmstr-cmp-mdy-faq *::before,
.fmstr-cmp-mdy-faq *::after {
  box-sizing: border-box;
}
.fmstr-cmp-mdy-faq > *,
.fmstr-cmp-mdy-faq > * > * {
  min-width: 0;
}

.fmstr-cmp-mdy-faq__container {
  max-width: 820px;
  margin: 0 auto;
}

.fmstr-cmp-mdy-faq__header {
  max-width: 760px;
  margin: 0 auto 40px;
  text-align: center;
}
.fmstr-cmp-mdy-faq__h2 {
  margin: 0;
  font-size: clamp(28px, 3.5vw, 40px);
  line-height: 1.15;
  letter-spacing: -0.02em;
  font-weight: 700;
  color: var(--c-fg-1);
}

.fmstr-cmp-mdy-faq__list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.fmstr-cmp-mdy-faq__item {
  background: var(--c-soft);
  border: 1px solid var(--c-border);
  border-radius: 14px;
  box-shadow: var(--c-shadow-sm);
  overflow: hidden;
}

.fmstr-cmp-mdy-faq__item > summary {
  padding: 18px 22px;
  cursor: pointer;
  font-weight: 600;
  font-size: 16.5px;
  color: var(--c-fg-1);
  display: flex;
  align-items: center;
  gap: 14px;
  list-style: none;
}
.fmstr-cmp-mdy-faq__item > summary::-webkit-details-marker {
  display: none;
}
.fmstr-cmp-mdy-faq__item > summary::before {
  content: '';
  width: 28px;
  height: 28px;
  border-radius: 8px;
  flex-shrink: 0;
  background-color: var(--c-chip-bg);
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 14 14' fill='none' stroke='%2375747f' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M3 5l4 4 4-4'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: center;
  transition:
    transform 0.15s ease,
    background-color 0.15s ease;
}
.fmstr-cmp-mdy-faq__item[open] > summary::before {
  transform: rotate(180deg);
  background-color: var(--c-tint);
}
.fmstr-cmp-mdy-faq__item[open] > summary {
  color: var(--c-violet-600) !important;
}

.fmstr-cmp-mdy-faq__h3 {
  margin: 0;
  font-size: inherit;
  font-weight: inherit;
  line-height: inherit;
  color: inherit;
  flex: 1;
}

.fmstr-cmp-mdy-faq__answer {
  padding: 0 22px 22px 64px;
  color: var(--c-fg-2);
  font-size: 15.5px;
  line-height: 1.7;
}
.fmstr-cmp-mdy-faq__answer p {
  margin: 0 0 10px;
}
.fmstr-cmp-mdy-faq__answer p:last-child {
  margin-bottom: 0;
}
.fmstr-cmp-mdy-faq__answer a {
  color: var(--c-violet-600) !important;
  text-decoration: none !important;
}
.fmstr-cmp-mdy-faq__answer a:hover {
  text-decoration: underline !important;
}

@media (max-width: 760px) {
  .fmstr-cmp-mdy-faq {
    padding: 64px 16px;
  }
  .fmstr-cmp-mdy-faq__item > summary {
    padding: 16px;
    font-size: 15.5px;
    gap: 12px;
  }
  .fmstr-cmp-mdy-faq__item > summary::before {
    width: 26px;
    height: 26px;
  }
  .fmstr-cmp-mdy-faq__answer {
    padding: 0 16px 18px 16px;
    font-size: 15px;
    line-height: 1.65;
  }
}

/* host-link-override */
.fmstr-cmp-mdy-cta a {
  text-decoration: none !important;
}

.fmstr-cmp-mdy-cta {
  --c-violet-500: #7f56d9;
  --c-violet-700: #5b34b1;
  --c-violet-900: #3f1d8a;
  --c-fg-on-dark: #ffffff;
  --c-fg-on-dark-2: rgba(255, 255, 255, 0.78);
  --c-fg-on-dark-3: rgba(255, 255, 255, 0.6);

  padding: 96px 24px;
  font-family: inherit;
  overflow-x: hidden;
  color: var(--c-fg-on-dark);
  position: relative;
  overflow: hidden;
  background:
    radial-gradient(ellipse at 20% 0%, rgba(127, 86, 217, 0.6) 0%, transparent 55%),
    radial-gradient(ellipse at 80% 100%, rgba(91, 52, 177, 0.6) 0%, transparent 55%),
    linear-gradient(135deg, #2a1568 0%, #3f1d8a 50%, #5b34b1 100%);
}
.fmstr-cmp-mdy-cta *,
.fmstr-cmp-mdy-cta *::before,
.fmstr-cmp-mdy-cta *::after {
  box-sizing: border-box;
}
.fmstr-cmp-mdy-cta > *,
.fmstr-cmp-mdy-cta > * > * {
  min-width: 0;
}

.fmstr-cmp-mdy-cta::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px);
  background-size: 48px 48px;
  pointer-events: none;
  mask-image: radial-gradient(ellipse at center, #000 30%, transparent 75%);
  -webkit-mask-image: radial-gradient(ellipse at center, #000 30%, transparent 75%);
}

.fmstr-cmp-mdy-cta__container {
  max-width: 880px;
  margin: 0 auto;
  text-align: center;
  position: relative;
  z-index: 1;
}

.fmstr-cmp-mdy-cta__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 0 0 22px;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.18);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: var(--c-fg-on-dark);
  font-size: 13px;
  font-weight: 600;
}
.fmstr-cmp-mdy-cta__eyebrow-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #86efac;
  box-shadow: 0 0 0 4px rgba(134, 239, 172, 0.25);
  animation: fmstr-cmp-mdy-cta-pulse 2s ease-in-out infinite;
}
@keyframes fmstr-cmp-mdy-cta-pulse {
  0%,
  100% {
    box-shadow: 0 0 0 4px rgba(134, 239, 172, 0.25);
  }
  50% {
    box-shadow: 0 0 0 8px rgba(134, 239, 172, 0.1);
  }
}

.fmstr-cmp-mdy-cta__h2 {
  margin: 0 0 18px;
  font-size: clamp(34px, 5vw, 52px);
  line-height: 1.08;
  letter-spacing: -0.025em;
  font-weight: 700;
  color: var(--c-fg-on-dark);
}

.fmstr-cmp-mdy-cta__sub {
  margin: 0 auto 36px;
  max-width: 580px;
  font-size: 18px;
  line-height: 1.6;
  color: var(--c-fg-on-dark-2);
}

.fmstr-cmp-mdy-cta__ctas {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
}

.fmstr-cmp-mdy-cta a.fmstr-cmp-mdy-cta__cta-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 16px 32px;
  border-radius: 12px;
  background: #ffffff !important;
  color: var(--c-violet-900) !important;
  font-weight: 700;
  font-size: 16px;
  text-decoration: none !important;
  border: 1px solid #ffffff;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.2);
  transition:
    transform 0.15s,
    box-shadow 0.15s;
}
.fmstr-cmp-mdy-cta a.fmstr-cmp-mdy-cta__cta-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.28);
  text-decoration: none !important;
}
.fmstr-cmp-mdy-cta__cta-arrow {
  transition: transform 0.15s;
}
.fmstr-cmp-mdy-cta a.fmstr-cmp-mdy-cta__cta-primary:hover .fmstr-cmp-mdy-cta__cta-arrow {
  transform: translateX(2px);
}

.fmstr-cmp-mdy-cta a.fmstr-cmp-mdy-cta__cta-secondary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 16px 28px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.08) !important;
  color: var(--c-fg-on-dark) !important;
  font-weight: 600;
  font-size: 16px;
  text-decoration: none !important;
  border: 1px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  transition:
    background 0.15s,
    border-color 0.15s;
}
.fmstr-cmp-mdy-cta a.fmstr-cmp-mdy-cta__cta-secondary:hover {
  background: rgba(255, 255, 255, 0.16) !important;
  border-color: rgba(255, 255, 255, 0.32);
  text-decoration: none !important;
}

.fmstr-cmp-mdy-cta__meta {
  margin: 32px 0 0;
  font-size: 13.5px;
  color: var(--c-fg-on-dark-3);
}

.fmstr-cmp-mdy-cta__stats {
  display: flex;
  justify-content: center;
  gap: 48px;
  margin-top: 56px;
  padding-top: 36px;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  flex-wrap: wrap;
}
.fmstr-cmp-mdy-cta__stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
}
.fmstr-cmp-mdy-cta__stat-value {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--c-fg-on-dark);
  font-variant-numeric: tabular-nums;
}
.fmstr-cmp-mdy-cta__stat-label {
  font-size: 12.5px;
  color: var(--c-fg-on-dark-3);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-weight: 600;
}

@media (max-width: 760px) {
  .fmstr-cmp-mdy-cta {
    padding: 72px 16px;
  }
  .fmstr-cmp-mdy-cta a.fmstr-cmp-mdy-cta__cta-primary,
  .fmstr-cmp-mdy-cta a.fmstr-cmp-mdy-cta__cta-secondary {
    padding: 14px 24px;
    font-size: 15px;
  }
  .fmstr-cmp-mdy-cta__stats {
    gap: 32px;
  }
  .fmstr-cmp-mdy-cta__stat-value {
    font-size: 24px;
  }
}
@media (max-width: 540px) {
  .fmstr-cmp-mdy-cta__ctas {
    flex-direction: column;
    align-items: stretch;
    width: 100%;
  }
  .fmstr-cmp-mdy-cta a.fmstr-cmp-mdy-cta__cta-primary,
  .fmstr-cmp-mdy-cta a.fmstr-cmp-mdy-cta__cta-secondary {
    justify-content: center;
  }
}

.fmstr-cmp-testimonials a {
  text-decoration: none !important;
}

.fmstr-cmp-testimonials {
  --c-bg: #ffffff;
  --c-soft: #f9fafb;
  --c-tint: #f7f3ff;
  --c-edge: #e4d7ff;
  --c-fg-1: #101828;
  --c-fg-2: #475467;
  --c-fg-3: #697586;
  --c-violet-500: #7f56d9;
  --c-violet-600: #6941c6;
  --c-violet-700: #5b34b1;
  --c-amber-400: #fdc022;
  --c-border: #eaecf0;
  --c-shadow-sm: 0 1px 3px rgba(16, 24, 40, 0.05), 0 1px 2px rgba(16, 24, 40, 0.03);
  --c-shadow-md: 0 8px 24px rgba(16, 24, 40, 0.08);

  background: var(--c-bg);
  padding: 88px 0;
  font-family: inherit;
  overflow-x: hidden;
  color: var(--c-fg-1);
}
.fmstr-cmp-testimonials *,
.fmstr-cmp-testimonials *::before,
.fmstr-cmp-testimonials *::after {
  box-sizing: border-box;
}
.fmstr-cmp-testimonials > *,
.fmstr-cmp-testimonials > * > * {
  min-width: 0;
}

.fmstr-cmp-testimonials__container {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 24px;
}

.fmstr-cmp-testimonials__header {
  max-width: 820px;
  margin: 0 auto 48px;
  text-align: center;
}
.fmstr-cmp-testimonials__eyebrow {
  display: inline-block;
  padding: 4px 12px;
  margin-bottom: 16px;
  background: var(--c-tint);
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--c-violet-700);
}
.fmstr-cmp-testimonials__h2 {
  margin: 0 0 14px;
  font-size: clamp(28px, 3.6vw, 42px);
  line-height: 1.12;
  letter-spacing: -0.02em;
  font-weight: 700;
  color: var(--c-fg-1);
}
.fmstr-cmp-testimonials__sub {
  margin: 0;
  font-size: 17px;
  line-height: 1.6;
  color: var(--c-fg-2);
}

/* Aggregate ratings strip */
.fmstr-cmp-testimonials__agg {
  display: inline-flex;
  align-items: center;
  gap: 28px;
  margin-top: 22px;
  padding: 12px 22px;
  background: #ffffff;
  border: 1px solid var(--c-border);
  border-radius: 14px;
  box-shadow: var(--c-shadow-sm);
  flex-wrap: wrap;
  justify-content: center;
}
.fmstr-cmp-testimonials__agg-item {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 12.5px;
  color: var(--c-fg-2);
}
.fmstr-cmp-testimonials__agg-stars {
  color: var(--c-amber-400);
  display: inline-flex;
  gap: 1px;
}
.fmstr-cmp-testimonials__agg-rating {
  font-weight: 700;
  color: var(--c-fg-1);
}
.fmstr-cmp-testimonials__agg-src {
  color: var(--c-fg-3);
  font-weight: 600;
}
.fmstr-cmp-testimonials__agg-divider {
  width: 1px;
  height: 18px;
  background: var(--c-border);
}

/* Marquee tracks */
.fmstr-cmp-testimonials__tracks {
  display: flex;
  flex-direction: column;
  gap: 18px;
  position: relative;
}
.fmstr-cmp-testimonials__track {
  overflow: hidden;
  mask-image: linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%);
  -webkit-mask-image: linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%);
}
.fmstr-cmp-testimonials__row {
  display: flex;
  gap: 18px;
  width: max-content;
  animation: fmstr-cmp-testimonials-marquee 48s linear infinite;
  will-change: transform;
}
.fmstr-cmp-testimonials__row--reverse {
  animation: fmstr-cmp-testimonials-marquee-reverse 56s linear infinite;
}
.fmstr-cmp-testimonials__track:hover .fmstr-cmp-testimonials__row,
.fmstr-cmp-testimonials__track:focus-within .fmstr-cmp-testimonials__row {
  animation-play-state: paused;
}
@keyframes fmstr-cmp-testimonials-marquee {
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-50%);
  }
}
@keyframes fmstr-cmp-testimonials-marquee-reverse {
  0% {
    transform: translateX(-50%);
  }
  100% {
    transform: translateX(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  .fmstr-cmp-testimonials__row,
  .fmstr-cmp-testimonials__row--reverse {
    animation: none;
  }
  .fmstr-cmp-testimonials__track {
    mask-image: none;
    -webkit-mask-image: none;
    overflow-x: auto;
    padding-bottom: 8px;
  }
}

/* Card */
.fmstr-cmp-testimonials__card {
  flex-shrink: 0;
  width: 360px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px 26px;
  background: #ffffff;
  border: 1px solid var(--c-border);
  border-radius: 14px;
  box-shadow: var(--c-shadow-sm);
}
.fmstr-cmp-testimonials__card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.fmstr-cmp-testimonials__stars {
  color: var(--c-amber-400);
  display: inline-flex;
  gap: 2px;
}
.fmstr-cmp-testimonials__source {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 700;
  color: var(--c-fg-3);
  letter-spacing: 0.02em;
}
.fmstr-cmp-testimonials__source-logo {
  width: 18px;
  height: 18px;
  border-radius: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-weight: 800;
  font-size: 9px;
  color: #ffffff;
}
.fmstr-cmp-testimonials__source-logo--g2 {
  background: #ff492c;
}
.fmstr-cmp-testimonials__source-logo--ph {
  background: #da552f;
}
.fmstr-cmp-testimonials__source-logo--tp {
  background: #00b67a;
}

.fmstr-cmp-testimonials__quote {
  margin: 0;
  font-size: 15px;
  line-height: 1.6;
  color: var(--c-fg-1);
  font-weight: 500;
}
.fmstr-cmp-testimonials__quote::before {
  content: open-quote;
  color: var(--c-violet-500);
  font-weight: 700;
}
.fmstr-cmp-testimonials__quote::after {
  content: close-quote;
  color: var(--c-violet-500);
  font-weight: 700;
}

.fmstr-cmp-testimonials__foot {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 14px;
  border-top: 1px solid var(--c-border);
}
.fmstr-cmp-testimonials__avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  color: #ffffff;
  font-weight: 700;
  font-size: 13px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  letter-spacing: 0.02em;
}
.fmstr-cmp-testimonials__avatar--violet {
  background: linear-gradient(135deg, #7f56d9, #5b34b1);
}
.fmstr-cmp-testimonials__avatar--green {
  background: linear-gradient(135deg, #12b76a, #027a48);
}
.fmstr-cmp-testimonials__avatar--blue {
  background: linear-gradient(135deg, #1a73e8, #1a4a8e);
}
.fmstr-cmp-testimonials__avatar--orange {
  background: linear-gradient(135deg, #ff7a59, #c2410c);
}
.fmstr-cmp-testimonials__avatar--pink {
  background: linear-gradient(135deg, #f04438, #be123c);
}
.fmstr-cmp-testimonials__name {
  font-size: 13.5px;
  font-weight: 700;
  color: var(--c-fg-1);
  line-height: 1.3;
}
.fmstr-cmp-testimonials__role {
  font-size: 12px;
  color: var(--c-fg-3);
  margin-top: 1px;
}

@media (max-width: 540px) {
  .fmstr-cmp-testimonials {
    padding: 64px 0;
  }
  .fmstr-cmp-testimonials__card {
    width: 300px;
    padding: 20px 22px;
  }
  .fmstr-cmp-testimonials__agg {
    gap: 14px;
    padding: 10px 16px;
  }
}
</style>
