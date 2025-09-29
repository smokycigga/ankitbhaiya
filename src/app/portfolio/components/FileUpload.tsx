"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Badge } from "@/components/ui/badge";
import { Upload, Download } from "lucide-react";
import { parseCsv } from "../lib/parser";
import { usePortfolio } from "../context/PortfolioContext";
import { toast } from "sonner";
import clsx from "clsx";

export default function FileUpload() {
  const fileRef = useRef<HTMLInputElement>(null);
  const { setTradesAndPersist } = usePortfolio();
  const [dragActive, setDragActive] = useState(false);

  const handleFile = async (file: File) => {
    // more permissive accept for some OSes
    if (!/\.(csv)$/i.test(file.name) && file.type !== "text/csv") {
      toast.error("Please select a .csv file.");
      return;
    }

    const dismiss = toast.loading("Importing trades…");
    try {
      const text = await file.text();
      const trades = parseCsv(text); // will throw on validation errors
      await setTradesAndPersist(trades);
      toast.success(`Imported ${trades.length} trade${trades.length > 1 ? "s" : ""}`);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to parse CSV.";
      toast.error(<div className="whitespace-pre-line">{message}</div>, { duration: 7000 });
    } finally {
      toast.dismiss(dismiss);
    }
  };

  const onFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await handleFile(file);
    e.target.value = ""; // allow re-upload same file
  };

  // Keyboard shortcut: Ctrl/⌘+O opens file picker
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const isOpenShortcut = (e.ctrlKey || e.metaKey) && (e.key === "o" || e.key === "O");
      if (isOpenShortcut) {
        e.preventDefault();
        fileRef.current?.click();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Drag & drop handlers
  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
    setDragActive(true);
  };
  const onDragLeave = () => setDragActive(false);
  const onDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) await handleFile(file);
  };

  // Pretty background gradient (subtle & GPU-friendly)
  const gradient = useMemo(
    () =>
      "bg-[radial-gradient(1200px_500px_at_50%_-10%,hsl(var(--primary)/0.15),transparent_60%)," +
      "conic-gradient(from_210deg_at_80%_-10%,hsl(var(--primary)/0.08),transparent_30%)]",
    []
  );

  return (
    <section
      className={clsx(
        "relative w-full py-6 sm:py-10",
        gradient,
        "before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(400px_200px_at_10%_20%,hsl(var(--primary)/0.06),transparent_70%)]",
        "after:pointer-events-none after:absolute after:inset-0 after:bg-[radial-gradient(500px_220px_at_90%_10%,hsl(var(--muted-foreground)/0.06),transparent_70%)]"
      )}
      aria-label="CSV import section"
    >
      <div className="container mx-auto px-4">
        <Card
          className={clsx(
            "mx-auto max-w-2xl overflow-hidden rounded-2xl border bg-card/70 backdrop-blur",
            "supports-[backdrop-filter]:bg-card/60 shadow-sm"
          )}
        >
          <CardHeader className="space-y-1">
            <CardTitle className="text-lg sm:text-xl tracking-tight">Import Trades</CardTitle>
            <CardDescription className="text-sm">
              Upload a <span className="font-medium">.csv</span> file with your trades, or download a sample to get started.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <TooltipProvider delayDuration={200}>
              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                {/* Upload */}
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="outline"
                      className={clsx(
                        "h-10 sm:h-11 justify-center gap-2 rounded-xl border-dashed hover:border-solid group transition-all"
                      )}
                      onClick={() => fileRef.current?.click()}
                      aria-label="Upload CSV file"
                      title="Select a .csv file to import"
                    >
                      <Upload className="h-4 w-4 sm:h-5 sm:w-5 transition-transform group-hover:-translate-y-0.5" />
                      <span className="text-sm sm:text-base">Upload CSV</span>
                      <kbd className="ml-1 hidden sm:inline-flex items-center rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                        Ctrl/⌘ + O
                      </kbd>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Choose a .csv to import</TooltipContent>
                </Tooltip>

                {/* Hidden file input */}
                <input
                  id="trades-file-input"
                  type="file"
                  ref={fileRef}
                  onChange={onFileSelect}
                  className="hidden"
                  accept=".csv,text/csv"
                />

                {/* Sample CSV */}
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      className="h-10 sm:h-11 justify-center gap-2 rounded-xl"
                      onClick={() => window.open("/trades-sample.csv", "_blank")}
                      aria-label="Download sample CSV"
                      title="Open sample CSV in a new tab"
                    >
                      <Download className="h-4 w-4 sm:h-5 sm:w-5" />
                      <span className="text-sm sm:text-base">Sample CSV</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>Open a sample template</TooltipContent>
                </Tooltip>
              </div>
            </TooltipProvider>

            <Separator className="my-4 sm:my-5" />

            {/* Dropzone */}
            <div
              role="button"
              tabIndex={0}
              onDragOver={onDragOver}
              onDragLeave={onDragLeave}
              onDrop={onDrop}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") fileRef.current?.click();
              }}
              className={clsx(
                "relative rounded-xl border p-5 sm:p-6 text-center transition-all",
                "bg-muted/40 hover:bg-muted/60",
                dragActive ? "border-primary ring-2 ring-primary/40 bg-muted/80" : "border-dashed"
              )}
              aria-label="Drop CSV here or click to select"
              title="Drop CSV here or click to select"
            >
              <div className="pointer-events-none mx-auto flex max-w-sm flex-col items-center gap-2">
                <Upload className={clsx("h-6 w-6 sm:h-7 sm:w-7", dragActive && "animate-pulse")} />
                <p className="text-sm sm:text-base">
                  Drag & drop your <span className="font-medium">.csv</span> here, or{" "}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      fileRef.current?.click();
                    }}
                    className="pointer-events-auto underline underline-offset-4 hover:text-primary"
                  >
                    browse
                  </button>
                </p>
                <p className="text-xs text-muted-foreground">We’ll validate before importing.</p>
              </div>
            </div>

            <div className="mt-4 sm:mt-5 grid gap-2 text-xs sm:text-sm text-muted-foreground">
              <p className="leading-relaxed">
                Expected columns:{" "}
                <Badge variant="secondary" className="font-mono">symbol</Badge>{" "}
                <Badge variant="secondary" className="font-mono">shares</Badge>{" "}
                <Badge variant="secondary" className="font-mono">price</Badge>{" "}
                <Badge variant="secondary" className="font-mono">date</Badge>{" "}
                <span className="ml-1">(YYYY‑MM‑DD)</span>
              </p>
              <p className="leading-relaxed">
                Tip: Re‑uploading the same file is supported (we reset the input after each import).
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
