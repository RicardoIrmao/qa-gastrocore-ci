
import { test, expect } from '@playwright/test';

test.describe('GastroCore Lab - Acesso público', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  // Cenário 1: verificar o carregamento da tela inicial
  test('deve apresentar as opções de acesso', async ({ page }) => {
    await expect(
      page.getByRole('button', { name: 'Escritório' })
    ).toBeVisible();

    await expect(
      page.getByRole('button', { name: 'Cozinha PIN' })
    ).toBeVisible();

    await expect(
      page.getByRole('button', { name: 'Novo Acesso' })
    ).toBeVisible();
  });

  // Cenário 2: verificar a alternância entre os tipos de acesso
  test('deve permitir alternar entre Escritório e Cozinha PIN', async ({ page }) => {
    await page.getByRole('button', { name: 'Escritório' }).click();

    await expect(
      page.getByRole('button', { name: 'Cozinha PIN' })
    ).toBeVisible();

    await page.getByRole('button', { name: 'Cozinha PIN' }).click();

    await expect(
      page.getByRole('button', { name: 'Escritório' })
    ).toBeVisible();
  });

  // Cenário 3: verificar a opção Novo Acesso
  test('deve permitir selecionar a opção Novo Acesso', async ({ page }) => {
    await page.getByRole('button', { name: 'Novo Acesso' }).click();

    await expect(
      page.getByRole('button', { name: 'Novo Acesso' })
    ).toBeVisible();
  });

});
