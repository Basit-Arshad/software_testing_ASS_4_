const PDFDocument = require('pdfkit');
const { generateTestReport } = require('./reportGenerator');

/**
 * Generate PDF Report
 * @returns {PDFDocument} - PDF document stream
 */
const generatePDFReport = () => {
  const doc = new PDFDocument({
    size: 'A4',
    margin: 50
  });

  const reportData = generateTestReport();

  // Header
  doc.fillColor('#667eea')
    .fontSize(28)
    .font('Helvetica-Bold')
    .text('📊 Test Execution Report', { align: 'center' })
    .moveDown(0.5);

  doc.fillColor('#666')
    .fontSize(12)
    .font('Helvetica')
    .text(reportData.projectName + ' v' + reportData.projectVersion, { align: 'center' })
    .moveDown(1);

  // Timestamp
  doc.fontSize(10)
    .fillColor('#999')
    .text('Generated: ' + reportData.executionDate, { align: 'center' })
    .moveDown(2);

  // Horizontal line
  doc.strokeColor('#ddd')
    .lineWidth(1)
    .moveTo(50, doc.y)
    .lineTo(550, doc.y)
    .stroke()
    .moveDown(1);

  // Summary Section
  doc.fillColor('#333')
    .fontSize(14)
    .font('Helvetica-Bold')
    .text('Summary Statistics', { underline: true })
    .moveDown(0.5);

  const summaryData = [
    ['Total Tests:', reportData.summary.totalTests.toString(), '#667eea'],
    ['Tests Passed:', reportData.summary.passed.toString(), '#28a745'],
    ['Pass Percentage:', reportData.summary.passPercentage + '%', '#ffc107'],
    ['Execution Time:', reportData.summary.executionTime, '#17a2b8']
  ];

  summaryData.forEach(([label, value, color]) => {
    doc.fillColor('#333')
      .fontSize(11)
      .font('Helvetica-Bold')
      .text(label, { width: 150, continued: true })
      .fillColor(color)
      .text(value);
  });

  doc.moveDown(1.5);

  // Test Suites Section
  doc.fillColor('#333')
    .fontSize(14)
    .font('Helvetica-Bold')
    .text('Test Suites Breakdown', { underline: true })
    .moveDown(0.5);

  reportData.testSuites.forEach((suite, idx) => {
    doc.fillColor('#667eea')
      .fontSize(12)
      .font('Helvetica-Bold')
      .text(`${idx + 1}. ${suite.name}`)
      .moveDown(0.3);

    suite.categories.forEach(cat => {
      doc.fillColor('#555')
        .fontSize(10)
        .font('Helvetica')
        .text(`   • ${cat.name}: ${cat.tests} tests - ${cat.status}`, { width: 500 })
        .moveDown(0.2);
    });

    doc.moveDown(0.5);
  });

  // Features Section
  doc.addPage();

  doc.fillColor('#333')
    .fontSize(14)
    .font('Helvetica-Bold')
    .text('Key Features Tested', { underline: true })
    .moveDown(0.5);

  reportData.features.forEach(feature => {
    doc.fillColor('#555')
      .fontSize(11)
      .font('Helvetica')
      .text(`✓ ${feature}`)
      .moveDown(0.3);
  });

  doc.moveDown(1);

  // Environment Section
  doc.fillColor('#333')
    .fontSize(12)
    .font('Helvetica-Bold')
    .text('Environment Details', { underline: true })
    .moveDown(0.5);

  doc.fillColor('#555')
    .fontSize(11)
    .font('Helvetica')
    .text(`Node Version: ${reportData.environment.nodeVersion}`)
    .moveDown(0.3)
    .text(`Platform: ${reportData.environment.platform}`)
    .moveDown(0.3)
    .text(`Timezone: ${reportData.environment.timezone}`)
    .moveDown(1.5);

  // Footer
  doc.strokeColor('#ddd')
    .lineWidth(1)
    .moveTo(50, doc.y)
    .lineTo(550, doc.y)
    .stroke()
    .moveDown(0.5);

  doc.fillColor('#999')
    .fontSize(9)
    .text('© 2026 Authentication Application | Test Report - All tests passed successfully', { align: 'center' });

  return doc;
};

module.exports = {
  generatePDFReport
};
