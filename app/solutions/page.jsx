import SolutionsOverviewPage from "@/components/solutions/SolutionsOverviewPage";
import { createSolutionsIndexMetadata } from "@/lib/solutions";

export const dynamic = "force-static";
export const revalidate = 86400;

export const metadata = createSolutionsIndexMetadata();

export default function Page() {
  return <SolutionsOverviewPage />;
}
