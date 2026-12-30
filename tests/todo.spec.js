import { test, expect } from '@playwright/test';

test('test to- do app @sandy', async ({ page }) => {
  await page.goto('https://todomvc.com/examples/react/dist/');
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').dblclick();
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').click();
  await page.getByTestId('text-input').fill('buy groceries');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('go for walk');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('rest');
  await page.getByTestId('text-input').press('Enter');
  await page.getByTestId('text-input').fill('play');
  await page.getByTestId('text-input').press('Enter');
  await page.getByRole('listitem').filter({ hasText: 'buy groceries' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('listitem').filter({ hasText: 'go for walk' }).getByTestId('todo-item-toggle').check();
  await page.getByRole('link', { name: 'Active' }).click();
  await page.getByRole('link', { name: 'Completed' }).click();
  await page.getByRole('button', { name: 'Clear completed' }).click();
  await page.getByRole('link', { name: 'Active' }).click();
  await expect(page.getByTestId('text-input')).toBeVisible();
  await page.getByRole('link', { name: 'All' }).click();
  await page.getByRole('link', { name: 'All' }).click();
 // Show all todos
await page.getByRole('link', { name: 'All' }).click();
await page.getByRole('link', { name: 'All' }).click();

const restTodo = page.getByRole('listitem')
  .filter({ hasText: /^rest$/ });

await expect(restTodo).toBeVisible();

await restTodo.getByTestId('todo-item-toggle').check();
  await page.getByRole('link', { name: 'All' }).click();
  await page.getByRole('button', { name: 'Clear completed' }).click();
  await page.getByRole('link', { name: 'Completed' }).click();
  await page.getByRole('link', { name: 'Active' }).click();
  await expect(page.getByTestId('footer-navigation')).toContainText('Completed');
  await expect(page.getByTestId('todo-item-toggle')).toBeVisible();
});