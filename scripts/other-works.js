(function () {
  var JOURNEY_STAGES = [
    { id: 'discovery', label: 'Everyday Discovery' },
    { id: 'booking-payment', label: 'Booking & Payment' },
    { id: 'post-booking', label: 'Post-Booking' },
    { id: 'day-of-travel', label: 'Day of Travel' },
    { id: 'inflight', label: 'Inflight' },
    { id: 'post-trip', label: 'Arrival & Post-Trip' },
    { id: 'everyday-loyalty', label: 'Loyalty Engagement' }
  ];

  var MORE_WORKS_DATA = [
    {
      id: 'universal-payment',
      category: 'Payment · Loyalty Ecosystem',
      title: 'Member-Centric Payment Platform',
      hook: 'Unified checkout across the entire ecosystem—supporting 50+ global payment methods and miles payment.',
      cta: 'View highlights',
      problemImage: 'assets/images/other-work-01-problem.png',
      problemIsDoodle: true,
      problemPlaceholderBadge: '2:1 · PROBLEM ILLUSTRATION',
      problemPlaceholderLabel: 'Member-Centric Payment Platform — Fragmented Legacy Checkouts',
      problemCaption: '',
      context: ['Payment', 'Loyalty'],
      meta: [
        { label: 'My Role', value: 'Design Lead (and part-time PM) · Guiding 2 designers' },
        { label: 'Platform', value: 'App · Web · Offline touchpoints (Kiosk / Call Centre)' }
      ],
      journeyStages: ['booking-payment', 'post-booking', 'day-of-travel', 'everyday-loyalty'],
      shift: {
        before: '',
        challengePoints: [
          {
            title: 'Checkout Friction & Drop-Off',
            body: 'Inconsistent checkout flows across channels forced members to re-enter card details repeatedly and hunt for familiar local payment methods—driving hesitation and checkout timeouts at the final step.'
          },
          {
            title: 'Scalability',
            bodyHtml: 'Supporting <strong>8 online/offline touchpoints</strong> across <strong>30+ markets</strong> and <strong>50+ payment methods</strong> on a single unified platform.'
          },
          {
            title: 'Loyalty Ecosystem',
            body: 'Integrating miles payment mechanics directly into checkout while boosting co-branded credit card usage across markets.'
          },
          {
            title: 'Partnership & Compliance',
            body: 'Meeting local payment regulations across regions while honoring the partnership terms of diverse payment providers.'
          }
        ],
        after: 'One modular checkout architecture across the entire ecosystem with 1-step stored-card payment for members.'
      },
      solutionIntro: 'A centralized, modular payment platform serving every channel and market—supporting compliant local payment methods and partner terms worldwide while giving members effortless access to redeem miles, pay with stored cards, and check out with confidence.',
      solutionImage: 'assets/images/other-work-01.jpg',
      solutionAlt: 'Universal Payment Platform Revamp iPhone mockups showing Payment checkout, Use Miles Plus Cash, and Payment method selection screens',
      solutionPlaceholderBadge: '16:9 · NDA-SAFE UI / SCHEMATIC',
      solutionPlaceholderLabel: 'Universal Payment — Key Checkout Screens',
      pins: [
        {
          title: '1-Step Payment for Members',
          body: 'Pre-selected saved co-branded cards let returning members complete payment in one tap.'
        },
        {
          title: 'Inline Loyalty',
          body: 'Pay with Miles toggle and co-branded card discounts built directly into checkout—no separate redemption detour.'
        },
        {
          title: 'Enhanced Flexibility',
          body: 'Localized payment methods, real-time currency exchange, and split payments surfaced right where travelers hesitate.'
        }
      ],
      outcomeKpis: [
        { value: '-50s', label: 'Average payment time reduced' },
        { value: '-25%', label: 'Checkout timeout cases' },
        { value: '+18%', label: 'Co-branded & stored card usage' }
      ],
      outcomes: [],
      interviewHook: 'Ask me in our interview how we structured one modular checkout system to scale across 50+ local payment methods without hurting conversion.'
    },
    {
      id: 'live-boarding-pass',
      category: 'Day of Travel · Loyalty Ecosystem · OS-Native UX',
      title: 'Live Digital Boarding Pass',
      hook: 'Redesigned the mobile boarding pass and iOS Live Activity—surfacing real-time gate changes, boarding status, and member perks right on the lock screen.',
      cta: 'View highlights',
      problemImage: 'assets/images/other-work-05-problem.png',
      problemIsDoodle: true,
      problemPlaceholderBadge: '2:1 · PROBLEM ILLUSTRATION',
      problemPlaceholderLabel: 'Live Digital Boarding Pass — Airport Gate & Status Anxiety',
      problemCaption: '',
      context: ['Day of Travel', 'Mobile Experience'],
      meta: [
        { label: 'My Role', value: 'Design Lead & Main Designer' },
        { label: 'Platform', value: 'App · Apple Wallet · iOS Live Activities' }
      ],
      journeyStages: ['day-of-travel', 'inflight', 'post-trip', 'everyday-loyalty'],
      shift: {
        before: '',
        challengePoints: [
          {
            title: 'Fragmented Cross-Channel UI',
            body: 'Inconsistent boarding pass layouts across SMS, Apple Wallet, email, and printed passes made key flight details harder to scan under airport time pressure.'
          },
          {
            title: 'Static Information at Critical Moments',
            body: 'Once issued, traditional boarding passes froze—failing to surface real-time gate changes or boarding updates when travelers needed them most.'
          },
          {
            title: 'Missing Tier Recognition & Perks',
            body: 'Frequent flyers saw no clear reflection of their loyalty tier or day-of-travel entitlements such as lounge access, fast track, and inflight Wi-Fi.'
          },
          {
            title: 'Driving Day-of-Travel App Adoption',
            body: 'Turning an essential airport document into a compelling reason for passengers to stay engaged with the mobile app on the day of travel.'
          }
        ],
        after: 'A unified, perk-aware digital boarding pass paired with real-time Lock Screen Live Activities.'
      },
      solutionIntro: 'Unified the boarding pass design across app, Apple Wallet, email, SMS, and print—while elevating the mobile app with real-time iOS Live Activities, loyalty tier recognition, and at-a-glance perks on the day of travel.',
      solutionImage: 'assets/images/other-work-05.jpg',
      solutionAlt: 'Live Digital Boarding Pass iPhone mockups showing the mobile boarding pass screen and iOS Lock Screen Live Activity with real-time gate change alert',
      solutionPlaceholderBadge: '16:9 · NDA-SAFE UI / SCHEMATIC',
      solutionPlaceholderLabel: 'Live Digital Boarding Pass — Pass & Lock Screen Live Activity',
      pins: [
        {
          title: 'Lock Screen Live Activity',
          body: 'Adopted native iOS capabilities to surface live flight progress, departure timing, and instant gate-change alerts right on the lock screen—enhancing day-of-travel clarity and driving mobile app reliance.'
        },
        {
          title: 'High-Tier Member Recognition & Perks',
          body: 'Elevated visual recognition for high-tier members—showcasing loyalty tier styling alongside lounge access, fast track, and inflight Wi-Fi badges right above core boarding details.'
        },
        {
          title: 'Unified Cross-Channel Hierarchy',
          body: 'Standardized terminal, gate, group, and seat hierarchy across mobile app, Apple Wallet, email, SMS, and printed passes for effortless scanning.'
        }
      ],
      outcomeKpis: [
        { value: '85%+', label: 'Digital boarding pass adoption' },
        { value: '-30%', label: 'Printed boarding passes' },
        { value: '1', label: 'Unified design across all pass formats' }
      ],
      interviewHook: 'Ask me in our interview how we designed real-time Live Activities to reduce gate anxiety on the day of travel.'
    },
    {
      id: 'card-linked-earn',
      category: 'Loyalty & Rewards · Everyday Engagement',
      title: 'Card-Linked Earn & Partner Discovery',
      hook: 'Connected passive everyday card-linked miles earning with contextual partner discovery across dining, shopping, and lifestyle.',
      cta: 'View highlights',
      problemImage: 'assets/images/other-work-03-problem.png',
      problemIsDoodle: true,
      problemPlaceholderBadge: '2:1 · PROBLEM ILLUSTRATION',
      problemPlaceholderLabel: 'Card-Linked Earn — Missed Everyday Miles',
      problemCaption: '',
      context: ['Lead UX', 'Lifestyle Ecosystem', 'Onboarding & Discovery'],
      journeyStages: ['discovery', 'everyday-loyalty'],
      shift: {
        before: '',
        challengePoints: [
          {
            title: 'Missed Everyday Miles',
            body: 'Members frequently dined or shopped at partner merchants without realizing they were eligible—walking away and missing the opportunity to earn miles.'
          },
          {
            title: 'Fragmented In-Store Earning',
            body: 'Physical lifestyle partners relied on multiple inconsistent earning methods—manual QR scans, membership cards, or receipt claims—adding friction at checkout.'
          },
          {
            title: 'Effortless Passive Earning',
            body: 'Creating a seamless way for members to earn miles automatically in the background without extra steps at the register.'
          },
          {
            title: 'Partner Discoverability',
            body: 'Making it simple for members to discover nearby partner merchants where their linked card earns rewards effortlessly.'
          }
        ],
        after: 'Seconds-fast card linking paired with nearby partner discovery and clear linked-card earn indicators.'
      },
      solutionIntro: 'Replaced fragmented in-store earning methods with a seamless card-linked earn experience—letting members link their credit cards once to earn miles automatically at partner merchants, paired with contextual nearby partner discovery.',
      solutionImage: '',
      solutionAlt: 'Card-Linked Earn and Partner Discovery UI schematic',
      solutionPlaceholderBadge: '16:9 · NDA-SAFE UI / SCHEMATIC',
      solutionPlaceholderLabel: 'Card-Linked Earn — Onboarding & Partner Map',
      pins: [
        {
          title: 'Seconds-Fast Card Linking',
          body: 'Streamlined, secure onboarding lets members link eligible credit cards once and earn miles automatically—no QR scans or extra checkout steps.'
        },
        {
          title: 'Contextual Partner Discovery',
          body: 'Surfaces nearby dining, shopping, and lifestyle partners with clear earn rates and linked-card indicators so members never miss eligible spend.'
        },
        {
          title: 'Habit-Building Loyalty Loop',
          body: 'Bridges passive everyday earning with active offer exploration to keep loyalty top-of-mind between trips.'
        }
      ],
      interviewHook: 'Ask me in our interview how we turned passive card-linking into an everyday engagement habit for loyalty members.'
    },
    {
      id: 'year-end-review',
      category: 'Loyalty Ecosystem · Campaign Design · Data Storytelling',
      title: 'Year-End Review Campaign',
      hook: 'Turned a full year of flights, destinations, and everyday miles into an interactive, shareable story experience inside the mobile app.',
      cta: 'View highlights',
      problemImage: 'assets/images/other-work-06-problem.png',
      problemIsDoodle: true,
      problemPlaceholderBadge: '2:1 · PROBLEM ILLUSTRATION',
      problemPlaceholderLabel: 'Year-End Review — Turning Passive Loyalty Data into Emotional Connection',
      problemCaption: '',
      context: ['Loyalty Ecosystem', 'Data Storytelling'],
      meta: [
        { label: 'My Role', value: 'Design Lead · Guiding 1 designer' },
        { label: 'Platform', value: 'Asia Miles App' }
      ],
      journeyStages: ['discovery', 'everyday-loyalty'],
      shift: {
        before: '',
        challengePoints: [
          {
            title: 'Invisible Loyalty Value',
            body: 'Members flew, dined, and shopped across the ecosystem all year, yet only saw dry miles balances and transaction lists that failed to reflect the memories or value they had earned.'
          },
          {
            title: 'Turning Activity into Stickiness',
            body: 'Making a full year of travel and everyday rewards feel personal and worth sharing—so members stay emotionally connected to the program.'
          },
          {
            title: 'Tight 40-Day In-House Turnaround',
            bodyHtml: 'Designing and delivering the first in-house Year-End Review from concept to completed development within <strong>40 days</strong>.'
          },
          {
            title: 'Reusable Campaign Mechanics',
            body: 'Building modular story mechanics and templates that teams can reuse across future annual and seasonal campaigns.'
          }
        ],
        after: 'An interactive, story-driven Year-End Review turning personal travel and earning milestones into shareable moments.'
      },
      solutionIntro: 'Delivered in-house within 40 days on reusable story mechanics for future campaigns—transforming raw loyalty statements into personalized flight maps, festive animated landmarks, and a stamped earn passport worth celebrating and sharing.',
      solutionImage: 'assets/images/other-work-06.jpg',
      solutionAlt: 'Year-End Review Campaign iPhone mockups showing the World Map flight routes, Festive Globe with flying aircraft, and Passport Earn Stamps screens',
      solutionPlaceholderBadge: '16:9 · NDA-SAFE UI / SCHEMATIC',
      solutionPlaceholderLabel: 'Year-End Review — Interactive Story Screens',
      pins: [
        {
          title: 'Visual Flight & Route Recap',
          body: 'Visualizes a full year of destinations and distance flown with glowing route arcs and celebratory animated scenes.'
        },
        {
          title: 'Lifestyle Ecosystem & Offer Discovery',
          body: 'Highlights shopping, dining, holidays, and everyday payment alongside travel—encouraging members to discover the wider lifestyle ecosystem and everyday ways to earn, not just flights.'
        },
        {
          title: 'Built-In Social Sharing',
          body: 'One-tap story sharing transforms personal milestones into organic brand advocacy and keeps members engaged into the new year.'
        }
      ],
      outcomeKpis: [
        { value: '-30%', label: 'Campaign cost vs. 2025 (brought in-house)' },
        { value: 'Increased', label: 'Organic social sharing posts from members celebrating their milestones' }
      ],
      interviewHook: 'Ask me in our interview how we designed a data-driven Year-End Review that worked for both frequent flyers and lifestyle earners.'
    },
    {
      id: 'biometric-kyc',
      category: 'Trust & Security · Compliance',
      title: 'Risk-Triggered Identity Verification',
      hook: "Launched the airline's first risk-triggered identity verification flow—protecting member miles while supporting global passports and Mainland ID cards.",
      cta: 'View highlights',
      problemImage: 'assets/images/other-work-02-problem.png',
      problemIsDoodle: true,
      problemPlaceholderBadge: '2:1 · PROBLEM ILLUSTRATION',
      problemPlaceholderLabel: 'Identity Verification — Account Takeover vs. Friction',
      problemCaption: '',
      context: ['Lead UX', 'Global + Mainland China', 'Account Security & Loyalty'],
      meta: [
        { label: 'My Role', value: 'Design Lead · Guiding 2 designers' },
        { label: 'Platform', value: 'App · Web' }
      ],
      journeyStages: ['booking-payment', 'post-booking', 'everyday-loyalty'],
      shift: {
        before: '',
        challengePoints: [
          {
            title: 'Rising Account Fraud',
            bodyHtml: 'Scammers were stealing <strong>10M+ miles per year</strong> from flight bookings during high-risk loyalty actions, leaving innocent passengers unprotected.'
          },
          {
            title: 'Offline Verification Bottlenecks',
            body: 'Removing the need for manual checks at airport counters for high-risk actions—enabling online self-service while relieving pressure on frontline staff.'
          },
          {
            title: 'Regional Document Reality',
            body: 'Complying with strict data privacy and security regulations while supporting both international passport booklets and Mainland China card-type travel IDs.'
          },
          {
            title: 'User Trust & Communication',
            body: 'Communicating clearly why identity verification is required—helping passengers see it as protection for their miles rather than unnecessary friction.'
          }
        ],
        after: 'Risk-triggered identity verification with real-time guided document capture.'
      },
      solutionIntro: "The airline's first risk-triggered identity verification flow—using guided document capture to protect member miles across global and Mainland China markets without disrupting everyday travel.",
      solutionImage: 'assets/images/other-work-02.jpg',
      solutionAlt: 'Identity Verification iPhone mockups showing Verify your identity and Scan your passport screens',
      solutionPlaceholderBadge: '16:9 · NDA-SAFE UI / SCHEMATIC',
      solutionPlaceholderLabel: 'Identity Verification — Verification Screens',
      pins: [
        {
          title: 'Risk-Triggered Entry',
          body: 'Surfaces only during high-risk loyalty actions—keeping everyday app usage completely frictionless.'
        },
        {
          title: 'Guided Document Capture',
          body: 'Clear real-time framing and feedback walk travelers smoothly through document scanning.'
        },
        {
          title: 'Multi-Document Localization',
          body: 'Tailored scanning frames and instructions for both passport booklets and Mainland card-type travel IDs.'
        }
      ],
      interviewHook: 'Ask me in our interview how we balanced strict fraud-prevention compliance with low-drop-off identity verification UX across Hong Kong and Mainland China.'
    },
    {
      id: 'embedded-travel-insurance',
      category: 'Ancillaries & Conversion · Partner Integration',
      title: 'Embedded Travel Insurance Experience',
      hook: 'Replaced third-party redirect forms with real-time partner quotes and 1-tap pre-filled insurance inside booking and post-booking flows.',
      cta: 'View highlights',
      problemImage: '',
      problemPlaceholderBadge: '2:1 · PROBLEM ILLUSTRATION',
      problemPlaceholderLabel: 'Travel Insurance — Third-Party Redirect Drop-Off',
      problemCaption: 'Forcing travelers onto external third-party forms to re-enter trip details caused steep abandonment.',
      context: ['Lead UX', 'Booking & Post-Booking Flows', 'Ancillaries & Partner API'],
      journeyStages: ['booking-payment', 'post-booking'],
      shift: {
        before: 'External redirects requiring manual re-entry of passenger, flight, and contact details on unfamiliar third-party forms.',
        after: 'Deeply embedded, instant trip-specific quotes with automatic pre-fill and 1-tap purchase inside the airline journey.'
      },
      solutionIntro: 'Deeply embedded instant, trip-specific partner quotes with automatic booking pre-fill and 1-tap purchase—translating external insurer APIs and dense policy wording into a calm comparison without slowing down flight checkout.',
      solutionImage: 'assets/images/other-work-04.jpg',
      solutionAlt: 'Travel Insurance iPhone mockups showing Protect your journey overview and Coverage highlights screens',
      solutionPlaceholderBadge: '16:9 · NDA-SAFE UI / SCHEMATIC',
      solutionPlaceholderLabel: 'Embedded Travel Insurance — Coverage & Checkout',
      pins: [
        {
          title: 'Real-Time Partner Quotes',
          body: 'Dynamically pulls instant pricing based on destination, travel dates, and party size via partner APIs.'
        },
        {
          title: 'One-Click Pre-Filled Purchase',
          body: 'Auto-populates passenger, itinerary, and contact details from the booking—zero repetitive typing.'
        },
        {
          title: 'Scannable Coverage Clarity',
          body: 'Translates dense policy tiers into clear, traveler-friendly highlights right at key decision moments.'
        }
      ],
      interviewHook: 'Ask me in our interview how we partnered with external insurers to turn a leaky redirect into a 1-tap embedded ancillary.'
    }
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderPaymentUiImg(src, alt, lazy) {
    var lazyAttr = lazy ? ' loading="lazy"' : '';
    return (
      '<div class="payment-ui-stage" data-payment-slider-stage>' +
      '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(alt) + '"' + lazyAttr + '>' +
      '<span class="payment-num-overlay payment-num-overlay--miles" data-payment-miles aria-hidden="true">5,000</span>' +
      '<span class="payment-num-overlay payment-num-overlay--cash" data-payment-cash aria-hidden="true">6,870</span>' +
      '<div class="payment-slider-overlay" aria-hidden="true">' +
      '<div class="payment-slider-overlay__track">' +
      '<div class="payment-slider-overlay__fill" data-payment-fill></div>' +
      '<div class="payment-slider-overlay__knob" data-payment-knob></div>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  function startPaymentSliderLoop() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    var CYCLE_MS = 5600;
    var startTime = null;

    function easeInOut(t) {
      return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    }

    function sampleProgress(phase) {
      // Matches 0-12% hold 0.19 -> 12-42% glide to 0.74 -> 42-52% hold -> 52-74% glide to 0.42 -> 74-82% hold -> 82-94% glide to 0.19 -> hold
      if (phase < 0.12) return 0.19;
      if (phase < 0.42) return 0.19 + (0.74 - 0.19) * easeInOut((phase - 0.12) / 0.30);
      if (phase < 0.52) return 0.74;
      if (phase < 0.74) return 0.74 + (0.42 - 0.74) * easeInOut((phase - 0.52) / 0.22);
      if (phase < 0.82) return 0.42;
      if (phase < 0.94) return 0.42 + (0.19 - 0.42) * easeInOut((phase - 0.82) / 0.12);
      return 0.19;
    }

    function formatNum(n) {
      return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    function tick(now) {
      if (startTime === null) startTime = now;
      var phase = ((now - startTime) % CYCLE_MS) / CYCLE_MS;
      var p = sampleProgress(phase);
      var pct = (p * 100).toFixed(2) + '%';
      var miles = Math.round((5000 + ((p - 0.19) / (0.74 - 0.19)) * 30000) / 500) * 500;
      var cash = 6870 - Math.round((miles - 5000) * 0.08);
      var milesStr = formatNum(miles);
      var cashStr = formatNum(cash);

      var stages = document.querySelectorAll('[data-payment-slider-stage]');
      for (var i = 0; i < stages.length; i++) {
        var stage = stages[i];
        if (stage.offsetParent === null) continue;
        var fill = stage.querySelector('[data-payment-fill]');
        var knob = stage.querySelector('[data-payment-knob]');
        var milesEl = stage.querySelector('[data-payment-miles]');
        var cashEl = stage.querySelector('[data-payment-cash]');
        if (fill) fill.style.width = pct;
        if (knob) knob.style.left = pct;
        if (milesEl && milesEl.textContent !== milesStr) milesEl.textContent = milesStr;
        if (cashEl && cashEl.textContent !== cashStr) cashEl.textContent = cashStr;
      }

      window.requestAnimationFrame(tick);
    }

    window.requestAnimationFrame(tick);
  }

  function renderKycUiImg(src, alt, lazy) {
    var lazyAttr = lazy ? ' loading="lazy"' : '';
    return (
      '<div class="kyc-ui-stage">' +
      '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(alt) + '"' + lazyAttr + '>' +
      '<div class="kyc-scan-overlay" aria-hidden="true">' +
      '<img class="kyc-scan-overlay__bg" src="assets/images/kyc-scan-bg.png" alt="">' +
      '<div class="kyc-scan-overlay__mask">' +
      '<div class="kyc-scan-overlay__hand-wrap">' +
      '<img class="kyc-scan-overlay__hand" src="assets/images/kyc-scan-hand.png" alt="">' +
      '<div class="kyc-scan-overlay__viewfinder">' +
      '<div class="kyc-scan-overlay__beam"></div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>' +
      '</div>'
    );
  }

  function renderBoardingUiImg(src, alt, lazy) {
    var lazyAttr = lazy ? ' loading="lazy"' : '';
    return (
      '<div class="boarding-ui-stage">' +
      '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(alt) + '"' + lazyAttr + '>' +
      '<div class="live-activity-float" aria-hidden="true">' +
      '<img src="assets/images/live-activity-card.png" alt=""' + lazyAttr + '>' +
      '<span class="live-activity-gate-flash"></span>' +
      '</div>' +
      '</div>'
    );
  }

  function renderYirUiImg(src, alt, lazy) {
    var lazyAttr = lazy ? ' loading="lazy"' : '';
    return (
      '<div class="yir-ui-stage">' +
      '<img src="' + escapeHtml(src) + '" alt="' + escapeHtml(alt) + '"' + lazyAttr + '>' +
      '<img class="yir-routes-overlay" src="assets/images/yir-routes.png" alt="" aria-hidden="true"' + lazyAttr + '>' +
      '<div class="yir-sky-clip" aria-hidden="true">' +
      '<img class="yir-aircraft" src="assets/images/yir-aircraft.png" alt=""' + lazyAttr + '>' +
      '</div>' +
      '<span class="yir-stamp-veil yir-stamp-veil--shopping" aria-hidden="true"></span>' +
      '<span class="yir-stamp-veil yir-stamp-veil--dining" aria-hidden="true"></span>' +
      '<span class="yir-stamp-veil yir-stamp-veil--holidays" aria-hidden="true"></span>' +
      '<span class="yir-stamp-veil yir-stamp-veil--payment" aria-hidden="true"></span>' +
      '</div>'
    );
  }

  function renderThumbnail(item) {
    var thumbSrc = item.solutionImage || item.problemImage;
    var thumbAlt = item.solutionImage ? (item.solutionAlt || item.title) : item.problemPlaceholderLabel;
    if (thumbSrc) {
      var imgHtml;
      if (item.id === 'universal-payment' && item.solutionImage) {
        imgHtml = renderPaymentUiImg(thumbSrc, thumbAlt, true);
      } else if (item.id === 'biometric-kyc' && item.solutionImage) {
        imgHtml = renderKycUiImg(thumbSrc, thumbAlt, true);
      } else if (item.id === 'live-boarding-pass' && item.solutionImage) {
        imgHtml = renderBoardingUiImg(thumbSrc, thumbAlt, true);
      } else if (item.id === 'year-end-review' && item.solutionImage) {
        imgHtml = renderYirUiImg(thumbSrc, thumbAlt, true);
      } else {
        imgHtml = '<img src="' + escapeHtml(thumbSrc) + '" alt="' + escapeHtml(thumbAlt) + '" loading="lazy">';
      }
      return (
        '<div class="more-work-card__media more-work-card__media--filled">' +
        imgHtml +
        '</div>'
      );
    }
    return (
      '<div class="more-work-card__media">' +
      '<div class="more-work-placeholder">' +
      '<span class="more-work-placeholder__badge">' + escapeHtml(item.problemPlaceholderBadge) + '</span>' +
      '<span class="more-work-placeholder__label">' + escapeHtml(item.problemPlaceholderLabel) + '</span>' +
      '</div>' +
      '</div>'
    );
  }

  function renderProblemBanner(item) {
    var doodleClass = item.problemIsDoodle ? ' more-work-modal__visual--doodle' : '';
    var visual = item.problemImage
      ? '<div class="more-work-modal__visual more-work-modal__visual--filled' + doodleClass + '"><img src="' + escapeHtml(item.problemImage) + '" alt="' + escapeHtml(item.problemPlaceholderLabel) + '"></div>'
      : '<div class="more-work-modal__visual"><div class="more-work-placeholder"><span class="more-work-placeholder__badge">' + escapeHtml(item.problemPlaceholderBadge) + '</span><span class="more-work-placeholder__label">' + escapeHtml(item.problemPlaceholderLabel) + '</span></div></div>';
    var caption = item.problemCaption
      ? '<figcaption class="more-work-modal__caption">' + escapeHtml(item.problemCaption) + '</figcaption>'
      : '';

    return '<figure class="more-work-modal__figure">' + visual + caption + '</figure>';
  }

  function renderSolutionVisual(item) {
    if (item.solutionImage) {
      var imgHtml;
      if (item.id === 'universal-payment') {
        imgHtml = renderPaymentUiImg(item.solutionImage, item.solutionAlt || item.title, false);
      } else if (item.id === 'biometric-kyc') {
        imgHtml = renderKycUiImg(item.solutionImage, item.solutionAlt || item.title, false);
      } else if (item.id === 'live-boarding-pass') {
        imgHtml = renderBoardingUiImg(item.solutionImage, item.solutionAlt || item.title, false);
      } else if (item.id === 'year-end-review') {
        imgHtml = renderYirUiImg(item.solutionImage, item.solutionAlt || item.title, false);
      } else {
        imgHtml = '<img src="' + escapeHtml(item.solutionImage) + '" alt="' + escapeHtml(item.solutionAlt || item.title) + '">';
      }
      return (
        '<div class="more-work-modal__visual more-work-modal__visual--filled">' +
        imgHtml +
        '</div>'
      );
    }
    return (
      '<div class="more-work-modal__visual">' +
      '<div class="more-work-placeholder">' +
      '<span class="more-work-placeholder__badge">' + escapeHtml(item.solutionPlaceholderBadge) + '</span>' +
      '<span class="more-work-placeholder__label">' + escapeHtml(item.solutionPlaceholderLabel) + '</span>' +
      '</div>' +
      '</div>'
    );
  }

  function renderPills(list) {
    return (
      '<ul class="more-work-pills" aria-label="Project categories">' +
      list.map(function (label) {
        return '<li class="more-work-card__pill">' + escapeHtml(label) + '</li>';
      }).join('') +
      '</ul>'
    );
  }

  function renderChallengeBody(item) {
    if (item.shift.challengePoints && item.shift.challengePoints.length) {
      return (
        '<ul class="case-bullets more-work-challenge-list">' +
        item.shift.challengePoints.map(function (pt) {
          var bodyContent = pt.bodyHtml ? pt.bodyHtml : escapeHtml(pt.body);
          return (
            '<li><strong>' + escapeHtml(pt.title) + ':</strong> ' + bodyContent + '</li>'
          );
        }).join('') +
        '</ul>'
      );
    }
    return '<p>' + escapeHtml(item.shift.before) + '</p>';
  }

  function renderOutcomesSection(item) {
    var hasKpis = item.outcomeKpis && item.outcomeKpis.length;
    var hasList = item.outcomes && item.outcomes.length;
    if (!hasKpis && !hasList) return '';

    var kpisHtml = hasKpis
      ? '<div class="more-work-kpis">' +
        item.outcomeKpis.map(function (k) {
          return (
            '<div class="more-work-kpi">' +
            '<span class="more-work-kpi__val">' + escapeHtml(k.value) + '</span>' +
            '<span class="more-work-kpi__label">' + escapeHtml(k.label) + '</span>' +
            '</div>'
          );
        }).join('') +
        '</div>'
      : '';

    var listHtml = hasList
      ? '<ul class="case-bullets more-work-challenge-list">' +
        item.outcomes.map(function (o) {
          if (o.draft) {
            return '<li data-draft="true"><span class="draft-inline">' + escapeHtml(o.draft) + '</span></li>';
          }
          return '<li>' + escapeHtml(o.text) + '</li>';
        }).join('') +
        '</ul>'
      : '';

    return (
      '<section class="more-work-outcomes">' +
      '<span class="more-work-modal__eyebrow">Key Outcomes</span>' +
      kpisHtml +
      listHtml +
      '</section>'
    );
  }

  function renderMetaBar(item) {
    if (!item.meta || !item.meta.length) return '';
    return (
      '<div class="more-work-meta-bar">' +
      item.meta.map(function (m) {
        return (
          '<div class="more-work-meta-item">' +
          '<span class="more-work-meta-item__label">' + escapeHtml(m.label) + '</span>' +
          '<span class="more-work-meta-item__val">' + escapeHtml(m.value) + '</span>' +
          '</div>'
        );
      }).join('') +
      '</div>'
    );
  }

  function renderJourneyBar(item) {
    if (!item.journeyStages || !item.journeyStages.length) return '';
    return (
      '<div class="journey-bar" aria-label="End-to-end journey coverage">' +
      '<span class="journey-bar__label">Journey Coverage</span>' +
      '<ol class="journey-bar__steps">' +
      JOURNEY_STAGES.map(function (stage) {
        var active = item.journeyStages.indexOf(stage.id) !== -1;
        return (
          '<li class="journey-bar__step' + (active ? ' is-active' : '') + '"' + (active ? ' aria-current="step"' : '') + '>' +
          '<span class="journey-bar__dot" aria-hidden="true"></span>' +
          '<span class="journey-bar__name">' + escapeHtml(stage.label) + '</span>' +
          '</li>'
        );
      }).join('') +
      '</ol>' +
      '</div>'
    );
  }

  function renderModalContent(item) {
    var pillsList = item.category.split('·').map(function (s) { return s.trim(); }).filter(Boolean);
    var contextHtml = renderPills(pillsList);

    var pinsHtml = item.pins
      .map(function (pin, idx) {
        return (
          '<li class="more-work-pin">' +
          '<span class="more-work-pin__num">' + (idx + 1) + '</span>' +
          '<div class="more-work-pin__copy">' +
          '<strong class="more-work-pin__title">' + escapeHtml(pin.title) + '</strong>' +
          '<p class="more-work-pin__body">' + escapeHtml(pin.body) + '</p>' +
          '</div>' +
          '</li>'
        );
      })
      .join('');

    var metaHtml = renderMetaBar(item);
    var journeyHtml = renderJourneyBar(item);
    var contextBoxHtml = (metaHtml || journeyHtml)
      ? '<details class="more-work-context-box">' +
        '<summary class="more-work-context-box__summary">' +
        '<span class="more-work-context-box__title">Project Background</span>' +
        '<svg class="more-work-context-box__chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>' +
        '</summary>' +
        '<div class="more-work-context-box__body">' + metaHtml + journeyHtml + '</div>' +
        '</details>'
      : '';

    return (
      '<div class="more-work-modal__header">' +
      '<div class="more-work-modal__heading">' +
      '<h2 class="more-work-modal__title" id="more-work-modal-title">' + escapeHtml(item.title) + '</h2>' +
      contextHtml +
      '</div>' +
      '<button class="icon-btn more-work-modal__close" type="button" data-more-work-close aria-label="Close modal">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M18 6L6 18M6 6l12 12"/></svg>' +
      '</button>' +
      '</div>' +

      '<div class="more-work-modal__body">' +
      contextBoxHtml +
      renderProblemBanner(item) +

      '<section class="more-work-modal__section">' +
      '<div class="more-work-shift__col more-work-shift__col--before">' +
      '<span class="more-work-shift__tag">The Challenge</span>' +
      renderChallengeBody(item) +
      '</div>' +
      '</section>' +

      '<section class="more-work-modal__section">' +
      '<span class="more-work-modal__eyebrow">Key Solution &amp; Highlights</span>' +
      (item.solutionIntro ? '<p class="more-work-modal__solution-intro">' + escapeHtml(item.solutionIntro) + '</p>' : '') +
      renderSolutionVisual(item) +
      '<ol class="more-work-pins">' + pinsHtml + '</ol>' +
      '</section>' +
      renderOutcomesSection(item) +
      '</div>'
    );
  }

  function initMoreWorks() {
    var grid = document.querySelector('[data-more-works-grid]');
    var modal = document.querySelector('[data-more-work-modal]');
    var dialog = modal ? modal.querySelector('[data-more-work-dialog]') : null;
    if (!grid || !modal || !dialog) return;

    grid.innerHTML = MORE_WORKS_DATA.map(function (item, index) {
      var cardPills = item.category.split('·').map(function (s) { return s.trim(); }).filter(Boolean);
      return (
        '<button class="more-work-card" type="button" data-more-work-open="' + index + '" aria-haspopup="dialog" aria-controls="more-work-modal">' +
        renderThumbnail(item) +
        '<div class="more-work-card__body">' +
        renderPills(cardPills) +
        '<h2 class="more-work-card__title">' + escapeHtml(item.title) + '</h2>' +
        '<p class="more-work-card__hook">' + escapeHtml(item.hook) + '</p>' +
        '<span class="more-work-card__cta">' +
        '<span>' + escapeHtml(item.cta) + '</span>' +
        '<span class="more-work-card__arrow" aria-hidden="true">→</span>' +
        '</span>' +
        '</div>' +
        '</button>'
      );
    }).join('');

    var lastTrigger = null;

    function openModal(index, trigger) {
      var item = MORE_WORKS_DATA[index];
      if (!item) return;
      lastTrigger = trigger || null;
      dialog.innerHTML = renderModalContent(item);
      var bodyEl = dialog.querySelector('.more-work-modal__body');
      if (bodyEl) bodyEl.scrollTop = 0;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';

      var closeBtn = dialog.querySelector('[data-more-work-close]');
      if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
        closeBtn.focus();
      }
    }

    function closeModal() {
      if (modal.hidden) return;
      modal.hidden = true;
      document.body.style.overflow = '';
      if (window.location.hash) {
        try {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        } catch (err) {
          // Ignore on restricted file:// environments
        }
      }
      if (lastTrigger && typeof lastTrigger.focus === 'function') {
        lastTrigger.focus();
      }
    }

    function openFromHash() {
      var hashId = (window.location.hash || '').replace(/^#/, '').trim();
      if (!hashId) return;
      for (var i = 0; i < MORE_WORKS_DATA.length; i++) {
        if (MORE_WORKS_DATA[i].id === hashId) {
          var trigger = grid.querySelector('[data-more-work-open="' + i + '"]');
          openModal(i, trigger);
          break;
        }
      }
    }

    grid.addEventListener('click', function (e) {
      var card = e.target.closest('[data-more-work-open]');
      if (!card) return;
      var idx = parseInt(card.getAttribute('data-more-work-open'), 10);
      openModal(idx, card);
    });

    modal.querySelectorAll('[data-more-work-close]').forEach(function (el) {
      el.addEventListener('click', closeModal);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });

    window.addEventListener('hashchange', openFromHash);

    startPaymentSliderLoop();
    openFromHash();
  }

  window.MORE_WORKS_DATA = MORE_WORKS_DATA;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMoreWorks);
  } else {
    initMoreWorks();
  }
})();
