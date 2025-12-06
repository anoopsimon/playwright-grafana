import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly runButton: Locator;
  readonly addButton: Locator;
  readonly statusPill: Locator;
  readonly log: Locator;
  readonly chart: Locator;
  readonly form: {
    title: Locator;
    value: Locator;
    status: Locator;
    submit: Locator;
    feedback: Locator;
  };
  readonly preview: Locator;

  constructor(page: Page) {
    this.page = page;
    this.runButton = page.getByTestId('cta-run');
    this.addButton = page.getByTestId('cta-add');
    this.statusPill = page.getByTestId('status-pill');
    this.log = page.getByTestId('status-log');
    this.chart = page.getByTestId('deploy-chart');
    this.form = {
      title: page.getByTestId('widget-title'),
      value: page.getByTestId('widget-value'),
      status: page.getByTestId('widget-status'),
      submit: page.getByTestId('submit-widget'),
      feedback: page.getByTestId('form-feedback'),
    };
    this.preview = page.getByTestId('widget-preview');
  }

  async goto() {
    await this.page.goto('/');
    await expect(this.statusPill).toBeVisible();
  }

  async runSyntheticCheck() {
    await this.runButton.click();
    await expect(this.log).toContainText('Kickoff synthetic');
    await expect(this.statusPill).toContainText(/Operational|Status/);
  }

  async addWidget(title: string, value: string, status: 'ok' | 'warn' | 'fail') {
    await this.addButton.click();
    await this.form.title.fill(title);
    await this.form.value.fill(value);
    await this.form.status.selectOption(status);
    await this.form.submit.click();
    await expect(this.preview).toContainText(title);
    await expect(this.form.feedback).toContainText('Widget added');
  }
}
