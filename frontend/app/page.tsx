import DashboardLayout from "@/components/layout/DashboardLayout";

import StockSearch from "@/components/widgets/StockSearch";

import PriceCard from "@/components/dashboard/PriceCard";
import PredictionCard from "@/components/dashboard/PredictionCard";
import ConfidenceCard from "@/components/dashboard/ConfidenceCard";
import RecommendationCard from "@/components/dashboard/RecommendationCard";
import ChartSection from "@/components/dashboard/ChartSection";

export default function Home() {
  return (
    <DashboardLayout>
      <div className="space-y-6">

        <StockSearch />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          <PriceCard />
          <PredictionCard />
          <ConfidenceCard />
          <RecommendationCard />
        </div>

        <ChartSection />

      </div>
    </DashboardLayout>
  );
}