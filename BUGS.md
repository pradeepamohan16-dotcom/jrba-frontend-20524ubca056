| # | Function | What the user sees | Cause in the code | Fix | How I found it |
|---|----------|--------------------|-------------------|-----|----------------|
| 1 | getCartTotal | Red error in Console on Add to cart | Loop used <= so it read a missing item | Changed <= to < | Console error |
| 2 | addToCart | Cart total was wrong when adding a different product | = assigned instead of comparing | Changed = to === | |
| 3 | addToCart | Adding same product twice did not change the total | existing.qty + 1 did not save the value | Changed to existing.qty += 1 | |
| 4 | removeFromCart | Removing one item removed others too | splice(index) removes everything after index | Changed to splice(index, 1) | |
| 5 | removeFromCart | Removing a product not in the cart deleted another item; header did not update | index was -1 and renderCart was not called | Added if (index === -1) return and renderCart() | |
| 6 | renderCart | 2 Foxtail Millet showed 1 item | cart.length counts product types, not quantity | Used reduce to add qty | |