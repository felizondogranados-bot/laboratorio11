#!/usr/bin/env node

/**
 * Script de Lighthouse Automatizado para Laboratorio 11
 * 
 * Uso:
 *   node lighthouse-test.js
 *   node lighthouse-test.js http://localhost:8080/index.html
 *   node lighthouse-test.js http://localhost:8080/index-optimizado.html
 */

const lighthouse = require('lighthouse');
const chromeLauncher = require('chrome-launcher');
const fs = require('fs');
const path = require('path');

// Colores para consola
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m'
};

function log(color, text) {
  console.log(`${colors[color]}${text}${colors.reset}`);
}

async function runLighthouse() {
  let chrome = null;
  const url = process.argv[2] || 'http://localhost:8080/index.html';

  try {
    log('cyan', '\n🚀 === LIGHTHOUSE TEST AUTOMATIZADO ===\n');
    log('blue', `📍 URL a analizar: ${url}\n`);

    log('cyan', '⏳ Iniciando Chrome...');
    chrome = await chromeLauncher.launch({
      chromeFlags: ['--headless', '--disable-gpu', '--no-sandbox']
    });

    const options = {
      logLevel: 'error',
      output: ['html', 'json'],
      onlyCategories: [
        'performance',
        'accessibility',
        'best-practices',
        'seo'
      ],
      port: chrome.port,
      formFactor: 'mobile',
      throttlingMethod: 'simulate'
    };

    log('cyan', '📊 Ejecutando análisis de Lighthouse...\n');
    const runnerResult = await lighthouse(url, options);

    // Parsear resultados
    const htmlReport = runnerResult.report[0];
    const jsonReport = JSON.parse(runnerResult.report[1]);

    // Guardar reportes
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const htmlFilename = `reporte-lighthouse-${timestamp}.html`;
    const jsonFilename = `reporte-lighthouse-${timestamp}.json`;

    fs.writeFileSync(htmlFilename, htmlReport);
    fs.writeFileSync(jsonFilename, JSON.stringify(jsonReport, null, 2));

    log('green', `✅ Reporte HTML: ${htmlFilename}`);
    log('green', `✅ Reporte JSON: ${jsonFilename}\n`);

    // Mostrar puntuaciones
    const scores = jsonReport.categories;
    const metrics = jsonReport.audits;

    log('cyan', '📈 PUNTUACIONES:\n');

    const performance = Math.round(scores.performance.score * 100);
    const accessibility = Math.round(scores.accessibility.score * 100);
    const bestPractices = Math.round(scores['best-practices'].score * 100);
    const seo = Math.round(scores.seo.score * 100);

    const printScore = (label, score) => {
      const status = score >= 90 ? '✅' : score >= 50 ? '⚠️' : '❌';
      const color = score >= 90 ? 'green' : score >= 50 ? 'yellow' : 'red';
      log(color, `  ${status} ${label}: ${score}/100`);
    };

    printScore('Performance', performance);
    printScore('Accessibility', accessibility);
    printScore('Best Practices', bestPractices);
    printScore('SEO', seo);

    // Core Web Vitals
    log('cyan', '\n⚡ CORE WEB VITALS:\n');

    const vitals = {
      'LCP (Largest Contentful Paint)': 'largest-contentful-paint',
      'CLS (Cumulative Layout Shift)': 'cumulative-layout-shift',
      'FID (First Input Delay)': 'first-input-delay',
      'FCP (First Contentful Paint)': 'first-contentful-paint',
      'Speed Index': 'speed-index'
    };

    Object.entries(vitals).forEach(([label, metric]) => {
      if (metrics[metric]) {
        const value = metrics[metric].displayValue;
        log('yellow', `  ⏱️  ${label}: ${value}`);
      }
    });

    // Oportunidades de mejora
    log('cyan', '\n🔧 OPORTUNIDADES DE MEJORA:\n');

    const opportunities = jsonReport.categories.performance.auditRefs
      .filter(ref => metrics[ref.id].score < 1)
      .slice(0, 5);

    if (opportunities.length > 0) {
      opportunities.forEach((opp, index) => {
        const audit = metrics[opp.id];
        log('yellow', `  ${index + 1}. ${audit.title}`);
        if (audit.description) {
          log('yellow', `     → ${audit.description.substring(0, 80)}...`);
        }
      });
    } else {
      log('green', '  ✅ No hay oportunidades críticas de mejora');
    }

    // Resumen final
    log('cyan', '\n📊 RESUMEN:\n');
    const avgScore = (performance + accessibility + bestPractices + seo) / 4;
    const allGood = [performance, accessibility, bestPractices, seo].every(s => s >= 90);

    if (allGood) {
      log('green', `  ✅ ¡Excelente! Puntuación promedio: ${Math.round(avgScore)}/100`);
    } else {
      log('yellow', `  ⚠️  Puntuación promedio: ${Math.round(avgScore)}/100`);
    }

    log('blue', '\n💡 Consejos para mejorar:');
    log('blue', '   1. Minificar CSS y JavaScript');
    log('blue', '   2. Comprimir imágenes');
    log('blue', '   3. Habilitar lazy loading');
    log('blue', '   4. Usar CDN para recursos estáticos');
    log('blue', '   5. Implementar caching');
    log('blue', '\n');

  } catch (error) {
    log('red', `\n❌ Error: ${error.message}\n`);
    process.exit(1);
  } finally {
    if (chrome) {
      await chrome.kill();
    }
  }
}

// Ejecutar
runLighthouse();
