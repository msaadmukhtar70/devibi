import SolutionPage from "@/components/solutions/SolutionPage";
import { createSolutionMetadata, getSolution } from "@/lib/solutions";

export const dynamic = "force-static";
export const revalidate = 86400;

const solution = getSolution("accounting-firms");

export const metadata = createSolutionMetadata(solution);

export default function Page() {
  return <SolutionPage solution={solution} />;
}
