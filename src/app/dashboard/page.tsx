"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import {
  Loader2, Copy, Check, Sparkles,
  Mail as MailIcon, Code, Type, RefreshCw,
  PenLine,
} from "lucide-react";
import { Light as SyntaxHighlighter } from "react-syntax-highlighter";
import xml from "react-syntax-highlighter/dist/esm/languages/hljs/xml";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";

SyntaxHighlighter.registerLanguage("xml", xml);

type EmailJson = {
  subject: string;
  headline?: string;
  paragraphs: string[];
  call_to_action?: string;
  call_to_action_url?: string;
  footer_text: string;
};

function extractUrl(text: string): string | null {
  const match = text.match(/https?:\/\/[^\s"')]+/);
  return match ? match[0] : null;
}

function renderHtmlTemplate(
  data: EmailJson,
  color: string,
  company: string,
  templateTheme: string
): string {
  const paragraphsHtml = data.paragraphs
    .map((p) => `<p style="margin: 0 0 16px 0; font-size: 15px; line-height: 1.7;">${p}</p>`)
    .join("");

  const ctaUrl = data.call_to_action_url || "#";
  const ctaButton = data.call_to_action
    ? `<div style="text-align: center; margin: 28px 0;">
        <a href="${ctaUrl}" target="_blank" rel="noopener noreferrer"
          style="display: inline-block; padding: 14px 28px; background-color: ${color};
          color: #ffffff; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 15px;">
          ${data.call_to_action}
        </a>
      </div>`
    : "";

  const footerText = data.footer_text.replace(/\n/g, "<br>");

  if (templateTheme === "minimalist") {
    return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #333; margin: 0; padding: 40px 20px; background-color: #f9f9f9;">
  <div style="max-width: 600px; margin: 0 auto; background: #ffffff; padding: 36px; border-radius: 8px; border-top: 4px solid ${color};">
    ${data.headline ? `<h1 style="color: #111; font-size: 22px; margin-top: 0; margin-bottom: 20px;">${data.headline}</h1>` : ""}
    ${paragraphsHtml}
    ${ctaButton}
    <div style="margin-top: 32px; font-size: 14px; color: #666; border-top: 1px solid #eee; padding-top: 20px;">
      <p style="margin: 0;">${footerText}</p>
      <p style="margin-top: 12px; font-size: 12px; color: #aaa;">&copy; ${new Date().getFullYear()} ${company}. All rights reserved.</p>
    </div>
  </div>
</body>
</html>`;
  }

  return `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; line-height: 1.5; color: #444; margin: 0; padding: 40px 20px; background-color: #f4f4f5;">
  <div style="max-width: 600px; margin: 0 auto; background: #ffffff; overflow: hidden; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.08);">
    <div style="background-color: ${color}; padding: 28px 32px; text-align: center;">
      <h2 style="margin: 0; color: white; font-size: 22px; font-weight: 600; letter-spacing: 0.5px;">${company}</h2>
    </div>
    <div style="padding: 36px 32px;">
      ${data.headline ? `<h1 style="color: ${color}; font-size: 22px; margin-top: 0; margin-bottom: 20px;">${data.headline}</h1>` : ""}
      ${paragraphsHtml}
      ${ctaButton}
      <p style="margin-top: 32px; font-size: 14px; color: #666;">${footerText}</p>
    </div>
    <div style="background-color: #fafafa; padding: 16px 32px; text-align: center; font-size: 12px; color: #aaa; border-top: 1px solid #eaeaea;">
      &copy; ${new Date().getFullYear()} ${company}. All rights reserved.
    </div>
  </div>
</body>
</html>`;
}

export default function Dashboard() {
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("professional");
  const [length, setLength] = useState("medium");

  // Brand Kit
  const [brandEnabled, setBrandEnabled] = useState(true);
  const [companyName, setCompanyName] = useState("My Awesome Company");
  const [brandColor, setBrandColor] = useState("#6B21A8");
  const [theme, setTheme] = useState("modern");

  // Generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [resultData, setResultData] = useState<EmailJson | null>(null);

  // Editable content states
  const [editableHtml, setEditableHtml] = useState("");
  const [previewHtml, setPreviewHtml] = useState(""); // what the iframe actually shows
  const [editablePlainText, setEditablePlainText] = useState("");
  const [htmlEditMode, setHtmlEditMode] = useState(false); // false = syntax view, true = editable textarea
  const [previewNeedsRefresh, setPreviewNeedsRefresh] = useState(false);

  const [activeTab, setActiveTab] = useState("preview");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const buildPlainText = (data: EmailJson): string => {
    const ctaPart = data.call_to_action
      ? `\n\n[${data.call_to_action}${data.call_to_action_url ? ` → ${data.call_to_action_url}` : ""}]`
      : "";
    return [
      `Subject: ${data.subject}`,
      data.headline ? `\n${data.headline}` : "",
      `\n\n${data.paragraphs.join("\n\n")}`,
      ctaPart,
      `\n\n${data.footer_text}`,
    ]
      .filter(Boolean)
      .join("");
  };

  const handleCopy = () => {
    const content = activeTab === "text" ? editablePlainText : editableHtml;
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleHtmlChange = (value: string) => {
    setEditableHtml(value);
    setPreviewNeedsRefresh(true);
  };

  const handleRefreshPreview = () => {
    setPreviewHtml(editableHtml);
    setPreviewNeedsRefresh(false);
  };

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError("Please enter a topic for your email.");
      return;
    }

    setError("");
    setResultData(null);
    setEditableHtml("");
    setPreviewHtml("");
    setEditablePlainText("");
    setHtmlEditMode(false);
    setPreviewNeedsRefresh(false);
    setIsGenerating(true);
    setCopied(false);
    setActiveTab(brandEnabled ? "preview" : "text");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, tone, length }),
      });

      if (!response.ok) throw new Error("Failed to generate email");

      const data = await response.json();
      const json: EmailJson = data.result;

      // Smart CTA link: use what AI returned, then fall back to extracting from topic
      if (!json.call_to_action_url && json.call_to_action) {
        const urlFromTopic = extractUrl(topic);
        if (urlFromTopic) json.call_to_action_url = urlFromTopic;
        else json.call_to_action = undefined;
      }

      setResultData(json);

      const plain = buildPlainText(json);
      setEditablePlainText(plain);

      if (brandEnabled) {
        const html = renderHtmlTemplate(json, brandColor, companyName, theme);
        setEditableHtml(html);
        setPreviewHtml(html);
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsGenerating(false);
    }
  };

  const hasResult = !!resultData && !isGenerating;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="flex-1 container px-4 md:px-6 py-12 max-w-6xl mx-auto">
        <div className="flex flex-col gap-8 lg:flex-row">

          {/* ── Left column ── */}
          <div className="w-full lg:w-5/12 space-y-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
              <p className="text-muted-foreground mt-2">Configure content and brand settings.</p>
            </div>

            {/* Content */}
            <Card className="glass-card border-white/10 bg-white/5">
              <CardHeader>
                <CardTitle>Content</CardTitle>
                <CardDescription>What should the AI write about?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="topic">Topic / Instructions</Label>
                  <Textarea
                    id="topic"
                    placeholder="e.g. Follow up on Tuesday's meeting. Include a link: https://example.com/report"
                    className="min-h-[100px] bg-white/5 border-white/10 resize-none"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  />
                  {error && <p className="text-sm text-destructive">{error}</p>}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="tone">Tone</Label>
                    <Select value={tone} onValueChange={(v) => setTone(v || "professional")}>
                      <SelectTrigger id="tone" className="bg-white/5 border-white/10">
                        <SelectValue placeholder="Select tone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="professional">Professional</SelectItem>
                        <SelectItem value="casual">Casual</SelectItem>
                        <SelectItem value="persuasive">Persuasive</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="length">Length</Label>
                    <Select value={length} onValueChange={(v) => setLength(v || "medium")}>
                      <SelectTrigger id="length" className="bg-white/5 border-white/10">
                        <SelectValue placeholder="Select length" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="short">Short</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="long">Long</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Brand Kit */}
            <Card className="glass-card border-white/10 bg-white/5">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Brand Kit</CardTitle>
                    <CardDescription className="mt-1">Visual HTML styling for the email.</CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Label htmlFor="brand-toggle" className="text-sm text-muted-foreground">
                      {brandEnabled ? "On" : "Off"}
                    </Label>
                    <Switch id="brand-toggle" checked={brandEnabled} onCheckedChange={setBrandEnabled} />
                  </div>
                </div>
              </CardHeader>

              {brandEnabled && (
                <CardContent className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Company Name</Label>
                    <Input
                      id="companyName"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="bg-white/5 border-white/10"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="theme">Template Theme</Label>
                      <Select value={theme} onValueChange={(v) => setTheme(v || "modern")}>
                        <SelectTrigger id="theme" className="bg-white/5 border-white/10">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="modern">Modern (Header)</SelectItem>
                          <SelectItem value="minimalist">Minimalist</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="brandColor">Brand Color</Label>
                      <div className="flex gap-2 items-center">
                        <Input
                          type="color"
                          id="brandColor"
                          value={brandColor}
                          onChange={(e) => setBrandColor(e.target.value)}
                          className="w-12 h-10 p-1 bg-white/5 border-white/10 cursor-pointer"
                        />
                        <Input
                          type="text"
                          value={brandColor}
                          onChange={(e) => setBrandColor(e.target.value)}
                          className="flex-1 bg-white/5 border-white/10 uppercase"
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>

            <Button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="w-full bg-primary hover:bg-primary/90 text-white h-12 text-base"
            >
              {isGenerating ? (
                <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Generating...</>
              ) : (
                <><Sparkles className="mr-2 h-4 w-4" />Generate Email</>
              )}
            </Button>
          </div>

          {/* ── Right column ── */}
          <div className="w-full lg:w-7/12 flex flex-col mt-8 lg:mt-14">
            {resultData && (
              <div className="mb-4 bg-primary/20 border border-primary/30 p-3 rounded-lg text-sm">
                <strong className="text-primary">Subject:</strong>{" "}
                <span className="text-foreground/90">{resultData.subject}</span>
              </div>
            )}

            <Card className="glass-card flex-1 min-h-[580px] border-white/10 bg-white/5 overflow-hidden flex flex-col">
              <CardContent className="flex-1 p-0 h-full flex flex-col relative">
                {/* Generating overlay */}
                {isGenerating && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4 bg-background/60 backdrop-blur-sm z-10">
                    <Loader2 className="h-10 w-10 animate-spin text-primary" />
                    <p className="text-base text-muted-foreground">Crafting your email…</p>
                  </div>
                )}

                {/* Empty state */}
                {!resultData && !isGenerating && (
                  <div className="h-full w-full flex flex-col items-center justify-center text-muted-foreground p-6 text-center min-h-[500px]">
                    <MailIcon className="h-16 w-16 text-muted-foreground/20 mb-6" />
                    <h3 className="text-xl font-medium mb-2">No Email Generated Yet</h3>
                    <p className="max-w-xs text-sm">Fill out the content and brand settings, then click Generate.</p>
                  </div>
                )}

                {/* Result */}
                {hasResult && (
                  <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full h-full flex flex-col">
                    {/* Tab bar */}
                    <div className="flex justify-between items-center border-b border-white/10 px-2 py-1.5 bg-black/20 shrink-0">
                      <TabsList className="bg-transparent gap-1">
                        {brandEnabled && (
                          <>
                            <TabsTrigger value="preview" className="data-[state=active]:bg-white/10 gap-1.5 text-xs">
                              <MailIcon className="w-3.5 h-3.5" /> Preview
                            </TabsTrigger>
                            <TabsTrigger value="html" className="data-[state=active]:bg-white/10 gap-1.5 text-xs">
                              <Code className="w-3.5 h-3.5" /> HTML
                            </TabsTrigger>
                          </>
                        )}
                        <TabsTrigger value="text" className="data-[state=active]:bg-white/10 gap-1.5 text-xs">
                          <Type className="w-3.5 h-3.5" /> Text
                        </TabsTrigger>
                      </TabsList>

                      <div className="flex gap-1 items-center pr-1">
                        {/* HTML tab extras */}
                        {activeTab === "html" && brandEnabled && (
                          <>
                            <Button
                              variant="ghost"
                              size="sm"
                              className={`text-xs gap-1 ${htmlEditMode ? "text-primary" : "text-muted-foreground"}`}
                              onClick={() => setHtmlEditMode((v) => !v)}
                            >
                              <PenLine className="h-3.5 w-3.5" />
                              {htmlEditMode ? "Viewing" : "Edit"}
                            </Button>
                            {htmlEditMode && previewNeedsRefresh && (
                              <Button
                                variant="ghost"
                                size="sm"
                                className="text-xs gap-1 text-amber-400 hover:text-amber-300"
                                onClick={handleRefreshPreview}
                              >
                                <RefreshCw className="h-3.5 w-3.5" /> Apply
                              </Button>
                            )}
                          </>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={handleCopy}
                          className="text-muted-foreground hover:text-foreground text-xs gap-1"
                        >
                          {copied ? (
                            <Check className="h-3.5 w-3.5 text-green-500" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                          {copied ? "Copied!" : activeTab === "text" ? "Copy Text" : "Copy HTML"}
                        </Button>
                      </div>
                    </div>

                    {/* Preview tab — shows previewHtml (only updated on "Apply") */}
                    {brandEnabled && (
                      <TabsContent value="preview" className="flex-1 m-0 p-0 relative">
                        {previewNeedsRefresh && (
                          <div className="absolute top-2 left-1/2 -translate-x-1/2 z-10 bg-amber-500/90 text-black text-xs font-medium px-3 py-1 rounded-full shadow">
                            Preview outdated — click "Apply" to update
                          </div>
                        )}
                        <iframe
                          srcDoc={previewHtml}
                          className="w-full h-full min-h-[500px] border-0 bg-white"
                          title="Email Preview"
                          sandbox="allow-popups allow-popups-to-escape-sandbox"
                        />
                      </TabsContent>
                    )}

                    {/* HTML tab — syntax view OR editable textarea */}
                    {brandEnabled && (
                      <TabsContent value="html" className="flex-1 m-0 p-0 overflow-auto">
                        {htmlEditMode ? (
                          <Textarea
                            value={editableHtml}
                            onChange={(e) => handleHtmlChange(e.target.value)}
                            className="h-full min-h-[500px] w-full border-0 focus-visible:ring-0 resize-none bg-[#1e1e1e] text-[#d4d4d4] font-mono text-[13px] p-5 rounded-none leading-relaxed"
                            spellCheck={false}
                          />
                        ) : (
                          <SyntaxHighlighter
                            language="xml"
                            style={atomOneDark}
                            customStyle={{ margin: 0, minHeight: "500px", height: "100%", fontSize: "13px", borderRadius: 0 }}
                            wrapLines
                            showLineNumbers
                          >
                            {editableHtml}
                          </SyntaxHighlighter>
                        )}
                      </TabsContent>
                    )}

                    {/* Text tab — fully editable */}
                    <TabsContent value="text" className="flex-1 m-0 p-0">
                      <Textarea
                        value={editablePlainText}
                        onChange={(e) => setEditablePlainText(e.target.value)}
                        className="h-full min-h-[500px] w-full border-0 focus-visible:ring-0 resize-none bg-transparent p-6 text-base leading-relaxed font-mono"
                        spellCheck={false}
                      />
                    </TabsContent>
                  </Tabs>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
