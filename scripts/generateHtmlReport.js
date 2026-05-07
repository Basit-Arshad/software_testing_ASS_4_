const fs = require('fs');
const path = require('path');
const { generateTestReport, generateHTMLReport } = require('../src/reportGenerator');

const reportsDir = path.join(__dirname, '..', 'reports');
const reportPath = path.join(reportsDir, 'test-report.html');

if (!fs.existsSync(reportsDir)) {
  fs.mkdirSync(reportsDir, { recursive: true });
}

const reportData = generateTestReport();
const htmlReport = generateHTMLReport(reportData);

fs.writeFileSync(reportPath, htmlReport, 'utf8');

console.log(`HTML report generated: ${reportPath}`);
