import { expect, test } from '@playwright/test';
import { availablePets } from '../test-data/pets';
import { createPet } from '../utils/petstoreClient';


test('create 4 pets with available status', async ({ request }) => {
  for (const pet of availablePets) {
    const createdPet = await createPet(request, pet);

    expect(createdPet.id).toBe(pet.id);
    expect(createdPet.name).toBe(pet.name);
    expect(createdPet.photoUrls).toEqual(pet.photoUrls);
    expect(createdPet.status).toBe('available');
  }
});
