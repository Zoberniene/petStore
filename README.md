## Automated Test Cases

- Create 4 pets with status `available`.
- Place multiple orders for each created pet.
- Delete all orders created during the test run.
- Delete all pets created during the test run.
- Verify deleted orders and pets cannot be retrieved and return `404`.

## Additional Test Cases

These scenarios are not automated yet, but could be tested:
1. Positive scenarios:
    - Create a pet with all Swagger fields: `id`, `category`, `name`, `photoUrls`, `tags`, and `status`.
    - Create a pet with only mandatory Swagger fields.
    - Update created pet, e.g. update pet status from `available` to `sold`.
    - Retrieve created pet using `GET /pet/{petId}` and verify all fields are correct.
    - Find pets by status using `GET /pet/findByStatus?status=available`.
    - Retrieve a created order using `GET /store/order/{orderId}`.
2. Negative scenarios:
    - Create a pet without all mandatory Swagger fields.
    - Place an order without all mandatory Swagger fields.
    - Delete pet without all mandatory Swagger fields.
    - Delete order without all mandatory Swagger fields.
    - Create a pet with invalid field, e.g. add quantity.
    - Create a pet with an invalid field type, for example `id` as text.
    - Place order with invalid field, e.g. add tags.
    - Create a pet with invalid `status`.
    - Place an order for a non-existing pet ID.
    - Delete a pet with an invalid or non-existing ID and verify the error response.
    - Place an order with invalid `quantity`, for example `0` or a negative number.
    - Place an order with invalid `status`, for example `cancelled`.
    - Delete a non-existing order and verify response status `404`.
    - Verify deleting a pet without `api_key`.
    - Verify deleting a pet with an invalid `api_key`.
3. Edge cases:
    - Create a pet with a duplicate `id` and verify whether the existing resource is updated, overwritten, or left unchanged.
    - Place an order with a duplicate `id` and verify whether the existing resource is updated, overwritten, or left unchanged.
    - Verify cleanup is idempotent by deleting the same pet or order twice.
