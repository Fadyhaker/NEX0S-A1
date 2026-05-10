import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Cpu, Database, Layout, Server, FileCode, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/PageHeader";
import { api } from "@/services/api";

export const Route = createFileRoute("/_app/synthesis")({
  head: () => ({ meta: [{ title: "Full-Stack Synthesis · NEX0S A1" }] }),
  component: Synthesis,
});

const iconFor: Record<string, React.ElementType> = {
  frontend: Layout, backend: Server, schema: Database, auth: Cpu, tests: FileCode,
};

// Derive synthesis stage progress from project.synthesis_progress (0..100).
function deriveStages(progress: number) {
  const order = ["frontend", "backend", "schema", "auth", "tests"] as const;
  return order.map((key, i) => {
    const stageStart = i * 20;
    const stageEnd = (i + 1) * 20;
    let p = 0, status = "queued";
    if (progress >= stageEnd) { p = 100; status = "complete"; }
    else if (progress > stageStart) { p = Math.round(((progress - stageStart) / 20) * 100); status = "running"; }
    return { key, label: key[0].toUpperCase() + key.slice(1) + " Synthesis", progress: p, status };
  });
}

function Synthesis() {
  const projectsQ = useQuery({ queryKey: ["projects"], queryFn: api.listProjects });
  const projects = projectsQ.data ?? [];
  const active = projects.find(p => p.status === "synthesizing") ?? projects[0];
  const stages = deriveStages(active?.synthesis_progress ?? 0);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Phase 02 · Synthesis"
        title="Full-Stack Generation"
        description="Parallel module synthesis: frontend, backend, schema, auth and tests — orchestrated by the AI Brain."
        actions={
          <Link to="/consultation">
            <Button className="bg-gradient-to-r from-primary to-accent text-primary-foreground glow">
              <Sparkles className="mr-2 h-4 w-4" /> New Project
            </Button>
          </Link>
        }
      />

      {projectsQ.isLoading ? <Skeleton className="h-64 w-full" /> : !active ? (
        <Card className="glass"><CardContent className="py-16 text-center text-muted-foreground">
          No projects yet. Start a consultation to begin synthesis.
        </CardContent></Card>
      ) : (
      <>
      <Card className="glass">
        <CardContent className="flex flex-wrap items-center justify-between gap-3 p-5">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">Currently synthesizing</div>
            <div className="text-lg font-semibold">{active.name}</div>
          </div>
          <Badge variant="outline" className="bg-primary/15 text-primary border-primary/30">{active.status}</Badge>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {stages.map((s, i) => {
            const Icon = iconFor[s.key] ?? Cpu;
            const running = s.status === "running";
            return (
              <motion.div key={s.key} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}>
                <Card className="glass">
                  <CardContent className="p-5">
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 p-2 text-primary">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <div className="font-medium">{s.label}</div>
                          <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">{s.status}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {s.status === "complete" && <CheckCircle2 className="h-4 w-4 text-success" />}
                        {running && <Loader2 className="h-4 w-4 animate-spin text-primary" />}
                        <span className="font-mono text-sm text-foreground">{s.progress}%</span>
                      </div>
                    </div>
                    <Progress value={s.progress} className="h-1.5 bg-secondary" />
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <Card className="glass">
          <CardHeader><CardTitle className="text-base">Project Queue</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {projects.slice(0, 8).map(p => (
                <div key={p.id} className="flex items-center justify-between rounded-lg border border-border/40 bg-card/40 p-3 text-sm">
                  <div>
                    <div className="font-medium">{p.name}</div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">{p.status}</div>
                  </div>
                  <span className="font-mono text-xs text-primary">{p.synthesis_progress}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
      </>)}
    </div>
  );
}
