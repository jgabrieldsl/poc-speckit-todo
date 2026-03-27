# Research: Deep Next.js Enterprise Architecture

### Decision: Route Groups `(folders)`
**Rationale**: Using parens like `(main)`, `(modules)`, `(features)` allows deep logical encapsulation without affecting the URL route pathing. The final URL translates cleanly to `/[locale]/todo` while maintaining a massive internal scalable tree. This prevents cluttered URLs while providing a clean semantic workspace that matches enterprise Portal apps.

### Decision: Collocated MVVM files
**Rationale**: Inside `(pages)/(dashboard)`, placing `page.tsx`, `dashboard.view.tsx`, `dashboard.view-model.tsx`, and `dashboard.d.ts` ensures that everything needed for that specific Next page is immediately visible side-by-side in the IDE. Reusable generic UI components like Inputs and Lists are kept segregated in `../components/` preventing pollution of the Controller/View bindings.
