"use client";

import { BarChart3, Database, ImagePlus, KanbanSquare, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";

import { AdminGuard } from "@/components/admin/admin-guard";
import { AnalyticsPanel } from "@/components/admin/analytics-panel";
import { ContentManager } from "@/components/admin/content-manager";
import { MediaUploader } from "@/components/admin/media-uploader";
import { ProjectBoard } from "@/components/admin/project-board";
import { adminResources } from "@/components/admin/resource-config";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function AdminDashboard() {
  const [resourceKey, setResourceKey] = useState(adminResources[0].key);
  const selectedResource = useMemo(
    () => adminResources.find((resource) => resource.key === resourceKey) || adminResources[0],
    [resourceKey]
  );

  return (
    <AdminGuard>
      <div className="grid gap-8">
        <header className="rounded-xl border border-border/70 bg-card/55 p-6">
          <Badge>
            <Sparkles className="mr-1 size-3" />
            CMS Studio
          </Badge>
          <h1 className="mt-4 text-balance text-4xl font-semibold tracking-normal sm:text-6xl">
            A premium control room for the entire portfolio.
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">
            Edit public content, manage media, update chatbot knowledge, track analytics, and plan portfolio work without touching code.
          </p>
        </header>

        <Tabs defaultValue="analytics" className="grid gap-6">
          <TabsList className="h-auto flex-wrap justify-start">
            <TabsTrigger value="analytics">
              <BarChart3 className="mr-2 size-4" />
              Analytics
            </TabsTrigger>
            <TabsTrigger value="content">
              <Database className="mr-2 size-4" />
              Content
            </TabsTrigger>
            <TabsTrigger value="media">
              <ImagePlus className="mr-2 size-4" />
              Media
            </TabsTrigger>
            <TabsTrigger value="projects">
              <KanbanSquare className="mr-2 size-4" />
              Projects
            </TabsTrigger>
          </TabsList>

          <TabsContent value="analytics">
            <AnalyticsPanel />
          </TabsContent>

          <TabsContent value="content">
            <div className="mb-4 flex flex-wrap gap-2">
              {adminResources.map((resource) => (
                <button
                  key={resource.key}
                  type="button"
                  onClick={() => setResourceKey(resource.key)}
                  className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                    resourceKey === resource.key
                      ? "border-primary/60 bg-primary/12 text-foreground"
                      : "border-border/70 text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {resource.label}
                </button>
              ))}
            </div>
            <ContentManager resource={selectedResource} />
          </TabsContent>

          <TabsContent value="media">
            <MediaUploader />
          </TabsContent>

          <TabsContent value="projects">
            <ProjectBoard />
          </TabsContent>
        </Tabs>
      </div>
    </AdminGuard>
  );
}

