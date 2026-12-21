# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

Imperatively, I write every step myself, like creating elements, setting their text and adding them to the page in order. Declaratively, I just describe what the UI should look like for the current data, and React works out how to update the DOM to match.

2. Why must a component name start with a capital letter?

JSX treats lowercase tags like `<header>` as normal HTML elements and capitalised tags like `<Header />` as React components. If the name started with a lowercase letter, React would try to render an HTML tag with that name instead of calling my function.

3. What does a fragment <>...</> do, and why not just use a `<div>`?

A fragment lets a component return several elements wrapped as one, without adding an extra element to the page. A `<div>` would add an unnecessary node to the DOM that could break the layout or styling, for example between the header, main and footer.

4. Name one benefit of splitting the UI into small components.

Each component, like VendorCard or MenuItemCard, can be written, tested and fixed on its own and then reused many times. This keeps the code easier to read and means a change in one place updates everywhere the component is used.

# Week 6

1. What happens from the moment I click Place order until the new order appears on my Orders page?

`CheckoutForm` runs `handleSubmit`, which validates the name, mahallah and pickup time and then calls `onPlaceOrder(values)`. In `CartPage` that is `handlePlaceOrder`, which awaits `placeOrders(user, cart, details)` from `src/services/orders.js`. `placeOrders` groups the cart lines by `vendorId` in a `Map`, creates one new document reference per vendor in the `orders` collection, and writes all of them in one `writeBatch` with `status: 'Received'` and `createdAt: serverTimestamp()`. When the batch commits, `CartPage` calls `clearCart()` and navigates to `/orders`. There, `useMyOrders` has an `onSnapshot` listener from `subscribeToMyOrders` with `where('studentUid', '==', uid)`, and Firestore sends it the new documents straight away. I never call `setOrders` myself after placing an order, because the listener is the single place that updates the list: any change from this tab, another tab or the console reaches the page the same way.

2. Why is `orders` a top-level collection, and why does each order copy `vendorName` and each item's name and price?

Orders are read in two directions: a student needs all of their own orders across every shop, and from Week 7 a vendor needs all orders for their shop. A top-level `orders` collection lets both be one simple query (`studentUid == uid` or `vendorOwnerUid == uid`); under `vendors/{id}/orders` the student's list would need a collection group query. Firestore has no joins, so an order that stored only ids would need extra reads for every line just to show the receipt. Copying the name and price also freezes the order as it was bought: if the shop later changes a price or deletes an item, old orders still show what the student actually paid.

3. My personal feature (order notes): which Firestore path and fields hold its data, and which line of my code reads it?

The notes are stored in `orders/{orderId}`, inside the `items` array: every line is `{ itemId, name, price, qty, note }`. `placeOrders` writes them with `note: (note ?? '').trim()`, so an empty note is saved as an empty string. The Orders page reads it with this line:

`{line.note && <p className="order-note">Note: {line.note}</p>}`
