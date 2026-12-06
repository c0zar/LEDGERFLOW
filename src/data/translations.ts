export type Language = 'en' | 'de' | 'fr';

export interface TranslationContent {
  nav: {
    product: string;
    capabilities: string;
    roi: string;
    pricing: string;
    cta: string;
  };
  hero: {
    kicker: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    trustMarkers: string[];
  };
  dashboard: {
    workspaceLabel: string;
    breadcrumbs: string;
    syncLabel: string;
    exportCsv: string;
    exportedNotice: string;
    entities: {
      all: string;
      us: string;
      eu: string;
    };
    timeframes: {
      '30d': string;
      '90d': string;
      '12m': string;
      ytd: string;
    };
    metrics: {
      cashflow: {
        label: string;
        shortLabel: string;
        unitNote: string;
        secondaryLabel: string;
        tertiaryLabel: string;
      };
      arr: {
        label: string;
        shortLabel: string;
        unitNote: string;
        secondaryLabel: string;
        tertiaryLabel: string;
      };
      burn: {
        label: string;
        shortLabel: string;
        unitNote: string;
        secondaryLabel: string;
        tertiaryLabel: string;
      };
      margin: {
        label: string;
        shortLabel: string;
        unitNote: string;
        secondaryLabel: string;
        tertiaryLabel: string;
      };
    };
    chartPrimaryLegend: string;
    chartComparisonLegend: string;
    tableTitle: string;
    searchPlaceholder: string;
    statusFilterAll: string;
    statusFilterMatched: string;
    statusFilterReview: string;
    columns: {
      date: string;
      counterparty: string;
      entity: string;
      category: string;
      status: string;
      amount: string;
    };
    statuses: {
      reconciled: string;
      review: string;
    };
    emptyStateTitle: string;
    emptyStateBody: string;
    clearFilters: string;
  };
  proof: {
    heading: string;
    subheading: string;
    stats: Array<{
      value: string;
      label: string;
      context: string;
    }>;
    mechanisms: Array<{
      index: string;
      title: string;
      description: string;
      metricLabel: string;
      metricValue: string;
    }>;
    testimonials: Array<{
      quote: string;
      name: string;
      role: string;
      company: string;
      outcome: string;
      avatar: string;
    }>;
  };
  roi: {
    kicker: string;
    heading: string;
    subheading: string;
    sliders: {
      transactions: {
        label: string;
        unit: string;
      };
      teamSize: {
        label: string;
        unit: string;
      };
      entities: {
        label: string;
        unit: string;
      };
      closeDays: {
        label: string;
        unit: string;
      };
    };
    outputs: {
      annualSavings: string;
      annualSavingsNote: string;
      hoursReclaimed: string;
      hoursUnit: string;
      newCloseTime: string;
      daysUnit: string;
      fromDaysPrefix: string;
      paybackPeriod: string;
      monthsUnit: string;
      breakdownTitle: string;
      laborSavedLabel: string;
      errorAvoidanceLabel: string;
      platformCostLabel: string;
      netGainLabel: string;
      cta: string;
    };
  };
  pricing: {
    kicker: string;
    heading: string;
    subheading: string;
    monthly: string;
    annual: string;
    annualDiscount: string;
    perMonth: string;
    billedAnnually: string;
    customPrice: string;
    tiers: Array<{
      id: string;
      name: string;
      audience: string;
      monthlyPrice: number | null;
      annualPrice: number | null;
      cta: string;
      highlighted?: boolean;
      limits: string[];
    }>;
    matrixTitle: string;
    matrixFeatureCol: string;
    matrixRows: Array<{
      feature: string;
      starter: string;
      growth: string;
      enterprise: string;
    }>;
  };
  modal: {
    titleTrial: string;
    titleDemo: string;
    subtitle: string;
    planLabel: string;
    roiSummaryLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    companyLabel: string;
    companyPlaceholder: string;
    erpLabel: string;
    submit: string;
    cancel: string;
    errors: {
      nameRequired: string;
      emailInvalid: string;
      companyRequired: string;
    };
    successTitle: string;
    successBody: string;
    close: string;
  };
  footer: {
    tagline: string;
    columns: {
      product: string;
      company: string;
      compliance: string;
    };
    links: {
      overview: string;
      roi: string;
      pricing: string;
      api: string;
      security: string;
      privacy: string;
      terms: string;
    };
    complianceItems: string[];
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    nav: {
      product: 'Product',
      capabilities: 'Platform',
      roi: 'ROI Calculator',
      pricing: 'Pricing',
      cta: 'Start Free Trial',
    },
    hero: {
      kicker: 'Automated Treasury & Financial Close',
      headline: 'Financial clarity for multi-entity finance teams',
      subheadline:
        'Connect ERP ledgers, bank feeds, and billing systems into one real-time workspace. Reconcile transactions continuously and close your books in days instead of weeks.',
      primaryCta: 'Start 14-day trial',
      secondaryCta: 'Calculate your ROI',
      trustMarkers: [
        'SOC 2 Type II Certified',
        'ISO 27001 Compliant',
        'Native NetSuite, Xero & SAP Connectors',
      ],
    },
    dashboard: {
      workspaceLabel: 'LEDGERFLOW Workspace',
      breadcrumbs: 'Consolidated Group / Q4 Operations',
      syncLabel: 'Synced 2m ago via Bank & ERP Feeds',
      exportCsv: 'Export CSV',
      exportedNotice: 'CSV Downloaded',
      entities: {
        all: 'All Entities',
        us: 'US Inc (USD)',
        eu: 'DE GmbH (EUR)',
      },
      timeframes: {
        '30d': '30D',
        '90d': '90D',
        '12m': '12M',
        ytd: 'YTD',
      },
      metrics: {
        cashflow: {
          label: 'Net Cash Flow',
          shortLabel: 'Net Cash Flow',
          unitNote: 'Operating inflow minus vendor & payroll outflow',
          secondaryLabel: 'Gross Inflow',
          tertiaryLabel: 'Operating Outflow',
        },
        arr: {
          label: 'Recurring Revenue (ARR)',
          shortLabel: 'ARR',
          unitNote: 'Contracted annual recurring revenue net of churn',
          secondaryLabel: 'Net Revenue Retention',
          tertiaryLabel: 'New & Expansion ARR',
        },
        burn: {
          label: 'Net Burn & Runway',
          shortLabel: 'Net Burn',
          unitNote: 'Monthly cash consumption against liquid treasury',
          secondaryLabel: 'Cash Runway',
          tertiaryLabel: 'Liquid Reserves',
        },
        margin: {
          label: 'Gross Margin',
          shortLabel: 'Gross Margin',
          unitNote: 'Recognized revenue minus hosting & delivery COGS',
          secondaryLabel: 'Recognized Revenue',
          tertiaryLabel: 'Direct COGS',
        },
      },
      chartPrimaryLegend: 'Selected Metric',
      chartComparisonLegend: 'Prior Period Baseline',
      tableTitle: 'Continuous Ledger Stream',
      searchPlaceholder: 'Filter counterparty or category...',
      statusFilterAll: 'All',
      statusFilterMatched: 'Reconciled',
      statusFilterReview: 'Needs Review',
      columns: {
        date: 'Date',
        counterparty: 'Counterparty',
        entity: 'Entity',
        category: 'GL Account',
        status: 'Status',
        amount: 'Amount',
      },
      statuses: {
        reconciled: 'Reconciled',
        review: 'Needs Review',
      },
      emptyStateTitle: 'No matching ledger entries',
      emptyStateBody: 'Adjust your search query or status filter to inspect reconciled postings.',
      clearFilters: 'Clear filters',
    },
    proof: {
      heading: 'Built for controllers who refuse spreadsheet drift',
      subheading:
        'Replace brittle month-end CSV exports with deterministic matching rules, live FX translation, and full audit lineage down to every bank line.',
      stats: [
        {
          value: '99.94%',
          label: 'Auto-reconciliation rate',
          context: 'Measured across 14M+ monthly B2B ledger lines',
        },
        {
          value: '3.2 days',
          label: 'Median month-end close',
          context: 'Down from 11.5 days before Ledgerflow deployment',
        },
        {
          value: '14.5 hrs',
          label: 'Saved weekly per controller',
          context: 'Reclaimed from manual bank & intercompany tie-outs',
        },
      ],
      mechanisms: [
        {
          index: '01.',
          title: 'Continuous Bank-to-ERP Reconciliation',
          description:
            'Every settlement from Stripe, Adyen, SEPA, and ACH feeds matches automatically against open invoices and purchase orders with deterministic rule traceability.',
          metricLabel: 'Match latency',
          metricValue: '< 90 sec',
        },
        {
          index: '02.',
          title: 'Multi-Entity FX Consolidation',
          description:
            'Eliminate intercompany balances and translate EUR, GBP, CHF, and USD subsidiaries using spot and period-average ECB/Fed rates in one click.',
          metricLabel: 'Supported currencies',
          metricValue: '38 currencies',
        },
        {
          index: '03.',
          title: 'Real-Time Variance & Anomaly Alerts',
          description:
            'Detect duplicate vendor invoices, unexpected cloud spend spikes, and unbilled contract renewals before the books close.',
          metricLabel: 'Duplicate catch rate',
          metricValue: '100% pre-close',
        },
        {
          index: '04.',
          title: 'Audit-Ready Board & Scenario Models',
          description:
            'Inspect rolling 13-week cash forecasts and headcount sensitivity scenarios linked directly to live general ledger actuals.',
          metricLabel: 'Audit trail retention',
          metricValue: '7 years immutable',
        },
      ],
      testimonials: [
        {
          quote:
            'Before Ledgerflow, consolidating our Berlin GmbH and Delaware entity took nine days of VLOOKUP reconciliation. Now intercompany eliminations settle continuously and our close finishes on business day three.',
          name: 'Hannah Lindqvist',
          role: 'Chief Financial Officer',
          company: 'Kestrel Freight Systems',
          outcome: 'Reduced month-end close from 9 days to 3 days across 4 subsidiaries',
          avatar: '/src/assets/images/avatar_cfo_portrait_1796576149940.jpg',
        },
        {
          quote:
            'Our auditors used to request 40+ manual supporting schedules every quarter. With Ledgerflow, every journal adjustment carries its bank feed hash and invoice attachment in one export.',
          name: 'Lukas Weber',
          role: 'VP of Finance',
          company: 'Vektor Industrial Cloud',
          outcome: 'Reclaimed 52 hours per month across a 4-person accounting team',
          avatar: '/src/assets/images/avatar_finance_director_1796576151332.jpg',
        },
      ],
    },
    roi: {
      kicker: 'ROI Calculator',
      heading: 'Model your operational savings',
      subheading:
        'Adjust your monthly transaction volume, team size, entity count, and current close cycle to estimate annual labor and error-avoidance savings.',
      sliders: {
        transactions: {
          label: 'Monthly Ledger Transactions',
          unit: 'lines / mo',
        },
        teamSize: {
          label: 'Finance & Accounting Team',
          unit: 'FTEs',
        },
        entities: {
          label: 'Legal Entities & Currencies',
          unit: 'entities',
        },
        closeDays: {
          label: 'Current Month-End Close',
          unit: 'business days',
        },
      },
      outputs: {
        annualSavings: 'Estimated Net Annual Savings',
        annualSavingsNote: 'After annual Growth platform investment',
        hoursReclaimed: 'Hours Reclaimed Monthly',
        hoursUnit: 'hrs / mo',
        newCloseTime: 'Projected Close Cycle',
        daysUnit: 'days',
        fromDaysPrefix: 'down from',
        paybackPeriod: 'Estimated Payback Period',
        monthsUnit: 'months',
        breakdownTitle: 'Annual Value Breakdown',
        laborSavedLabel: 'Finance team hours reallocated',
        errorAvoidanceLabel: 'Duplicate & FX leakage prevented',
        platformCostLabel: 'Ledgerflow annual investment',
        netGainLabel: 'Projected net financial return',
        cta: 'Review this model with our team',
      },
    },
    pricing: {
      kicker: 'Transparent Pricing',
      heading: 'Predictable plans scaled to your ledger volume',
      subheading:
        'Every plan includes bank-grade encryption, unlimited read-only executive viewers, and guided ERP onboarding.',
      monthly: 'Monthly',
      annual: 'Annual',
      annualDiscount: 'Save 20%',
      perMonth: '/ month',
      billedAnnually: 'billed annually',
      customPrice: 'Custom',
      tiers: [
        {
          id: 'starter',
          name: 'Starter',
          audience: 'For seed-stage finance teams',
          monthlyPrice: 490,
          annualPrice: 390,
          cta: 'Start 14-day trial',
          limits: [
            'Up to 2 legal entities & 10 bank feeds',
            '10,000 automated ledger lines / month',
            'Xero & QuickBooks Online native sync',
            'Weekly cash flow & runway reporting',
            'Standard email & Slack support',
          ],
        },
        {
          id: 'growth',
          name: 'Growth',
          audience: 'For multi-entity scaling operations',
          monthlyPrice: 1290,
          annualPrice: 1030,
          cta: 'Start 14-day trial',
          highlighted: true,
          limits: [
            'Up to 8 legal entities & 38 FX currencies',
            '75,000 automated ledger lines / month',
            'NetSuite, SAP Business One & Stripe sync',
            'Automated intercompany eliminations',
            '13-week rolling forecast & variance alerts',
          ],
        },
        {
          id: 'enterprise',
          name: 'Enterprise',
          audience: 'For global treasury & FP&A organizations',
          monthlyPrice: null,
          annualPrice: null,
          cta: 'Request custom quote',
          limits: [
            'Unlimited entities, subsidiaries & feeds',
            'Unlimited ledger volume & custom API',
            'SAP S/4HANA, Workday & Oracle connectors',
            'SAML SSO, SCIM & custom approval workflows',
            'Dedicated solutions architect & SLA',
          ],
        },
      ],
      matrixTitle: 'Specification Comparison',
      matrixFeatureCol: 'Capability',
      matrixRows: [
        {
          feature: 'Legal entities included',
          starter: 'Up to 2',
          growth: 'Up to 8',
          enterprise: 'Unlimited',
        },
        {
          feature: 'Monthly automated reconciliations',
          starter: '10,000 lines',
          growth: '75,000 lines',
          enterprise: 'Unlimited',
        },
        {
          feature: 'Multi-currency FX consolidation',
          starter: 'USD, EUR, GBP',
          growth: '38 currencies (ECB/Fed)',
          enterprise: 'Custom treasury rates',
        },
        {
          feature: 'ERP integrations',
          starter: 'Xero, QuickBooks',
          growth: 'NetSuite, Xero, QBO, SAP B1',
          enterprise: 'SAP S/4HANA, Workday, Custom',
        },
        {
          feature: 'Audit log & SOC 2 evidence export',
          starter: '1-year retention',
          growth: '5-year retention',
          enterprise: '7-year immutable vault',
        },
        {
          feature: 'Access control & SSO',
          starter: 'Role-based permissions',
          growth: 'RBAC + Google/Okta SSO',
          enterprise: 'SAML 2.0, SCIM & custom policies',
        },
      ],
    },
    modal: {
      titleTrial: 'Start your 14-day Ledgerflow trial',
      titleDemo: 'Book a tailored finance walkthrough',
      subtitle: 'Connect a sandbox or live ERP instance in under 10 minutes with zero engineering lift.',
      planLabel: 'Selected configuration',
      roiSummaryLabel: 'Estimated ROI from calculator',
      nameLabel: 'Full Name',
      namePlaceholder: 'Clara Hoffmann',
      emailLabel: 'Work Email',
      emailPlaceholder: 'clara@company.com',
      companyLabel: 'Company Name',
      companyPlaceholder: 'Kestrel Systems GmbH',
      erpLabel: 'Primary Accounting / ERP System',
      submit: 'Confirm Request',
      cancel: 'Cancel',
      errors: {
        nameRequired: 'Please enter your full name.',
        emailInvalid: 'Please enter a valid work email address.',
        companyRequired: 'Please enter your company name.',
      },
      successTitle: 'Workspace provisioning queued',
      successBody:
        'We have sent an onboarding invite and sandbox connector guide to your work email. A finance solutions engineer will reach out within one business day.',
      close: 'Return to page',
    },
    footer: {
      tagline: 'Deterministic financial analytics and continuous close for B2B finance teams.',
      columns: {
        product: 'Platform',
        company: 'Resources',
        compliance: 'Security & Trust',
      },
      links: {
        overview: 'Live Preview',
        roi: 'ROI Calculator',
        pricing: 'Pricing',
        api: 'Capabilities',
        security: 'SOC 2 Type II',
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
      },
      complianceItems: ['SOC 2 Type II', 'ISO 27001', 'GDPR Compliant', '256-bit AES Encryption'],
      copyright: '© 2026 Ledgerflow Financial Technologies Inc. All rights reserved.',
    },
  },

