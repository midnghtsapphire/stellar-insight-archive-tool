import { ArrowRight, Archive, CloudSun, Code2, Database, Radar, Satellite, Waves } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const intelligenceDomains = [
  {
    title: "Satellite archives",
    description:
      "Index public and commercial Earth observation streams in one workspace so teams can review coverage, revisit historical scenes, and curate mission-ready collections.",
    icon: Satellite,
  },
  {
    title: "LiDAR collections",
    description:
      "Track terrain, elevation, and corridor mapping datasets alongside imagery so analysts can move from detection to terrain context without changing tools.",
    icon: Radar,
  },
  {
    title: "Signals intelligence context",
    description:
      "Organize metadata, notes, and derived observations from RF and signal monitoring programs to support time-based investigation and expert review.",
    icon: Waves,
  },
  {
    title: "Weather balloon telemetry",
    description:
      "Preserve sounding profiles and atmospheric records beside satellite captures to compare conditions, validate anomalies, and explain mission outcomes.",
    icon: CloudSun,
  },
];

const productCapabilities = [
  "Unify public-source archives and proprietary catalogs in one review layer",
  "Create customer-facing collections for analysts, response teams, and research partners",
  "Expose developer-friendly dataset summaries, links, and acquisition pathways",
  "Package the product as a polished market-facing showcase while backend integrations mature",
];

const dataAccess = [
  {
    name: "Open-access foundation",
    examples: "NASA Earthdata, NOAA sounding archives, Copernicus Sentinel, Landsat, USGS 3DEP, OpenTopography",
  },
  {
    name: "Developer ecosystem",
    examples: "Google Earth Engine, Sentinel Hub, ArcGIS Platform, Mapbox, HERE, Open Data Cube",
  },
  {
    name: "Commercial expansion",
    examples: "Planet and similar providers for customers that need higher revisit rates, premium resolution, or enterprise SLAs",
  },
];

const buyerProfiles = [
  "Climate and resilience teams that need faster access to historical Earth-observation context",
  "Defense-adjacent research groups comparing signal events with atmospheric or orbital conditions",
  "Infrastructure and energy operators monitoring terrain change, asset corridors, and disruption signals",
  "Developers who need a single front door into fragmented geospatial datasets and downstream APIs",
];

const launchPlan = [
  "Lead with an open-data-first archive story: discoverable, explainable, and fast to onboard",
  "Offer concierge onboarding for early lighthouse accounts in climate, infrastructure, and research",
  "Convert product interest with a static polished site first, then layer in ingestion and user accounts",
  "Use documentation as sales collateral so the repository doubles as product, pitch deck, and deployment package",
];

const metrics = [
  { label: "Intelligence lanes", value: "4" },
  { label: "Primary buyer segments", value: "4" },
  { label: "Data access paths", value: "Open + API" },
  { label: "Launch posture", value: "Ship-ready" },
];

