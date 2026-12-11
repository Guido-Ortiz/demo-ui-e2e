// Builds a Markdown summary from Playwright's JSON report and writes it to the
// GitHub Actions job summary ($GITHUB_STEP_SUMMARY), or to stdout when run locally.
import { appendFileSync, existsSync, readFileSync } from 'node:fs';

const reportPath = process.argv[2] ?? 'test-results/results.json';
const summaryPath = process.env.GITHUB_STEP_SUMMARY;

if (!existsSync(reportPath)) {
  console.error(`JSON report not found at ${reportPath}`);
  process.exit(1);
}

const report = JSON.parse(readFileSync(reportPath, 'utf8'));

const formatDuration = (ms) => {
  if (ms < 1000) return `${Math.round(ms)}ms`;
  const totalSeconds = Math.round(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return minutes ? `${minutes}m ${seconds}s` : `${seconds}s`;
};

const STATUS = {
  expected: '✅ Passed',
  unexpected: '❌ Failed',
  flaky: '⚠️ Flaky',
  skipped: '⏭️ Skipped',
};

const escapeCell = (text) => String(text).replace(/\|/g, '\\|');

// Flatten the nested suites into one row per test (one per project/browser).
const rows = [];
const walk = (suite, file) => {
  const currentFile = suite.file ?? file;
  for (const spec of suite.specs ?? []) {
    for (const test of spec.tests ?? []) {
      const duration = (test.results ?? []).reduce((sum, r) => sum + r.duration, 0);
      rows.push({
        title: spec.title,
        file: spec.file ?? currentFile,
        project: test.projectName,
        status: test.status,
        retries: Math.max((test.results ?? []).length - 1, 0),
        duration,
      });
    }
  }
  for (const child of suite.suites ?? []) walk(child, currentFile);
};
for (const suite of report.suites ?? []) walk(suite);

const count = (status) => rows.filter((r) => r.status === status).length;
const { duration: totalDuration } = report.stats;

const lines = [
  '## Playwright test results',
  '',
  '| Total | ✅ Passed | ❌ Failed | ⚠️ Flaky | ⏭️ Skipped | ⏱️ Duration |',
  '|---:|---:|---:|---:|---:|---:|',
  `| ${rows.length} | ${count('expected')} | ${count('unexpected')} | ${count('flaky')} | ${count('skipped')} | ${formatDuration(totalDuration)} |`,
  '',
  '### Tests',
  '',
  '| Status | Test | File | Project | Retries | Duration |',
  '|---|---|---|---|---:|---:|',
  ...rows.map(
    (r) =>
      `| ${STATUS[r.status] ?? r.status} | ${escapeCell(r.title)} | ${escapeCell(r.file)} | ${r.project} | ${r.retries} | ${formatDuration(r.duration)} |`,
  ),
  '',
];

const markdown = lines.join('\n');

if (summaryPath) {
  appendFileSync(summaryPath, markdown);
} else {
  console.log(markdown);
}
