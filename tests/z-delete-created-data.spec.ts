import { expect, test } from '@playwright/test';
import { orders } from '../test-data/orders';
import { availablePets } from '../test-data/pets';
import { deleteOrder, deletePet, getOrder, getPet } from '../utils/petstoreClient';

test.describe('Petstore cleanup', () => {
  test('deletes all orders and verifies they cannot be retrieved', async ({ request }) => {
    for (const order of orders) {
      await deleteOrder(request, order.id);

      const response = await getOrder(request, order.id);
      expect(response.status()).toBe(404);
    }
  });

  test('deletes all pets and verifies they cannot be retrieved', async ({ request }) => {
    for (const pet of availablePets) {
      await deletePet(request, pet.id);

      const response = await getPet(request, pet.id);
      expect(response.status()).toBe(404);
    }
  });
});
