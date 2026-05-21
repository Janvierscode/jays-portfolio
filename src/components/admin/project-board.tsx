"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

type Task = {
  id: string;
  data: {
    title: string;
    projectSlug?: string;
    status: "todo" | "doing" | "done";
    priority?: "low" | "medium" | "high";
    dueDate?: string;
    notes?: string;
  };
};

const demoTasks: Task[] = [
  {
    id: "demo-1",
    data: {
      title: "Connect Supabase production data",
      projectSlug: "portfolio",
      status: "todo",
      priority: "high"
    }
  },
  {
    id: "demo-2",
    data: {
      title: "Replace seed project images",
      projectSlug: "portfolio",
      status: "doing",
      priority: "medium"
    }
  },
  {
    id: "demo-3",
    data: {
      title: "Publish first case study",
      projectSlug: "portfolio",
      status: "done",
      priority: "high"
    }
  }
];

export function ProjectBoard() {
  const [tasks, setTasks] = useState<Task[]>(demoTasks);
  const [title, setTitle] = useState("");

  async function load() {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    const { data } = await supabase
      .from("project_tasks")
      .select("id, data")
      .order("sort_order", { ascending: true });

    if (data?.length) {
      setTasks(data as Task[]);
    }
  }

  useEffect(() => {
    void load();
  }, []);

  const grouped = useMemo(() => {
    return {
      todo: tasks.filter((task) => task.data.status === "todo"),
      doing: tasks.filter((task) => task.data.status === "doing"),
      done: tasks.filter((task) => task.data.status === "done")
    };
  }, [tasks]);

  async function addTask() {
    if (!title.trim()) return;
    const supabase = getSupabaseBrowserClient();
    const data = {
      title,
      projectSlug: "portfolio",
      status: "todo" as const,
      priority: "medium" as const
    };

    if (!supabase) {
      setTasks((current) => [...current, { id: crypto.randomUUID(), data }]);
      setTitle("");
      return;
    }

    const { error } = await supabase.from("project_tasks").insert({
      title,
      data,
      published: true,
      sort_order: tasks.length + 1
    });

    if (error) {
      toast.error(error.message);
      return;
    }
    setTitle("");
    await load();
  }

  return (
    <section className="rounded-xl border border-border/70 bg-card/55 p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-lg font-semibold">Project management</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Lightweight task board for portfolio updates, launches, and content operations.
          </p>
        </div>
        <div className="flex gap-2">
          <Input
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Add task"
          />
          <Button type="button" onClick={() => void addTask()}>
            Add
          </Button>
        </div>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {(["todo", "doing", "done"] as const).map((status) => (
          <div key={status} className="rounded-lg border border-border/70 bg-background/30 p-3">
            <h3 className="text-sm font-semibold uppercase text-muted-foreground">
              {status}
            </h3>
            <div className="mt-3 grid gap-3">
              {grouped[status].map((task) => (
                <article key={task.id} className="rounded-md border border-border/70 bg-card/70 p-3">
                  <p className="font-medium">{task.data.title}</p>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <Badge variant={task.data.priority === "high" ? "warm" : "outline"}>
                      {task.data.priority || "medium"}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {task.data.projectSlug || "portfolio"}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
