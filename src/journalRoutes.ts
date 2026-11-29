// The Journal pages now load through pageRoutes.tsx, like every page except the
// homepage. This file stays so older imports keep working.
export { BlogPost, BlogDetail, preloadRoute as preloadJournalRoute } from "./pageRoutes";
