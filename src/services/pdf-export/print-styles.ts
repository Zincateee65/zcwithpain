/* ==========================================================================
   Zincate PDF Export — Self-Contained HNUE A4 12pt Print Stylesheet
   ========================================================================== */

export function buildPrintStyles(): string {
  const bodyPt = '12pt';
  const footerPt = '10pt';
  const orgPt = '11pt';
  const examTitlePt = '12pt';
  const examCoursePt = '11.5pt';
  const examMetaPt = '11pt';
  const partNotePt = '11pt';
  const smallNotePt = '10.5pt';
  const akHeadingPt = '12.5pt';
  const akSubPt = '11pt';
  const akSubHeadPt = '11pt';
  const akTablePt = '10.5pt';
  const akTfRowPt = '11pt';
  const akNotePt = '10pt';
  const expHeadPt = '11.5pt';
  const expBodyPt = '10.5pt';
  const expTakePt = '10pt';
  const qMarginBot = '5pt';
  const tfMarginBot = '7pt';
  const tfTaskIndent = '18pt';
  const tfStmtIndent = '20pt';
  const tfStmtMargin = '1.5pt';
  const optInlineIndent = '16pt';
  const optKey2W = '17pt';
  const optColGapW = '27pt';
  const optKey1W = '20pt';
  return `
@page {
  size: A4 portrait;
  margin: 1.3cm 1.4cm 1.5cm 1.8cm;
  @top-left { content: none; }
  @top-right { content: none; }
  @bottom-center {
    content: "Trang " counter(page) " / " counter(pages);
    font-family: "Times New Roman", Times, "Liberation Serif", serif;
    font-size: ${footerPt};
    color: #000000;
  }
}

* { box-sizing: border-box; }

html, body {
  margin: 0; padding: 0;
  background: #ffffff !important; color: #000000 !important;
  font-family: "Times New Roman", Times, "Liberation Serif", serif;
  font-size: ${bodyPt}; line-height: 1.28;
  -webkit-print-color-adjust: exact; print-color-adjust: exact;
}

.exam-doc {
  display: block; width: 100%;
  background: #ffffff; color: #000000;
  font-family: "Times New Roman", Times, "Liberation Serif", serif;
  font-size: ${bodyPt}; line-height: 1.28;
}

table {
  border-collapse: collapse; width: 100%;
  font-family: "Times New Roman", Times, "Liberation Serif", serif;
  font-size: ${bodyPt}; color: #000000;
}

.katex { font-size: 1.04em !important; color: #000000 !important; line-height: 1.25; }
.katex-display { margin: 4pt 0 !important; }

.header-table { width: 100%; border: 0; margin: 0 0 4pt; table-layout: fixed; }
.header-left { width: 43%; text-align: center; vertical-align: top; padding: 0 4pt 0 0; }
.header-right { width: 57%; text-align: center; vertical-align: top; padding: 0 0 0 4pt; }
.org-top { font-size: ${orgPt}; font-weight: normal; text-transform: uppercase; line-height: 1.25; }
.org-main { font-size: ${orgPt}; font-weight: bold; text-transform: uppercase; line-height: 1.25; }
.org-rule { width: 38%; border-bottom: 0.75pt solid #000000; margin: 3pt auto 0; height: 0; }
.exam-title { font-size: ${examTitlePt}; font-weight: bold; text-transform: uppercase; line-height: 1.25; }
.exam-course { font-size: ${examCoursePt}; font-weight: bold; line-height: 1.3; margin-top: 1pt; }
.exam-time { font-size: ${examMetaPt}; font-weight: normal; line-height: 1.3; margin-top: 1pt; }
.exam-code-box {
  display: inline-block; font-size: ${examMetaPt}; font-weight: bold;
  border: 0.9pt solid #000000; padding: 1.5pt 9pt; margin-top: 3pt; line-height: 1.25;
}

.candidate-bar { display: block; border-bottom: 0.75pt solid #000000; padding: 3pt 0 4pt; margin: 1pt 0 7pt; }
.candidate-table { width: 100%; border: 0; font-size: ${bodyPt}; line-height: 1.25; }
.candidate-table td { padding: 0; vertical-align: bottom; white-space: nowrap; }
.cand-dots { width: 100%; border-bottom: 0.65pt dotted #000000; height: 11pt; }
.cand-gap { width: 8pt; } .cand-name-fill { width: 46%; } .cand-id-fill { width: 20%; } .cand-room-fill { width: 10%; }

.section-header {
  display: block; margin: 7pt 0 4pt;
  break-inside: avoid; page-break-inside: avoid;
  break-after: avoid; page-break-after: avoid;
}
.part-heading {
  display: block; font-size: ${bodyPt}; font-weight: bold; text-transform: uppercase;
  margin: 0 0 2pt; padding-bottom: 1.5pt; border-bottom: 0.6pt solid #000000;
}
.part-note { display: block; font-size: ${partNotePt}; margin: 0; text-align: justify; line-height: 1.25; }

.q-item { display: block; margin: 0 0 ${qMarginBot}; }
.q-mcq { display: block; margin: 0 0 ${qMarginBot}; break-inside: auto; page-break-inside: auto; }
.q-mcq--compact { break-inside: avoid; page-break-inside: avoid; }
.q-context {
  display: block; font-size: ${bodyPt}; line-height: 1.28; text-align: justify;
  hyphens: none; margin: 0 0 2pt; break-inside: auto; page-break-inside: auto; orphans: 3; widows: 3;
}
.ctx-para { display: block; margin: 0 0 2pt; orphans: 3; widows: 3; }
.ctx-lead { break-after: avoid; page-break-after: avoid; }
.ctx-table {
  width: 100%; border-collapse: collapse; margin: 3pt 0 4pt;
  font-size: 11pt; line-height: 1.25; break-inside: auto; page-break-inside: auto;
}
.ctx-table thead { display: table-header-group; }
.ctx-table tr { break-inside: avoid; page-break-inside: avoid; }
.ctx-table th, .ctx-table td {
  border: 0.6pt solid #000000; padding: 2.5pt 4pt; vertical-align: top; text-align: left; color: #000000;
}
.ctx-table th { background: #f2f2f2 !important; font-weight: bold; text-align: center; }

.essay-q-item { margin: 0 0 8pt; }
.mp-q-item { margin: 0 0 10pt; }
.q-stem, .mp-q-head, .stmt-para, .stmt-lead {
  display: block; font-size: ${bodyPt}; line-height: 1.28; text-align: justify;
  hyphens: none; -webkit-hyphens: none; margin: 0 0 2pt;
}
.q-stem, .mp-q-head {
  break-inside: avoid; page-break-inside: avoid;
  break-after: avoid; page-break-after: avoid;
}
.print-q-statement {
  display: block; border: 0.6pt solid #000000; padding: 5pt 8pt; margin: 4pt 0 2pt;
  text-align: justify; hyphens: none; break-inside: avoid; page-break-inside: avoid;
}
.print-figure { display: block; text-align: center; margin: 6pt auto 2pt; break-inside: avoid; page-break-inside: avoid; }
.print-figure img {
  max-width: 78%; max-height: 6.2cm; width: auto; height: auto; display: inline-block;
  border: 0.5pt solid #888888; padding: 3pt; background: #ffffff;
}
.print-fig-caption { font-size: 10.5pt; font-style: italic; margin-top: 2pt; text-align: center; }
.q-stem strong, .clause-ref, .clause-num { font-weight: bold; }

.sub-table { width: 100%; border: 0; margin: 2pt 0 0; }
.sub-table td { padding: 1.5pt 0; vertical-align: top; font-size: ${bodyPt}; line-height: 1.28; color: #000000; }
.sub-key { width: 24pt; font-weight: bold; white-space: nowrap; padding-right: 4pt !important; }
.sub-val { text-align: justify; hyphens: none; -webkit-hyphens: none; }
.sol-line { display: block; margin: 0 0 2.5pt; text-align: justify; hyphens: none; }

.opts-table { width: 100%; border: 0; margin: 2pt 0 0; font-size: ${bodyPt}; line-height: 1.28; break-inside: auto; page-break-inside: auto; }
.opts-table tr { break-inside: avoid; page-break-inside: avoid; }
.opts-table td { padding: 0.5pt 0; vertical-align: top; font-size: ${bodyPt}; line-height: 1.28; color: #000000; }
.opts-4col { table-layout: fixed; }
.opt-cell-4 { width: 25%; padding: 0.5pt 4pt 0.5pt 0 !important; text-align: left; hyphens: none; }
.opt-inline-wrap { display: block; padding-left: ${optInlineIndent}; text-indent: -${optInlineIndent}; }
.opt-inline-key { font-weight: bold; }
.opts-2col { table-layout: fixed; }
.opt-key-2 { width: ${optKey2W}; font-weight: bold; white-space: nowrap; padding-right: 2pt !important; }
.opt-col-gap { padding-left: 10pt !important; width: ${optColGapW}; }
.opt-val-2 { text-align: justify; hyphens: none; padding-right: 4pt !important; }
.q-opt {
  display: block; font-size: ${bodyPt}; line-height: 1.28; text-align: justify;
  hyphens: none; -webkit-hyphens: none; padding-left: ${optKey1W}; text-indent: -${optKey1W};
  margin: 1.5pt 0; break-inside: avoid; page-break-inside: avoid;
}
.q-opt-key { display: inline-block; width: ${optKey1W}; text-indent: 0; font-weight: bold; }

.tf-item { display: block; margin: 0 0 ${tfMarginBot}; }
.tf-context { display: block; font-size: ${bodyPt}; line-height: 1.28; text-align: justify; hyphens: none; margin: 0 0 1.5pt; orphans: 3; widows: 3; }
.tf-task {
  display: block; font-size: ${bodyPt}; line-height: 1.28; text-align: justify;
  hyphens: none; -webkit-hyphens: none; padding-left: ${tfTaskIndent}; text-indent: -${tfTaskIndent};
  margin: 1pt 0; break-inside: avoid; page-break-inside: avoid;
}
.tf-task-num, .tf-task-bullet-print { display: inline-block; width: ${tfTaskIndent}; text-indent: 0; font-weight: bold; }
.tf-task-label-print { font-weight: bold; }
.tf-prompt {
  display: block; font-size: ${bodyPt}; font-weight: bold; font-style: italic;
  line-height: 1.28; margin: 2pt 0 2pt; text-align: justify; break-after: avoid; page-break-after: avoid;
}
.tf-stmt {
  display: block; font-size: ${bodyPt}; line-height: 1.28; text-align: justify;
  hyphens: none; -webkit-hyphens: none; padding-left: ${tfStmtIndent}; text-indent: -${tfStmtIndent};
  margin: ${tfStmtMargin} 0; break-inside: avoid; page-break-inside: avoid;
}
.tf-stmt-key { display: inline-block; width: ${tfStmtIndent}; text-indent: 0; font-weight: bold; }

.cluster-block { display: block; margin-top: 6pt; }
.cluster-lead {
  display: block; font-size: ${bodyPt}; font-weight: bold; font-style: italic;
  line-height: 1.28; text-align: justify; hyphens: none; margin: 6pt 0 3pt; break-after: avoid; page-break-after: avoid;
}
.passage-box {
  display: block; border: 0.75pt solid #000000; padding: 6pt 8pt; margin: 2pt 0 5pt;
  background: #ffffff; color: #000000; font-size: ${bodyPt}; line-height: 1.28;
  text-align: justify; hyphens: none; orphans: 3; widows: 3;
}
.passage-text { display: block; margin: 0; font-size: ${bodyPt}; line-height: 1.28; text-align: justify; hyphens: none; orphans: 3; widows: 3; }
.passage-source { display: block; margin-top: 3pt; font-size: ${smallNotePt}; font-style: italic; text-align: right; line-height: 1.25; }

.exam-end-block { display: block; text-align: center; margin-top: 12pt; break-inside: avoid; page-break-inside: avoid; }
.exam-end-mark { font-size: ${bodyPt}; font-weight: bold; letter-spacing: 0.4pt; }
.exam-end-note { font-size: ${smallNotePt}; font-style: italic; margin-top: 3pt; }

.answer-key-page { display: block; page-break-before: always; break-before: page; color: #000000; background: #ffffff; }
.ak-heading {
  font-size: ${akHeadingPt}; font-weight: bold; text-align: center; text-transform: uppercase;
  margin: 0 0 4pt; line-height: 1.3; break-after: avoid; page-break-after: avoid;
}
.ak-sub { font-size: ${akSubPt}; font-style: italic; text-align: center; margin: 0 0 10pt; break-after: avoid; page-break-after: avoid; }
.ak-sub-heading { font-size: ${akSubHeadPt}; font-weight: bold; margin: 8pt 0 4pt; break-after: avoid; page-break-after: avoid; }
.ak-table {
  width: 100%; border-collapse: collapse; margin: 0 0 10pt; table-layout: fixed;
  font-size: ${akTablePt}; break-inside: avoid; page-break-inside: avoid;
}
.ak-th, .ak-td { border: 0.75pt solid #000000; padding: 3.5pt 5pt; text-align: center; vertical-align: middle; line-height: 1.28; color: #000000; }
.ak-th { background: #f2f2f2 !important; font-weight: bold; }
.ak-num { width: 10%; } .ak-ans { width: 15%; font-weight: bold; }
.ak-tf-list { display: block; margin: 0 0 8pt; break-inside: avoid; page-break-inside: avoid; }
.ak-tf-row { display: block; font-size: ${akTfRowPt}; line-height: 1.4; margin: 2pt 0; }
.ak-note { font-size: ${akNotePt}; margin: 0 0 10pt; text-align: justify; }
.rubric-ul { margin: 0; padding-left: 14pt; font-size: 11pt; line-height: 1.32; }
.rubric-ul li { margin: 1.5pt 0; text-align: justify; }
.exp-section { display: block; margin-top: 12pt; }
.exp-heading {
  font-size: ${expHeadPt}; font-weight: bold; text-transform: uppercase;
  border-bottom: 0.75pt solid #000000; padding-bottom: 3pt; margin: 0 0 8pt; break-after: avoid; page-break-after: avoid;
}
.exp-item {
  display: block; font-size: ${expBodyPt}; line-height: 1.35; text-align: justify;
  hyphens: none; margin: 0 0 5pt; break-inside: avoid; page-break-inside: avoid;
}
.exp-tf-group { display: block; margin: 0 0 8pt; padding-top: 4pt; border-top: 0.5pt dashed #666666; }
.exp-tf-head { font-size: ${expBodyPt}; margin: 0 0 3pt; break-after: avoid; page-break-after: avoid; }
.exp-tf-line { padding-left: 10pt; margin: 0 0 2.5pt; }
.exp-takeaway { font-size: ${expTakePt}; font-style: italic; margin: 3pt 0 0 10pt; text-align: justify; }

.essay-sol-block, .mp-sol-block {
  display: block; margin: 0 0 10pt; padding-bottom: 6pt; border-bottom: 0.5pt dashed #666666;
  font-size: 11pt; line-height: 1.35;
}
.essay-sol-head, .mp-sol-head { font-size: 11.5pt; margin: 0 0 3pt; break-after: avoid; page-break-after: avoid; }
.essay-ans-body ul, .essay-ans-example ul { margin: 2pt 0 4pt; padding-left: 16pt; }
.essay-ans-body li, .essay-ans-example li { margin: 1.5pt 0; text-align: justify; }
.essay-ans-example { margin-top: 4pt; padding: 4pt 7pt; border-left: 1.5pt solid #000000; font-size: 11pt; text-align: justify; }
.essay-ans-step { margin: 4pt 0; break-inside: avoid; page-break-inside: avoid; }
.essay-ans-step-label { font-size: 11pt; margin-bottom: 2pt; }

.essay-dlg, .essay-dlg-row {
  display: block !important; margin: 2pt 0 !important; padding: 0 !important;
  background: transparent !important; border: 0 !important;
}
.dlg-role {
  display: inline !important; font-weight: bold !important; color: #000000 !important;
  background: transparent !important; border: 0 !important; padding: 0 4pt 0 0 !important;
}
.dlg-role::after { content: ":"; }
.dlg-msg {
  display: inline !important; color: #000000 !important; background: transparent !important;
  border: 0 !important; padding: 0 !important; text-align: justify;
}

.mp-sol-body .sub-table td, .mp-sol-body .stmt-para, .mp-sol-body .stmt-lead, .mp-sol-body .sol-line {
  font-size: 11pt; line-height: 1.35;
}

@media print {
  html, body { background: #ffffff !important; color: #000000 !important; }
  .q-mcq--compact, .q-stem, .q-opt, .opts-table tr, .ctx-table tr, .tf-task, .tf-stmt,
  .sub-table tr, .print-q-statement, .print-figure, .exam-end-block, .ak-table, .exp-item {
    break-inside: avoid; page-break-inside: avoid;
  }
  .section-header, .cluster-lead, .tf-prompt, .q-stem, .mp-q-head, .ak-heading, .ak-sub-heading,
  .exp-heading, .exp-tf-head, .essay-sol-head, .mp-sol-head {
    break-after: avoid; page-break-after: avoid;
  }
}
`;
}