  de: {
    nav: {
      product: 'Produkt',
      capabilities: 'Plattform',
      roi: 'ROI-Rechner',
      pricing: 'Preise',
      cta: 'Kostenlos testen',
    },
    hero: {
      kicker: 'Automatisiertes Treasury & Monatsabschluss',
      headline: 'Finanzielle Klarheit für Multi-Entity-Finanzteams',
      subheadline:
        'Verbinden Sie ERP-Systeme, Bankkonten und Abrechnungsdaten in einer Echtzeit-Plattform. Stimmen Sie Buchungen laufend ab und verkürzen Sie Ihren Monatsabschluss auf wenige Tage.',
      primaryCta: '14 Tage kostenlos testen',
      secondaryCta: 'ROI berechnen',
      trustMarkers: [
        'SOC 2 Typ II zertifiziert',
        'ISO 27001 konform',
        'Native NetSuite-, Xero- & DATEV/SAP-Konnektoren',
      ],
    },
    dashboard: {
      workspaceLabel: 'LEDGERFLOW Arbeitsbereich',
      breadcrumbs: 'Konsolidierte Gruppe / Q4 Betrieb',
      syncLabel: 'Vor 2 Min. über Bank- & ERP-Feeds synchronisiert',
      exportCsv: 'CSV exportieren',
      exportedNotice: 'CSV heruntergeladen',
      entities: {
        all: 'Alle Gesellschaften',
        us: 'US Inc (USD)',
        eu: 'DE GmbH (EUR)',
      },
      timeframes: {
        '30d': '30T',
        '90d': '90T',
        '12m': '12M',
        ytd: 'Lfd. Jahr',
      },
      metrics: {
        cashflow: {
          label: 'Netto-Cashflow',
          shortLabel: 'Netto-Cashflow',
          unitNote: 'Operative Zuflüsse abzüglich Lieferanten- & Gehaltsabflüssen',
          secondaryLabel: 'Brutto-Zufluss',
          tertiaryLabel: 'Operativer Abfluss',
        },
        arr: {
          label: 'Wiederkehrender Umsatz (ARR)',
          shortLabel: 'ARR',
          unitNote: 'Vertraglich gesicherter Jahresumsatz nach Abwanderung',
          secondaryLabel: 'Net Revenue Retention',
          tertiaryLabel: 'Neu- & Expansions-ARR',
        },
        burn: {
          label: 'Netto-Burn & Reichweite',
          shortLabel: 'Netto-Burn',
          unitNote: 'Monatlicher Mittelverbrauch im Verhältnis zur Liquidität',
          secondaryLabel: 'Cash-Reichweite',
          tertiaryLabel: 'Liquide Mittel',
        },
        margin: {
          label: 'Bruttomarge',
          shortLabel: 'Bruttomarge',
          unitNote: 'Realisierter Umsatz abzüglich direkter Hosting- & Lieferkosten',
          secondaryLabel: 'Realisierter Umsatz',
          tertiaryLabel: 'Direkte Umsatzkosten',
        },
      },
      chartPrimaryLegend: 'Ausgewählte Kennzahl',
      chartComparisonLegend: 'Vorperioden-Referenz',
      tableTitle: 'Laufender Kontenstrom',
      searchPlaceholder: 'Gegenpartei oder Konto filtern...',
      statusFilterAll: 'Alle',
      statusFilterMatched: 'Abgestimmt',
      statusFilterReview: 'Prüfung nötig',
      columns: {
        date: 'Datum',
        counterparty: 'Gegenpartei',
        entity: 'Gesellschaft',
        category: 'Sachkonto',
        status: 'Status',
        amount: 'Betrag',
      },
      statuses: {
        reconciled: 'Abgestimmt',
        review: 'Prüfung nötig',
      },
      emptyStateTitle: 'Keine passenden Buchungen gefunden',
      emptyStateBody: 'Passen Sie Suchbegriff oder Statusfilter an, um abgestimmte Buchungen anzuzeigen.',
      clearFilters: 'Filter zurücksetzen',
    },
    proof: {
      heading: 'Entwickelt für Controller ohne Tabellen-Chaos',
      subheading:
        'Ersetzen Sie fehleranfällige CSV-Exporte zum Monatsende durch deterministische Abgleichregeln, Live-Währungsumrechnung und lückenlose Prüfpfade bis zum einzelnen Bankumsatz.',
      stats: [
        {
          value: '99,94%',
          label: 'Automatische Abgleichquote',
          context: 'Gemessen über 14 Mio.+ monatliche B2B-Buchungszeilen',
        },
        {
          value: '3,2 Tage',
          label: 'Medianer Monatsabschluss',
          context: 'Verkürzt von 11,5 Tagen vor der Einführung von Ledgerflow',
        },
        {
          value: '14,5 Std.',
          label: 'Wöchentliche Zeitersparnis',
          context: 'Weniger manueller Bank- und Intercompany-Abgleich pro Team',
        },
      ],
      mechanisms: [
        {
          index: '01.',
          title: 'Laufender Bank-zu-ERP-Abgleich',
          description:
            'Jede Auszahlung über Stripe, Adyen, SEPA und ACH wird automatisch offenen Ausgangsrechnungen und Bestellungen mit nachvollziehbarer Regelhistorie zugeordnet.',
          metricLabel: 'Abgleichslatenz',
          metricValue: '< 90 Sek.',
        },
        {
          index: '02.',
          title: 'Multi-Entity-Währungskonsolidierung',
          description:
            'Eliminieren Sie Intercompany-Salden und rechnen Sie EUR-, GBP-, CHF- und USD-Tochtergesellschaften mit offiziellen EZB-Stichtagskursen auf Knopfdruck um.',
          metricLabel: 'Unterstützte Währungen',
          metricValue: '38 Währungen',
        },
        {
          index: '03.',
          title: 'Abweichungs- & Dublettenprüfung',
          description:
            'Erkennen Sie doppelte Lieferantenrechnungen, unerwartete Cloud-Kostensprünge und nicht fakturierte Vertragsverlängerungen bereits vor dem Abschluss.',
          metricLabel: 'Dubletten-Erkennung',
          metricValue: '100% vor Abschluss',
        },
        {
          index: '04.',
          title: 'Prüfungssichere Szenario-Modelle',
          description:
            'Analysieren Sie rollierende 13-Wochen-Liquiditätspläne und Personalsensitivitäten direkt verknüpft mit den Ist-Werten Ihres Hauptbuchs.',
          metricLabel: 'Revisionssicherheit',
          metricValue: '7 Jahre unveränderlich',
        },
      ],
      testimonials: [
        {
          quote:
            'Vor Ledgerflow dauerte die Konsolidierung unserer Berliner GmbH und US-Gesellschaft neun Tage voller SVERWEIS-Abgleiche. Heute laufen Intercompany-Eliminierungen kontinuierlich und unser Abschluss steht am dritten Arbeitstag.',
          name: 'Hannah Lindqvist',
          role: 'Chief Financial Officer',
          company: 'Kestrel Freight Systems',
          outcome: 'Monatsabschluss von 9 auf 3 Tage über 4 Gesellschaften verkürzt',
          avatar: '/src/assets/images/avatar_cfo_portrait_1796576149940.jpg',
        },
        {
          quote:
            'Unsere Wirtschaftsprüfer forderten jedes Quartal über 40 manuelle Einzelnachweise an. Mit Ledgerflow trägt jede Umbuchung ihren Bank-Hash und Rechnungsbeleg direkt im Export.',
          name: 'Lukas Weber',
          role: 'VP of Finance',
          company: 'Vektor Industrial Cloud',
          outcome: '52 Stunden pro Monat in einem 4-köpfigen Finanzteam eingespart',
          avatar: '/src/assets/images/avatar_finance_director_1796576151332.jpg',
        },
      ],
    },
    roi: {
      kicker: 'ROI-Rechner',
      heading: 'Berechnen Sie Ihr Einsparpotenzial',
      subheading:
        'Passen Sie monatliches Buchungsvolumen, Teamgröße, Anzahl der Gesellschaften und aktuelle Abschlussdauer an, um Ihre jährliche Nettoersparnis zu ermitteln.',
      sliders: {
        transactions: {
          label: 'Monatliche Buchungszeilen',
          unit: 'Zeilen / Mon.',
        },
        teamSize: {
          label: 'Finanz- & Buchhaltungsteam',
          unit: 'Vollzeitkräfte',
        },
        entities: {
          label: 'Gesellschaften & Währungen',
          unit: 'Einheiten',
        },
        closeDays: {
          label: 'Aktuelle Abschlussdauer',
          unit: 'Arbeitstage',
        },
      },
      outputs: {
        annualSavings: 'Geschätzte jährliche Nettoersparnis',
        annualSavingsNote: 'Nach Abzug der jährlichen Growth-Lizenz',
        hoursReclaimed: 'Eingesparte Stunden pro Monat',
        hoursUnit: 'Std. / Mon.',
        newCloseTime: 'Prognostizierter Abschlusszyklus',
        daysUnit: 'Tage',
        fromDaysPrefix: 'reduziert von',
        paybackPeriod: 'Amortisationsdauer',
        monthsUnit: 'Monate',
        breakdownTitle: 'Jährliche Wertschöpfung im Detail',
        laborSavedLabel: 'Freigesetzte Arbeitszeit im Finanzteam',
        errorAvoidanceLabel: 'Vermiedene Dubletten & FX-Verluste',
        platformCostLabel: 'Jährliche Ledgerflow-Investition',
        netGainLabel: 'Prognostizierter finanzieller Nettovorteil',
        cta: 'Modell mit Experten besprechen',
      },
    },
    pricing: {
      kicker: 'Transparente Preise',
      heading: 'Planbare Tarife passend zu Ihrem Buchungsvolumen',
      subheading:
        'Jeder Tarif umfasst bankkonforme Verschlüsselung, unbegrenzte Lesezugriffe für das Management und ein begleitetes ERP-Onboarding.',
      monthly: 'Monatlich',
      annual: 'Jährlich',
      annualDiscount: '20% sparen',
      perMonth: '/ Monat',
      billedAnnually: 'jährliche Abrechnung',
      customPrice: 'Individuell',
      tiers: [
        {
          id: 'starter',
          name: 'Starter',
          audience: 'Für junge Finanzteams',
          monthlyPrice: 490,
          annualPrice: 390,
          cta: '14 Tage testen',
          limits: [
            'Bis zu 2 Gesellschaften & 10 Bankkonten',
            '10.000 automatisierte Buchungen / Monat',
            'Native Xero- & QuickBooks-Synchronisation',
            'Wöchentliches Cashflow- & Runway-Reporting',
            'Standard-Support per E-Mail & Slack',
          ],
        },
        {
          id: 'growth',
          name: 'Growth',
          audience: 'Für wachsende Multi-Entity-Strukturen',
          monthlyPrice: 1290,
          annualPrice: 1030,
          cta: '14 Tage testen',
          highlighted: true,
          limits: [
            'Bis zu 8 Gesellschaften & 38 Währungen',
            '75.000 automatisierte Buchungen / Monat',
            'NetSuite-, SAP Business One- & Stripe-Sync',
            'Automatisierte Intercompany-Eliminierung',
            'Rollierende 13-Wochen-Prognose & Warnungen',
          ],
        },
        {
          id: 'enterprise',
          name: 'Enterprise',
          audience: 'Für globale Treasury- & FP&A-Teams',
          monthlyPrice: null,
          annualPrice: null,
          cta: 'Angebot anfordern',
          limits: [
            'Unbegrenzte Gesellschaften & Bank-Feeds',
            'Unbegrenztes Volumen & eigene API-Limits',
            'SAP S/4HANA-, Workday- & Oracle-Konnektoren',
            'SAML SSO, SCIM & individuelle Freigaben',
            'Dedizierter Solutions Architect & SLA',
          ],
        },
      ],
      matrixTitle: 'Funktionsvergleich im Detail',
      matrixFeatureCol: 'Leistungsumfang',
      matrixRows: [
        {
          feature: 'Enthaltene Gesellschaften',
          starter: 'Bis zu 2',
          growth: 'Bis zu 8',
          enterprise: 'Unbegrenzt',
        },
        {
          feature: 'Monatliche Abgleichsbuchungen',
          starter: '10.000 Zeilen',
          growth: '75.000 Zeilen',
          enterprise: 'Unbegrenzt',
        },
        {
          feature: 'Währungskonsolidierung',
          starter: 'USD, EUR, GBP',
          growth: '38 Währungen (EZB/Fed)',
          enterprise: 'Eigene Treasury-Kurse',
        },
        {
          feature: 'ERP-Integrationen',
          starter: 'Xero, QuickBooks',
          growth: 'NetSuite, Xero, QBO, SAP B1',
          enterprise: 'SAP S/4HANA, Workday, Custom',
        },
        {
          feature: 'Prüfprotokoll & GoBD/SOC2-Export',
          starter: '1 Jahr Aufbewahrung',
          growth: '5 Jahre Aufbewahrung',
          enterprise: '7 Jahre unveränderliches Archiv',
        },
        {
          feature: 'Zugriffskontrolle & SSO',
          starter: 'Rollenbasierte Rechte',
          growth: 'RBAC + Google/Okta SSO',
          enterprise: 'SAML 2.0, SCIM & Richtlinien',
        },
      ],
    },
    modal: {
      titleTrial: '14-tägige Ledgerflow-Testphase starten',
      titleDemo: 'Individuelle Finanz-Demo vereinbaren',
      subtitle: 'Verbinden Sie eine Sandbox oder Ihr Produktiv-ERP in unter 10 Minuten ohne IT-Aufwand.',
      planLabel: 'Gewählte Konfiguration',
      roiSummaryLabel: 'Berechneter ROI aus dem Rechner',
      nameLabel: 'Vollständiger Name',
      namePlaceholder: 'Clara Hoffmann',
      emailLabel: 'Geschäftliche E-Mail',
      emailPlaceholder: 'clara@unternehmen.de',
      companyLabel: 'Unternehmen',
      companyPlaceholder: 'Kestrel Systems GmbH',
      erpLabel: 'Primäres Buchhaltungs- / ERP-System',
      submit: 'Anfrage absenden',
      cancel: 'Abbrechen',
      errors: {
        nameRequired: 'Bitte geben Sie Ihren vollständigen Namen ein.',
        emailInvalid: 'Bitte geben Sie eine gültige geschäftliche E-Mail-Adresse ein.',
        companyRequired: 'Bitte geben Sie Ihren Unternehmensnamen ein.',
      },
      successTitle: 'Bereitstellung des Arbeitsbereichs gestartet',
      successBody:
        'Wir haben eine Einladung sowie den Sandbox-Leitfaden an Ihre E-Mail-Adresse gesendet. Ein Finance-Engineer meldet sich innerhalb eines Werktags.',
      close: 'Zurück zur Seite',
    },
    footer: {
      tagline: 'Deterministische Finanzanalysen und kontinuierlicher Monatsabschluss für B2B-Teams.',
      columns: {
        product: 'Plattform',
        company: 'Ressourcen',
        compliance: 'Sicherheit & Compliance',
      },
      links: {
        overview: 'Live-Vorschau',
        roi: 'ROI-Rechner',
        pricing: 'Preise',
        api: 'Funktionen',
        security: 'SOC 2 Typ II',
        privacy: 'Datenschutz',
        terms: 'Nutzungsbedingungen',
      },
      complianceItems: ['SOC 2 Typ II', 'ISO 27001', 'DSGVO-konform', '256-Bit-AES-Verschlüsselung'],
      copyright: '© 2026 Ledgerflow Financial Technologies Inc. Alle Rechte vorbehalten.',
    },
  },

