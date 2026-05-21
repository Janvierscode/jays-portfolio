"use client";

import { Command as CommandPrimitive } from "cmdk";
import { ArrowUpRight, BriefcaseBusiness, FileText, Home, Mail, Search, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, type ComponentType } from "react";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { PortfolioData } from "@/types/content";

function isEditableTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  return Boolean(
    target.closest("input, textarea, select, [contenteditable='true']")
  );
}

export function CommandPalette({
  data,
  open,
  onOpenChange
}: {
  data: PortfolioData;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      if (isEditableTarget(event.target)) return;

      if ((event.key === "k" && (event.metaKey || event.ctrlKey)) || event.key === "/") {
        event.preventDefault();
        onOpenChange(!open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [onOpenChange, open]);

  const run = (callback: () => void) => {
    onOpenChange(false);
    callback();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden p-0">
        <DialogTitle className="sr-only">Command palette</DialogTitle>
        <CommandPrimitive className="bg-popover text-popover-foreground">
          <div className="flex items-center border-b border-border px-3">
            <Search className="mr-2 size-4 shrink-0 opacity-50" />
            <CommandPrimitive.Input
              placeholder="Search work, writing, shortcuts..."
              className="flex h-12 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
          <CommandPrimitive.List className="max-h-[420px] overflow-y-auto p-2">
            <CommandPrimitive.Empty className="py-6 text-center text-sm text-muted-foreground">
              No result found.
            </CommandPrimitive.Empty>
            <CommandPrimitive.Group heading="Navigate" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-muted-foreground">
              <CommandItem icon={Home} label="Home" onSelect={() => run(() => router.push("/"))} />
              <CommandItem icon={BriefcaseBusiness} label="Projects" onSelect={() => run(() => router.push("/projects"))} />
              <CommandItem icon={FileText} label="Blog" onSelect={() => run(() => router.push("/blog"))} />
              <CommandItem icon={Mail} label="Contact" onSelect={() => run(() => router.push("/#contact"))} />
            </CommandPrimitive.Group>

            <CommandPrimitive.Group heading="Featured work" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-muted-foreground">
              {data.projects.slice(0, 5).map((project) => (
                <CommandItem
                  key={project.id}
                  icon={Sparkles}
                  label={project.title}
                  meta={project.category}
                  onSelect={() => run(() => router.push(`/projects/${project.slug}`))}
                />
              ))}
            </CommandPrimitive.Group>

            <CommandPrimitive.Group heading="Writing" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:text-muted-foreground">
              {data.blogPosts.slice(0, 4).map((post) => (
                <CommandItem
                  key={post.id}
                  icon={ArrowUpRight}
                  label={post.title}
                  meta={post.category}
                  onSelect={() => run(() => router.push(`/blog/${post.slug}`))}
                />
              ))}
            </CommandPrimitive.Group>
          </CommandPrimitive.List>
        </CommandPrimitive>
      </DialogContent>
    </Dialog>
  );
}

function CommandItem({
  icon: Icon,
  label,
  meta,
  onSelect
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  meta?: string;
  onSelect: () => void;
}) {
  return (
    <CommandPrimitive.Item
      value={`${label} ${meta || ""}`}
      onSelect={onSelect}
      className="flex cursor-pointer select-none items-center gap-3 rounded-md px-3 py-3 text-sm outline-none aria-selected:bg-muted"
    >
      <Icon className="size-4 text-primary" />
      <span className="flex-1">{label}</span>
      {meta ? <span className="text-xs text-muted-foreground">{meta}</span> : null}
    </CommandPrimitive.Item>
  );
}
