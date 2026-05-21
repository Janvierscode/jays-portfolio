"use client";

import { UploadCloud } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

const buckets = ["portfolio-media", "resume", "certificates"];

export function MediaUploader() {
  const [bucket, setBucket] = useState(buckets[0]);
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);

  async function upload(formData: FormData) {
    const file = formData.get("file");
    const supabase = getSupabaseBrowserClient();

    if (!supabase || !(file instanceof File)) {
      toast.error("Choose a file and configure Supabase.");
      return;
    }

    setLoading(true);
    const path = `${Date.now()}-${file.name.replaceAll(" ", "-")}`;
    const { error } = await supabase.storage.from(bucket).upload(path, file, {
      cacheControl: "31536000",
      upsert: false
    });
    setLoading(false);

    if (error) {
      toast.error(error.message);
      return;
    }

    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    setUrl(data.publicUrl);
    await navigator.clipboard.writeText(data.publicUrl);
    toast.success("Uploaded and copied public URL.");
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void upload(new FormData(event.currentTarget));
      }}
      className="rounded-xl border border-border/70 bg-card/55 p-5"
    >
      <h2 className="text-lg font-semibold">Media uploader</h2>
      <p className="mt-1 text-sm leading-6 text-muted-foreground">
        Upload project images, certificates, videos, or resumes to Supabase Storage.
      </p>
      <div className="mt-5 grid gap-4 md:grid-cols-[0.28fr_0.72fr]">
        <div className="grid gap-2">
          <Label htmlFor="bucket">Bucket</Label>
          <select
            id="bucket"
            value={bucket}
            onChange={(event) => setBucket(event.target.value)}
            className="h-10 rounded-md border border-input bg-background/60 px-3 text-sm"
          >
            {buckets.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="file">File</Label>
          <Input id="file" name="file" type="file" />
        </div>
      </div>
      <Button type="submit" className="mt-5" disabled={loading}>
        <UploadCloud className="size-4" />
        {loading ? "Uploading..." : "Upload asset"}
      </Button>
      {url ? (
        <p className="mt-4 break-all rounded-md bg-muted/50 p-3 text-xs text-muted-foreground">
          {url}
        </p>
      ) : null}
    </form>
  );
}

