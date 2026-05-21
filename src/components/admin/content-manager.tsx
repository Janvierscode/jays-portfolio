"use client";

import { Copy, Plus, RefreshCcw, Save, Trash2 } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import type { ResourceConfig } from "@/components/admin/resource-config";
import type { CmsRow } from "@/lib/content/resources";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

export function ContentManager({ resource }: { resource: ResourceConfig }) {
  const [rows, setRows] = useState<CmsRow[]>([]);
  const [selectedId, setSelectedId] = useState<string>("new");
  const [json, setJson] = useState(() => JSON.stringify(resource.template, null, 2));
  const [loading, setLoading] = useState(false);

  const selected = useMemo(
    () => rows.find((row) => row.id === selectedId),
    [rows, selectedId]
  );

  const loadRows = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    setLoading(true);
    const { data, error } = await supabase
      .from(resource.key)
      .select("id, slug, title, data, published, sort_order, created_at, updated_at")
      .order("sort_order", { ascending: true });
    setLoading(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    setRows((data || []) as CmsRow[]);
  }, [resource.key]);

  useEffect(() => {
    void loadRows();
  }, [loadRows]);

  useEffect(() => {
    if (selected) {
      setJson(JSON.stringify(selected.data, null, 2));
    } else {
      setJson(JSON.stringify(resource.template, null, 2));
    }
  }, [resource.template, selected]);

  async function save() {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(json) as Record<string, unknown>;
    } catch {
      toast.error("JSON is invalid.");
      return;
    }

    const payload = {
      slug: typeof parsed.slug === "string" ? parsed.slug : null,
      title: typeof parsed.title === "string" ? parsed.title : typeof parsed.name === "string" ? parsed.name : resource.label,
      data: parsed,
      published: typeof parsed.published === "boolean" ? parsed.published : true,
      sort_order: typeof parsed.sortOrder === "number" ? parsed.sortOrder : rows.length + 1
    };

    const query =
      selectedId === "new"
        ? supabase.from(resource.key).insert(payload).select().single()
        : supabase.from(resource.key).update(payload).eq("id", selectedId).select().single();

    const { error, data } = await query;

    if (error) {
      toast.error(error.message);
      return;
    }

    toast.success(`${resource.label} saved.`);
    if (data?.id) {
      setSelectedId(data.id);
    }
    await loadRows();
  }

  async function remove() {
    const supabase = getSupabaseBrowserClient();
    if (!supabase || selectedId === "new") return;

    const { error } = await supabase.from(resource.key).delete().eq("id", selectedId);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Record deleted.");
    setSelectedId("new");
    await loadRows();
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[0.35fr_0.65fr]">
      <aside className="rounded-xl border border-border/70 bg-card/55 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">{resource.label}</h2>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">{resource.description}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={() => void loadRows()} disabled={loading}>
            <RefreshCcw className="size-4" />
          </Button>
        </div>
        <Button
          variant={selectedId === "new" ? "default" : "outline"}
          className="mt-5 w-full justify-start"
          onClick={() => setSelectedId("new")}
        >
          <Plus className="size-4" />
          New record
        </Button>
        <div className="mt-4 grid gap-2">
          {rows.map((row) => (
            <button
              key={row.id}
              type="button"
              onClick={() => setSelectedId(row.id)}
              className={`rounded-md border px-3 py-3 text-left text-sm transition-colors ${
                selectedId === row.id
                  ? "border-primary/60 bg-primary/10"
                  : "border-border/70 bg-background/30 hover:border-primary/40"
              }`}
            >
              <span className="block font-medium">{row.title || row.slug || row.id}</span>
              <span className="mt-1 flex items-center gap-2 text-xs text-muted-foreground">
                <Badge variant={row.published ? "default" : "outline"}>
                  {row.published ? "Published" : "Draft"}
                </Badge>
                Order {row.sort_order}
              </span>
            </button>
          ))}
        </div>
      </aside>

      <section className="rounded-xl border border-border/70 bg-card/55 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-semibold">
              {selected ? selected.title || selected.slug || selected.id : "New record"}
            </h3>
            <p className="text-sm text-muted-foreground">
              Edit JSON directly. Structured forms can be layered on top later without changing data contracts.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => {
                navigator.clipboard.writeText(json).then(() => toast.success("JSON copied."));
              }}
            >
              <Copy className="size-4" />
              Copy
            </Button>
            {selectedId !== "new" ? (
              <Button variant="outline" onClick={() => void remove()}>
                <Trash2 className="size-4" />
                Delete
              </Button>
            ) : null}
            <Button onClick={() => void save()}>
              <Save className="size-4" />
              Save
            </Button>
          </div>
        </div>
        <Textarea
          value={json}
          onChange={(event) => setJson(event.target.value)}
          spellCheck={false}
          className="mt-4 min-h-[560px] resize-y font-mono text-xs leading-5"
        />
      </section>
    </div>
  );
}
