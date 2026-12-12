// LWC Dojo placeholder for the Chart.js distribution loaded by c-ops-dashboard.
// The repo keeps the clone light, so this file ships instead of the full
// library. The dashboard degrades gracefully without Chart.js: renderChart()
// always paints its canvas and aggregates, and only uses window.Chart when
// present (see force-app/main/default/lwc/opsDashboard/opsDashboard.js).
// For production charts, replace this file's contents with the Chart.js
// distribution (https://www.chartjs.org) and redeploy. The real library needs
// Trusted Mode; see docs/projects/23-realtime-ops-dashboard/README.md.
window.DojoChartPlaceholder = true;
