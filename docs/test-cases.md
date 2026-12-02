# Executable API test cases

Source: tests/cases.mjs. Every case exercises HTTP, not an internal calculator function. Inputs and assertions below are generated from the executable cases. Execution status is in evidence/, not inferred from this plan.

| ID | Requirement | Scenario | Request | Expected |
|---|---|---|---|---|
| API-01 | R1 | Catalog has three products | GET /api/products "" | HTTP 200; length 3 |
| API-02 | R1 | Search ignores case | GET /api/products?q=COFFEE "" | HTTP 200; length 1 |
| API-03 | R1 | Search no matches | GET /api/products?q=zzz "" | HTTP 200; length 0 |
| API-04 | R7 | Unknown route | GET /api/missing "" | HTTP 404; {} |
| API-05 | R3–R6 | Single beans | POST /api/quote {"items":[{"id":"beans","quantity":1}],"coupon":""} | HTTP 200; {"subtotal":1599,"discount":0,"shipping":500,"total":2099,"currency":"USD"} |
| API-06 | R3–R6 | Multiple products | POST /api/quote {"items":[{"id":"beans","quantity":1},{"id":"mug","quantity":2}],"coupon":""} | HTTP 200; {"subtotal":4099,"total":4599} |
| API-07 | R3–R6 | Shipping below threshold | POST /api/quote {"items":[{"id":"mug","quantity":3}],"coupon":""} | HTTP 200; {"shipping":500} |
| API-08 | R3–R6 | Shipping exactly at threshold | POST /api/quote {"items":[{"id":"kit","quantity":1}],"coupon":""} | HTTP 200; {"shipping":0,"total":5000} |
| API-09 | R3–R6 | Shipping above threshold | POST /api/quote {"items":[{"id":"kit","quantity":2}],"coupon":""} | HTTP 200; {"shipping":0,"total":10000} |
| API-10 | R3–R6 | Discount rounds to nearest cent | POST /api/quote {"items":[{"id":"beans","quantity":1}],"coupon":"SAVE10"} | HTTP 200; {"discount":160,"total":1939} |
| API-11 | R3–R6 | Shipping threshold uses pre-discount subtotal | POST /api/quote {"items":[{"id":"kit","quantity":1}],"coupon":"SAVE10"} | HTTP 200; {"discount":500,"shipping":0,"total":4500} |
| API-12 | R2 | Quantity maximum accepted | POST /api/quote {"items":[{"id":"mug","quantity":10}],"coupon":""} | HTTP 200; {"subtotal":12500} |
| API-13 | R2 | Zero quantity rejected | POST /api/quote {"items":[{"id":"mug","quantity":0}],"coupon":""} | HTTP 400; {} |
| API-14 | R2 | Negative quantity rejected | POST /api/quote {"items":[{"id":"mug","quantity":-1}],"coupon":""} | HTTP 400; {} |
| API-15 | R2 | Fraction quantity rejected | POST /api/quote {"items":[{"id":"mug","quantity":1.5}],"coupon":""} | HTTP 400; {} |
| API-16 | R2 | String quantity rejected | POST /api/quote {"items":[{"id":"mug","quantity":"1"}],"coupon":""} | HTTP 400; {} |
| API-17 | R2 | Over limit rejected | POST /api/quote {"items":[{"id":"mug","quantity":11}],"coupon":""} | HTTP 400; {} |
| API-18 | R2 | Unknown product rejected | POST /api/quote {"items":[{"id":"unknown","quantity":1}],"coupon":""} | HTTP 400; {} |
| API-19 | R2 | Duplicate product rejected | POST /api/quote {"items":[{"id":"mug","quantity":1},{"id":"mug","quantity":1}],"coupon":""} | HTTP 400; {} |
| API-20 | R2 | Empty cart rejected | POST /api/quote {"items":[],"coupon":""} | HTTP 400; {} |
| API-21 | R2 | Missing items rejected | POST /api/quote {"coupon":""} | HTTP 400; {} |
| API-22 | R4 | Invalid coupon rejected | POST /api/quote {"items":[{"id":"mug","quantity":1}],"coupon":"FREE"} | HTTP 400; {} |
| API-23 | R4 | Lowercase coupon rejected | POST /api/quote {"items":[{"id":"mug","quantity":1}],"coupon":"save10"} | HTTP 400; {} |
| API-24 | R7 | Malformed JSON rejected | POST /api/quote { | HTTP 400; {} |
| API-25 | R3 | Client price ignored | POST /api/quote {"items":[{"id":"beans","quantity":1,"price":1}],"coupon":""} | HTTP 200; {"subtotal":1599} |
| API-26 | R2 | Null item rejected | POST /api/quote {"items":[null],"coupon":""} | HTTP 400; {} |
| API-27 | R7 | Oversized request rejected | POST /api/quote 10001-character body | HTTP 413; {} |
