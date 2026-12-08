## Function Prediction Exercise – Catalog.js

### 1. Selected Function

I chose `badgeClass(label)` from `Catalog.js`.

This function determines the CSS class assigned to a product's stock status badge.

### 2. My Predictions

Before running the function, I predicted the following results:

- Input `"Sold out"`: `"badge out"`
- Input `"Low stock"`: `"badge low"`
- Input `"In stock"`: `"badge"`

### 3. Function Code

```javascript
function badgeClass(label) {
  if (label === "Sold out") return "badge out";
  if (label === "Low stock") return "badge low";
  return "badge";
}
```

### 4. Results

| Input | Prediction | Expected Result |
|---|---|---|
| `"Sold out"` | `"badge out"` | `"badge out"` |
| `"Low stock"` | `"badge low"` | `"badge low"` |
| `"In stock"` | `"badge"` | `"badge"` |

### 5. Reflection

My predictions matched the expected results based on the function's conditions. I learned how conditional statements can return different CSS classes depending on the product's stock status. If the label does not match the first two conditions, the function returns the default `"badge"` class.

**Second test** 

# Predict, then run: stockStatus

**Function tested:** `stockStatus(stock)` from `CatalogViewModel.js`.

## Predictions and actual results

| Input | My prediction (before running) | Actual output | Match? |
|---|---|---|---|
| `0` | Sold out | Sold out | Yes |
| `3` | Low stock | Low stock | Yes |
| `4` | In stock | In stock | Yes |

## Actual Console Output

```text
Sold out Low stock In stock
```

## Explanation of Results

All three predictions matched the actual results. When the stock value is exactly `0`, the function returns `"Sold out"`. When the stock value is `3` or below (but not exactly `0`), it returns `"Low stock"`. Values greater than `3` return `"In stock"`.

The results demonstrate how the function uses conditional statements to classify a product's stock level.

| `"0"` | "Sold out" | "Low stock" | No |

## Explanation of Mismatch

The prediction did not match because `"0"` is a string, while `0` is a number. The strict equality operator (`===`) does not consider them equal. However, the less-than-or-equal operator (`<=`) converts the string into a number for comparison. As a result, the function returns `"Low stock"` instead of `"Sold out"`.