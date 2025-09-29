"use client";

import PortfolioProvider from "./context/PortfolioContext";
import FileUpload from "./components/FileUpload";
import FiltersPanel from "./components/FiltersPanel";
import PortfolioSummary from "./components/PortfolioSummary";
import Charts from "./components/Charts";
import HoldingsTable from "./components/HoldingsTable";

export default function PortfolioPage() {
  return (
    <PortfolioProvider>
      <div className="container mx-auto space-y-6 p-4">
        <FileUpload />
        <FiltersPanel />
        <PortfolioSummary />
        <Charts />
        <HoldingsTable />
      </div>
    </PortfolioProvider>
  );
}
