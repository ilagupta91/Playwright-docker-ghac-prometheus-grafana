import { Reporter, TestCase, TestResult } from '@playwright/test/reporter';
import { totalTests } from './metricsServer';

class PrometheusReporter implements Reporter {

  onTestEnd(test: TestCase, result: TestResult) {
    totalTests.inc({ status: result.status });
  }

  onEnd() {
    console.log('Playwright run completed');
  }
}

export default PrometheusReporter;
