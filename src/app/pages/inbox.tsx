import { useState, type FormEvent } from "react";
import { Lock, Inbox as InboxIcon, RefreshCw, Mail, Globe, Building2 } from "lucide-react";
import { listInquiries, type Inquiry } from "../lib/inquiries";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Container, Section } from "../components/common/container";
import { PageHero } from "../components/common/page-hero";
import { useSeo } from "../lib/seo";

// Simple gate so the inbox isn't wide open. Replace before going live.
const ACCESS_CODE = "jesel2026";

export function Inbox() {
  useSeo({
    title: "Inquiry inbox | Jesel Cura",
    description: "Private inquiry inbox for Jesel Cura contact form submissions.",
    path: "/inbox",
    noindex: true,
  });

  const [unlocked, setUnlocked] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const [items, setItems] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    const data = await listInquiries();
    setItems(data);
    setLoading(false);
  };

  const unlock = async (e: FormEvent) => {
    e.preventDefault();
    if (code.trim() === ACCESS_CODE) {
      setUnlocked(true);
      setError(false);
      await load();
    } else {
      setError(true);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Private"
        title="Inquiry inbox"
        description="Contact form submissions land here. This view is access-code protected and intended for the site owner only."
      />
      <Section>
        <Container className="max-w-4xl">
          {!unlocked ? (
            <form
              onSubmit={unlock}
              className="mx-auto max-w-md rounded-2xl border border-border bg-card p-8 text-center"
            >
              <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-[var(--secondary)] text-[var(--accent)]">
                <Lock className="size-6" />
              </span>
              <h3 className="mt-5">Enter access code</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Default code: <code className="rounded bg-[#efeadf] px-1.5 py-0.5">jesel2026</code>
              </p>
              <div className="mt-6 text-left">
                <Label htmlFor="code">Access code</Label>
                <Input
                  id="code"
                  type="password"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  aria-invalid={error}
                  className="mt-2"
                  placeholder="••••••••"
                />
                {error && <p className="mt-2 text-xs text-destructive">Incorrect code. Try again.</p>}
              </div>
              <Button type="submit" className="mt-5 w-full rounded-full">Unlock</Button>
            </form>
          ) : (
            <div>
              <div className="mb-6 flex items-center justify-between">
                <p className="text-muted-foreground">
                  {items.length} {items.length === 1 ? "inquiry" : "inquiries"}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={load}
                  disabled={loading}
                  className="rounded-full border-foreground/20 bg-transparent hover:bg-foreground/5"
                >
                  <RefreshCw className={loading ? "size-4 animate-spin" : "size-4"} />
                  Refresh
                </Button>
              </div>

              {items.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border bg-card p-16 text-center">
                  <InboxIcon className="mx-auto mb-4 size-10 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    No inquiries yet. Submit the contact form to see one appear here.
                  </p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((it) => (
                    <li key={it.id} className="rounded-2xl border border-border bg-card p-6">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h4 className="text-foreground">{it.name}</h4>
                          <a
                            href={`mailto:${it.email}`}
                            className="flex items-center gap-1.5 text-sm text-[var(--accent)] hover:underline"
                          >
                            <Mail className="size-3.5" /> {it.email}
                          </a>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {new Date(it.createdAt).toLocaleString()}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2 text-xs">
                        {it.topic && (
                          <span className="rounded-full bg-[var(--secondary)] px-3 py-1 text-foreground/80">
                            {it.topic}
                          </span>
                        )}
                        {it.budget && (
                          <span className="rounded-full border border-border px-3 py-1 text-muted-foreground">
                            {it.budget}
                          </span>
                        )}
                        {it.company && (
                          <span className="flex items-center gap-1 rounded-full border border-border px-3 py-1 text-muted-foreground">
                            <Building2 className="size-3" /> {it.company}
                          </span>
                        )}
                        {it.website && (
                          <span className="flex items-center gap-1 rounded-full border border-border px-3 py-1 text-muted-foreground">
                            <Globe className="size-3" /> {it.website}
                          </span>
                        )}
                      </div>

                      <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-foreground/85">
                        {it.message}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
