import { APIRequestContext, expect } from '@playwright/test';

export type Pet = {
  id: number;
  name: string;
  photoUrls: string[];
  status: 'available' | 'pending' | 'sold';
};

export type Order = {
  id: number;
  petId: number;
  quantity: number;
  shipDate: string;
  status: 'placed' | 'approved' | 'delivered';
  complete: boolean;
};

const deleteRequestHeaders = {
  api_key: 'special-key',
};

const deleteRetryLimit = 3;
const deleteRetryDelayMs = 500;

async function wait(milliseconds: number) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function deleteResourceWithRetry(
  request: APIRequestContext,
  endpoint: string,
  resourceName: string,
) {
  let lastError = '';

  for (let attempt = 1; attempt <= deleteRetryLimit; attempt += 1) {
    try {
      const response = await request.delete(endpoint, {
        headers: deleteRequestHeaders,
      });
      const status = response.status();

      if ([200, 404].includes(status)) {
        return;
      }

      lastError = `${resourceName} delete returned ${status}: ${await response.text()}`;
    } catch (error) {
      lastError = `${resourceName} delete request failed: ${String(error)}`;
    }

    if (attempt < deleteRetryLimit) {
      await wait(deleteRetryDelayMs);
    }
  }

  throw new Error(`Unable to delete ${resourceName} after ${deleteRetryLimit} attempts. ${lastError}`);
}

export async function createPet(request: APIRequestContext, pet: Pet) {
  const response = await request.post('pet', {
    data: pet,
  });

  expect(response.status()).toBe(200);

  return response.json();
}

export async function placeOrder(request: APIRequestContext, order: Order) {
  const response = await request.post('store/order', {
    data: order,
  });

  expect(response.status()).toBe(200);

  return response.json();
}

export async function getOrder(request: APIRequestContext, orderId: number) {
  return request.get(`store/order/${orderId}`);
}

export async function getPet(request: APIRequestContext, petId: number) {
  return request.get(`pet/${petId}`);
}

export async function deleteOrder(request: APIRequestContext, orderId: number) {
  await deleteResourceWithRetry(request, `store/order/${orderId}`, `order ${orderId}`);
}

export async function deletePet(request: APIRequestContext, petId: number) {
  await deleteResourceWithRetry(request, `pet/${petId}`, `pet ${petId}`);
}
