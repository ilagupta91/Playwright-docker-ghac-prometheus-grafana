import { Reporter, TestCase, TestResult } from '@playwright/test/reporter';
import { classifyFailure } from '../core/failureClassifier';
import { recordFailure } from '../core/flakyTracker';

class CustomReporter implements Reporter {

  onTestEnd(test: TestCase, result: TestResult) {

    if (result.status === 'failed') {

      const errorMessage = result.error?.message || '';
      const failureType = classifyFailure(errorMessage);

      console.log(`Failure Type: ${failureType}`);

      recordFailure(test.title, failureType);
    }
  }
}

export default CustomReporter;
