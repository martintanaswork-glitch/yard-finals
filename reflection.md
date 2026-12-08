1. RLS vs. hiding the key: The key can be seen in DevTools, so hiding it is not reliable security. RLS protects the database by limiting what users can access, even if they copy the key.

2. Computed field in the ViewModel: Storing computed values can make them outdated, while putting rules in JSX mixes logic with design. The ViewModel keeps the rules in one place.

3. No-match search returns 200 with []: This means the request succeeded but found no matching products. An error means the request itself failed.

4. Hardest state: The error state with Retry was the hardest because it required handling failed requests and allowing users to try again. I learned how to manage errors without breaking the catalog.

5. Files for each layer: CatalogModel.js fetches database records, CatalogViewModel.js handles state and stock logic, while Catalog.js, Home.js, and Detail.js display the current data and interface.

6. Worse than GC2: GC2 has server-side validation and order calculations, while this project has no server code and cannot process or save customer orders yet.