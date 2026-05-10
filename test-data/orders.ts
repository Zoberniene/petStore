import { availablePets } from './pets';
import { Order } from '../utils/petstoreClient';

export const ordersPerPet = 2;
let nextOrderId = 1;

export const orders: Order[] = availablePets.flatMap((pet) =>
  Array.from({ length: ordersPerPet }, (_, index) => ({
    id: nextOrderId++,
    petId: pet.id,
    quantity: index + 1,
    shipDate: new Date().toISOString(),
    status: 'placed',
    complete: true,
  })),
);