  fr: {
    nav: {
      product: 'Produit',
      capabilities: 'Plateforme',
      roi: 'Calculateur ROI',
      pricing: 'Tarifs',
      cta: 'Essai gratuit',
    },
    hero: {
      kicker: 'Trésorerie Automatisée & Clôture Financière',
      headline: 'La clarté financière pour les équipes multi-entités',
      subheadline:
        'Centralisez vos écritures ERP, flux bancaires et données de facturation dans un espace temps réel. Rapprochez vos comptes en continu et clôturez en quelques jours.',
      primaryCta: 'Essai gratuit de 14 jours',
      secondaryCta: 'Calculer votre ROI',
      trustMarkers: [
        'Certifié SOC 2 Type II',
        'Conforme ISO 27001',
        'Connecteurs natifs NetSuite, Xero & SAP',
      ],
    },
    dashboard: {
      workspaceLabel: 'Espace LEDGERFLOW',
      breadcrumbs: 'Groupe Consolidé / Opérations T4',
      syncLabel: 'Synchronisé il y a 2 min via flux bancaires & ERP',
      exportCsv: 'Exporter CSV',
      exportedNotice: 'CSV téléchargé',
      entities: {
        all: 'Toutes les entités',
        us: 'US Inc (USD)',
        eu: 'DE GmbH (EUR)',
      },
      timeframes: {
        '30d': '30J',
        '90d': '90J',
        '12m': '12M',
        ytd: 'Cumul annuel',
      },
      metrics: {
        cashflow: {
          label: 'Flux de Trésorerie Net',
          shortLabel: 'Flux Net',
          unitNote: 'Encaissements opérationnels moins décaissements fournisseurs & paie',
          secondaryLabel: 'Encaissements Bruts',
          tertiaryLabel: 'Décaissements',
        },
        arr: {
          label: 'Revenu Récurrent (ARR)',
          shortLabel: 'ARR',
          unitNote: 'Revenu annuel récurrent contractuel net d’attrition',
          secondaryLabel: 'Rétention Nette (NRR)',
          tertiaryLabel: 'Nouveau & Expansion ARR',
        },
        burn: {
          label: 'Burn Net & Autonomie',
          shortLabel: 'Burn Net',
          unitNote: 'Consommation mensuelle rapportée à la trésorerie disponible',
          secondaryLabel: 'Autonomie (Runway)',
          tertiaryLabel: 'Réserves Liquides',
        },
        margin: {
          label: 'Marge Brute',
          shortLabel: 'Marge Brute',
          unitNote: 'Chiffre d’affaires reconnu moins coûts directs d’hébergement',
          secondaryLabel: 'Revenu Reconnu',
          tertiaryLabel: 'Coûts Directs',
        },
      },
      chartPrimaryLegend: 'Indicateur sélectionné',
      chartComparisonLegend: 'Référence période précédente',
      tableTitle: 'Flux Comptable Continu',
      searchPlaceholder: 'Filtrer contrepartie ou compte...',
      statusFilterAll: 'Tous',
      statusFilterMatched: 'Rapproché',
      statusFilterReview: 'À vérifier',
      columns: {
        date: 'Date',
        counterparty: 'Contrepartie',
        entity: 'Entité',
        category: 'Compte GL',
        status: 'Statut',
        amount: 'Montant',
      },
      statuses: {
        reconciled: 'Rapproché',
        review: 'À vérifier',
      },
      emptyStateTitle: 'Aucune écriture correspondante',
      emptyStateBody: 'Modifiez votre recherche ou le filtre de statut pour consulter les écritures.',
      clearFilters: 'Réinitialiser',
    },
    proof: {
      heading: 'Conçu pour les contrôleurs qui refusent les tableurs fragiles',
      subheading:
        'Remplacez les exports CSV de fin de mois par des règles de lettrage déterministes, une conversion de devises en direct et une piste d’audit complète jusqu’à la ligne bancaire.',
      stats: [
        {
          value: '99,94%',
          label: 'Taux de rapprochement auto',
          context: 'Mesuré sur plus de 14 M d’écritures B2B mensuelles',
        },
        {
          value: '3,2 jours',
          label: 'Clôture mensuelle médiane',
          context: 'Contre 11,5 jours avant le déploiement de Ledgerflow',
        },
        {
          value: '14,5 h',
          label: 'Économisées chaque semaine',
          context: 'Libérées des pointages bancaires et intra-groupe manuels',
        },
      ],
      mechanisms: [
        {
          index: '01.',
          title: 'Rapprochement Continu Banque-ERP',
          description:
            'Chaque règlement Stripe, Adyen, SEPA et ACH est rapproché automatiquement des factures ouvertes et bons de commande avec traçabilité complète.',
          metricLabel: 'Latence de lettrage',
          metricValue: '< 90 sec',
        },
        {
          index: '02.',
          title: 'Consolidation Multi-Devises',
          description:
            'Éliminez les soldes intra-groupe et convertissez vos filiales EUR, GBP, CHF et USD aux taux officiels BCE et Fed en un clic.',
          metricLabel: 'Devises prises en charge',
          metricValue: '38 devises',
        },
        {
          index: '03.',
          title: 'Détection d’Écarts & Doublons',
          description:
            'Identifiez les factures fournisseurs en double, les dérives de coûts cloud et les renouvellements non facturés avant la clôture.',
          metricLabel: 'Détection des doublons',
          metricValue: '100% pré-clôture',
        },
        {
          index: '04.',
          title: 'Modèles & Piste d’Audit Certifiée',
          description:
            'Pilotez vos prévisions de trésorerie glissantes sur 13 semaines et scénarios d’effectifs directement reliés au grand livre réel.',
          metricLabel: 'Rétention d’audit',
          metricValue: '7 ans immuables',
        },
      ],
      testimonials: [
        {
          quote:
            'Avant Ledgerflow, consolider notre GmbH berlinoise et notre filiale américaine prenait neuf jours de RECHERCHEV. Désormais les éliminations intra-groupe s’exécutent en continu et nous clôturons à J+3.',
          name: 'Hannah Lindqvist',
          role: 'Directrice Financière (CFO)',
          company: 'Kestrel Freight Systems',
          outcome: 'Clôture réduite de 9 à 3 jours sur 4 filiales',
          avatar: '/src/assets/images/avatar_cfo_portrait_1796576149940.jpg',
        },
        {
          quote:
            'Nos commissaires aux comptes demandaient plus de 40 états justificatifs chaque trimestre. Avec Ledgerflow, chaque écriture embarque son empreinte bancaire et sa facture jointe.',
          name: 'Lukas Weber',
          role: 'VP Finance',
          company: 'Vektor Industrial Cloud',
          outcome: '52 heures économisées chaque mois pour une équipe de 4 personnes',
          avatar: '/src/assets/images/avatar_finance_director_1796576151332.jpg',
        },
      ],
    },
    roi: {
      kicker: 'Calculateur de ROI',
      heading: 'Estimez vos économies opérationnelles',
      subheading:
        'Ajustez votre volume mensuel d’écritures, la taille de votre équipe, le nombre d’entités et votre délai actuel de clôture pour modéliser votre gain annuel net.',
      sliders: {
        transactions: {
          label: 'Écritures Comptables Mensuelles',
          unit: 'lignes / mois',
        },
        teamSize: {
          label: 'Équipe Finance & Comptabilité',
          unit: 'ETP',
        },
        entities: {
          label: 'Entités Légales & Devises',
          unit: 'entités',
        },
        closeDays: {
          label: 'Délai Actuel de Clôture',
          unit: 'jours ouvrés',
        },
      },
      outputs: {
        annualSavings: 'Économie Nette Annuelle Estimée',
        annualSavingsNote: 'Après déduction de la licence annuelle Growth',
        hoursReclaimed: 'Heures Libérées par Mois',
        hoursUnit: 'h / mois',
        newCloseTime: 'Nouveau Cycle de Clôture',
        daysUnit: 'jours',
        fromDaysPrefix: 'contre',
        paybackPeriod: 'Retour sur Investissement',
        monthsUnit: 'mois',
        breakdownTitle: 'Décomposition de la Valeur Annuelle',
        laborSavedLabel: 'Temps équipe finance réalloué',
        errorAvoidanceLabel: 'Doublons & écarts de change évités',
        platformCostLabel: 'Investissement annuel Ledgerflow',
        netGainLabel: 'Gain financier net projeté',
        cta: 'Valider ce modèle avec un expert',
      },
    },
    pricing: {
      kicker: 'Tarification Transparente',
      heading: 'Des forfaits prévisibles adaptés à votre volume',
      subheading:
        'Chaque offre inclut le chiffrement bancaire, un accès illimité en lecture seule pour la direction et un déploiement ERP accompagné.',
      monthly: 'Mensuel',
      annual: 'Annuel',
      annualDiscount: '-20% annuel',
      perMonth: '/ mois',
      billedAnnually: 'facturé annuellement',
      customPrice: 'Sur mesure',
      tiers: [
        {
          id: 'starter',
          name: 'Starter',
          audience: 'Pour les équipes finance en amorçage',
          monthlyPrice: 490,
          annualPrice: 390,
          cta: 'Essai gratuit 14j',
          limits: [
            'Jusqu’à 2 entités & 10 comptes bancaires',
            '10 000 écritures automatisées / mois',
            'Synchronisation native Xero & QuickBooks',
            'Suivi hebdomadaire trésorerie & runway',
            'Support standard par e-mail & Slack',
          ],
        },
        {
          id: 'growth',
          name: 'Growth',
          audience: 'Pour les opérations multi-entités',
          monthlyPrice: 1290,
          annualPrice: 1030,
          cta: 'Essai gratuit 14j',
          highlighted: true,
          limits: [
            'Jusqu’à 8 entités & 38 devises',
            '75 000 écritures automatisées / mois',
            'Connecteurs NetSuite, SAP B1 & Stripe',
            'Éliminations intra-groupe automatisées',
            'Prévisions 13 semaines & alertes d’écarts',
          ],
        },
        {
          id: 'enterprise',
          name: 'Enterprise',
          audience: 'Pour les directions trésorerie & FP&A',
          monthlyPrice: null,
          annualPrice: null,
          cta: 'Demander un devis',
          limits: [
            'Entités, filiales et flux illimités',
            'Volume illimité & quotas API dédiés',
            'Connecteurs SAP S/4HANA, Workday & Oracle',
            'SAML SSO, SCIM & circuits de validation',
            'Architecte solutions dédié & SLA garanti',
          ],
        },
      ],
      matrixTitle: 'Comparatif Technique Détaillé',
      matrixFeatureCol: 'Fonctionnalité',
      matrixRows: [
        {
          feature: 'Entités légales incluses',
          starter: 'Jusqu’à 2',
          growth: 'Jusqu’à 8',
          enterprise: 'Illimité',
        },
        {
          feature: 'Rapprochements mensuels auto',
          starter: '10 000 lignes',
          growth: '75 000 lignes',
          enterprise: 'Illimité',
        },
        {
          feature: 'Consolidation multi-devises',
          starter: 'USD, EUR, GBP',
          growth: '38 devises (BCE/Fed)',
          enterprise: 'Taux de trésorerie personnalisés',
        },
        {
          feature: 'Intégrations ERP',
          starter: 'Xero, QuickBooks',
          growth: 'NetSuite, Xero, QBO, SAP B1',
          enterprise: 'SAP S/4HANA, Workday, Custom',
        },
        {
          feature: 'Piste d’audit & export SOC 2',
          starter: 'Rétention 1 an',
          growth: 'Rétention 5 ans',
          enterprise: 'Coffre immuable 7 ans',
        },
        {
          feature: 'Contrôle d’accès & SSO',
          starter: 'Droits par rôle',
          growth: 'RBAC + Google/Okta SSO',
          enterprise: 'SAML 2.0, SCIM & politiques',
        },
      ],
    },
    modal: {
      titleTrial: 'Démarrer votre essai Ledgerflow de 14 jours',
      titleDemo: 'Planifier une démonstration financière',
      subtitle: 'Connectez un bac à sable ou votre ERP réel en moins de 10 minutes sans équipe technique.',
      planLabel: 'Configuration sélectionnée',
      roiSummaryLabel: 'ROI estimé depuis le calculateur',
      nameLabel: 'Nom complet',
      namePlaceholder: 'Clara Hoffmann',
      emailLabel: 'E-mail professionnel',
      emailPlaceholder: 'clara@entreprise.fr',
      companyLabel: 'Entreprise',
      companyPlaceholder: 'Kestrel Systems SAS',
      erpLabel: 'Logiciel comptable / ERP principal',
      submit: 'Confirmer la demande',
      cancel: 'Annuler',
      errors: {
        nameRequired: 'Veuillez saisir votre nom complet.',
        emailInvalid: 'Veuillez saisir une adresse e-mail professionnelle valide.',
        companyRequired: 'Veuillez saisir le nom de votre entreprise.',
      },
      successTitle: 'Provisionnement de l’espace lancé',
      successBody:
        'Nous avons envoyé une invitation et le guide de connexion sandbox à votre adresse professionnelle. Un ingénieur solutions vous contactera sous un jour ouvré.',
      close: 'Revenir à la page',
    },
    footer: {
      tagline: 'Analytique financière déterministe et clôture continue pour les équipes B2B.',
      columns: {
        product: 'Plateforme',
        company: 'Ressources',
        compliance: 'Sécurité & Conformité',
      },
      links: {
        overview: 'Aperçu en direct',
        roi: 'Calculateur ROI',
        pricing: 'Tarifs',
        api: 'Capacités',
        security: 'SOC 2 Type II',
        privacy: 'Confidentialité',
        terms: 'Conditions',
      },
      complianceItems: ['SOC 2 Type II', 'ISO 27001', 'Conforme RGPD', 'Chiffrement AES-256'],
      copyright: '© 2026 Ledgerflow Financial Technologies Inc. Tous droits réservés.',
    },
  },
};
