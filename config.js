/* ==========================================================================
   India Home Edition — Invite Generator
   Single source of truth for template geometry and text placement.
   If the master poster artwork changes, update these numbers to match.
   ========================================================================== */

const INVITE_CONFIG = {
  // Master template image (bundled asset). This is the template's native
  // pixel resolution — the canvas is always created at exactly this size,
  // so preview and export are pixel-identical.
  // The image is embedded as a base64 data URI (assets/template-data.js)
  // rather than loaded by path. This keeps the canvas export untainted and
  // the app fully self-contained, whether it's opened directly as a file
  // or served from a webserver.
  template: {
    src: typeof TEMPLATE_DATA_URI !== 'undefined' ? TEMPLATE_DATA_URI : 'assets/template.png',
    width: 1121,
    height: 1403,
  },

  // The three personalization fields, in the order they appear on the
  // postcard's ruled lines (top to bottom).
  fields: [
    {
      key: 'clientName',
      inputId: 'clientName',
      label: 'CLIENT NAME',
      lineY: 699,       // y-coordinate of the dashed rule on the template
      x: 180,           // left edge, aligned with the rule's left edge
      maxWidth: 318,     // available width before the center divider
    },
    {
      key: 'brokerageFirm',
      inputId: 'brokerageFirm',
      label: 'BROKERAGE FIRM',
      lineY: 753,
      x: 180,
      maxWidth: 318,
    },
    {
      key: 'relationshipManager',
      inputId: 'relationshipManager',
      label: 'GODREJ RELATIONSHIP MANAGER',
      lineY: 807,
      x: 180,
      maxWidth: 318,
    },
  ],

  // Shared typographic rules for every field's label + value pair.
  text: {
    fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif',

    label: {
      offsetAboveLine: 34,   // baseline sits this many px above the rule
      maxSize: 12,
      minSize: 8,
      weight: 600,
      color: '#8a7d68',
      letterSpacing: 1.1,
      uppercase: true,
    },

    value: {
      offsetAboveLine: 9,    // baseline sits this many px above the rule
      maxSize: 23,
      minSize: 12,
      weight: 700,
      color: '#16213a',
      letterSpacing: 0,
    },
  },

  // Export settings.
  export: {
    jpgQuality: 0.95,
    filenamePrefix: 'India_Home_Edition',
    // Points-per-pixel used only to size the single-page PDF so it keeps
    // the template's exact proportions. The PDF page is a plain scale of
    // the native pixel canvas — no cropping, no letterboxing.
    pdfPointsPerPixel: 0.5,
  },
};
