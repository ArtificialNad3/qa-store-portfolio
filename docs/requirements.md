# Store requirements and acceptance criteria

This is a fictional quote-only store. Requirements are defined for this lab, not a real client.

| ID | Requirement | Acceptance criteria |
|---|---|---|
| R1 | Browse and search | Three products: beans $15.99, mug $12.50, kit $50.00. Search is case-insensitive substring matching; no matches returns an empty list. |
| R2 | Validate carts | Nonempty item array, known unique product IDs, integer quantities 1–10 inclusive. Reject invalid items with 400. |
| R3 | Calculate prices | Server catalog prices are authoritative; ignore client-provided prices. All money is integer US cents. |
| R4 | Apply coupons | Empty/omitted/null coupon means no discount. Only exact SAVE10 is accepted. Discount is 10% of subtotal, rounded to nearest cent with halves up. Unknown coupons return 400. |
| R5 | Shipping | $5 below $50; free at or above $50, using subtotal before discounts. |
| R6 | Total | Subtotal minus discount plus shipping. Currency USD. Taxes excluded by design. |
| R7 | API errors | Malformed JSON returns 400; unknown routes return 404; quote request body over 10,000 decoded characters returns 413. |
| R8 | Browser experience | Search, quantities, coupon and quote work. Empty cart displays validation. Layout fits 390px viewport. Search retains selected quantities even if a product is hidden. |

Inventory, authentication, payment, order persistence, tax, currency conversion, and production security are out of scope. The server binds to localhost; do not deploy this toy application as a real shop.
