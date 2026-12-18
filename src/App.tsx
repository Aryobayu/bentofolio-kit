import { ErrorBoundary } from "@/components/ErrorBoundary";
import { MotionConfig } from "framer-motion";
import { PortfolioShowcase } from "@/features/overview/PortfolioShowcase";

export default function App() {
  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <PortfolioShowcase />
      </MotionConfig>
    </ErrorBoundary>
  );
}