const Index = () => {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <section className="border-b border-white/10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.18),_transparent_40%),linear-gradient(180deg,_#020617_0%,_#0f172a_55%,_#020617_100%)]">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-6 py-20 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-6">
            <div className="flex flex-wrap gap-3">
              <Badge className="bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/15">Open-data first</Badge>
              <Badge className="bg-violet-500/15 text-violet-200 hover:bg-violet-500/15">Developer access</Badge>
              <Badge className="bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/15">Market-ready narrative</Badge>
            </div>
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200/80">Stellar Insight Archive Tool</p>
              <h1 className="text-4xl font-semibold tracking-tight text-white md:text-6xl">
                Turn fragmented Earth-observation data into a launch-ready intelligence archive.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300 md:text-xl">
                Stellar Insight Archive packages satellite, LiDAR, signals, and weather-balloon context into a single product story for teams that need discovery,
                archival review, and developer handoff without waiting for a massive platform rebuild.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="bg-cyan-400 text-slate-950 hover:bg-cyan-300">
                <a href="#solution">
                  Explore the product
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10">
                <a href="#market">Review market fit</a>
              </Button>
            </div>
          </div>

          <div className="grid w-full max-w-xl grid-cols-2 gap-4">
            {metrics.map((metric) => (
              <Card key={metric.label} className="border-white/10 bg-white/5 text-white shadow-2xl shadow-cyan-950/30 backdrop-blur">
                <CardHeader className="pb-2">
                  <CardDescription className="text-slate-300">{metric.label}</CardDescription>
                  <CardTitle className="text-2xl text-white">{metric.value}</CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="solution" className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200/80">What ships now</p>
          <h2 className="text-3xl font-semibold text-white md:text-4xl">A refined product concept built around real geospatial buying behavior.</h2>
          <p className="text-lg leading-8 text-slate-300">
            The fastest path to market is not a generic diagram gallery. It is a product-facing archive experience that clearly explains what data buyers get, how experts use it,
            and where developers plug into the workflow.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
          {intelligenceDomains.map(({ title, description, icon: Icon }) => (
            <Card key={title} className="border-white/10 bg-slate-900/70 text-white">
              <CardHeader>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-200">
                  <Icon className="h-6 w-6" />
                </div>
                <CardTitle className="pt-4 text-xl">{title}</CardTitle>
                <CardDescription className="text-slate-300">{description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-slate-900/60">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200/80">Core promise</p>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">Archive first, workflow second, platform expansion third.</h2>
            <div className="grid gap-4">
              {productCapabilities.map((capability) => (
                <div key={capability} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-slate-200">
                  <Archive className="mt-0.5 h-5 w-5 shrink-0 text-cyan-200" />
                  <p>{capability}</p>
                </div>
              ))}
            </div>
          </div>

          <Card className="border-white/10 bg-slate-950/80 text-white">
            <CardHeader>
              <CardTitle className="text-2xl">Why this concept is commercially credible</CardTitle>
              <CardDescription className="text-slate-300">
                Buyers rarely start by asking for “another satellite dashboard.” They ask for a dependable way to find, preserve, compare, and operationalize insight.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-slate-300">
              <p>
                This version of Stellar Insight positions the product as a practical bridge between open geospatial discovery and downstream developer implementation.
              </p>
              <p>
                It supports expert services today while leaving space for ingestion, auth, subscriptions, and API packaging later without rewriting the brand story.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200/80">Data access</p>
            <h2 className="text-3xl font-semibold text-white md:text-4xl">Built around free-access sources, with room for paid expansion.</h2>
            <p className="text-lg leading-8 text-slate-300">
              The product narrative starts with accessible satellite, LiDAR, and atmospheric datasets, then layers developer access and premium providers for customers who need more.
            </p>
          </div>

          <div className="grid gap-4">
            {dataAccess.map((entry) => (
              <Card key={entry.name} className="border-white/10 bg-slate-900/70 text-white">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3 text-xl">
                    <Database className="h-5 w-5 text-cyan-200" />
                    {entry.name}
                  </CardTitle>
                  <CardDescription className="text-slate-300">{entry.examples}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="market" className="border-y border-white/10 bg-[linear-gradient(180deg,_rgba(8,47,73,0.45),_rgba(2,6,23,0.95))]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-10 lg:grid-cols-2">
            <Card className="border-white/10 bg-slate-950/80 text-white">
              <CardHeader>
                <CardTitle className="text-2xl">Who buys this first</CardTitle>
                <CardDescription className="text-slate-300">Start with teams that already need multi-source context but lack a clean archive layer.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {buyerProfiles.map((profile) => (
                  <div key={profile} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-slate-200">
                    {profile}
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-white/10 bg-slate-950/80 text-white">
              <CardHeader>
                <CardTitle className="text-2xl">How it goes to market</CardTitle>
                <CardDescription className="text-slate-300">Use this repository as the product shell, sales collateral, and deployable demo.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {launchPlan.map((item) => (
                  <div key={item} className="rounded-2xl border border-cyan-400/20 bg-cyan-500/5 p-4 text-slate-200">
                    {item}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <Card className="border-white/10 bg-white/[0.03] text-white">
          <CardHeader className="space-y-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-500/10 text-violet-200">
              <Code2 className="h-6 w-6" />
            </div>
            <CardTitle className="text-3xl">Developer handoff is part of the product, not an afterthought.</CardTitle>
            <CardDescription className="max-w-3xl text-slate-300">
              Stellar Insight is positioned so consulting teams, partners, or internal engineers can move from discovery to implementation using clear dataset paths,
              deployment docs, and a market-ready narrative.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg" className="bg-violet-400 text-slate-950 hover:bg-violet-300">
              <a href="#solution">Review the archive value</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10">
              <a href="#market">See the launch motion</a>
            </Button>
          </CardContent>
        </Card>
      </section>
    </main>
  );
};

export default Index;
