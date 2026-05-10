import { expect, test } from '@playwright/test';
import { orders, ordersPerPet } from '../test-data/orders';
import { availablePets } from '../test-data/pets';
import { createPet, placeOrder } from '../utils/petstoreClient';

test('places multiple orders for each created pet', async ({ request }) => {
  for (const pet of availablePets) {
    const createdPet = await createPet(request, pet);

    expect(createdPet.id).toBe(pet.id);
    expect(createdPet.status).toBe('available');
  }

  for (const order of orders) {
    const placedOrder = await placeOrder(request, order);

    expect(placedOrder.id).toBe(order.id);
    expect(placedOrder.petId).toBe(order.petId);
    expect(placedOrder.quantity).toBe(order.quantity);
    expect(placedOrder.status).toBe('placed');
    expect(placedOrder.complete).toBe(true);
  }

  expect(orders).toHaveLength(availablePets.length * ordersPerPet);
});
