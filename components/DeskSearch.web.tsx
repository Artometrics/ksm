import { useEffect, useMemo, useRef, useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

type Row = {
  title: string;
  line: string;
  href: string;
  tags: string[];
  kind: string;
};

export function DeskSearch({
  placeholder = "Search",
  inline = false,
  onQueryChange,
}: {
  placeholder?: string;
  /** Results flow in the page (menu overlay) instead of a dropdown. */
  inline?: boolean;
  onQueryChange?: (query: string) => void;
}) {
  const inputRef = useRef<TextInput>(null);
  const htmlRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState<Row[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let dead = false;
    fetch("/search-index.json")
      .then((res) => res.json())
      .then((data: Row[]) => {
        if (!dead) {
          setRows(data);
          setReady(true);
        }
      })
      .catch(() => {
        if (!dead) setReady(true);
      });
    return () => {
      dead = true;
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);
      if (typing) return;
      const slash = event.key === "/";
      const chord =
        (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (!slash && !chord) return;
      event.preventDefault();
      (htmlRef.current ?? inputRef.current)?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return rows
      .filter((row) => {
        const hay = [row.title, row.line, row.kind, ...row.tags]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 8);
  }, [query, rows]);

  if (inline) {
    return (
      <div className="v2-search">
        <input
          ref={htmlRef}
          className="v2-search-input"
          type="search"
          value={query}
          placeholder={placeholder}
          aria-label="Search projects, articles, and tags"
          autoCapitalize="none"
          autoCorrect="off"
          onChange={(event) => {
            setQuery(event.target.value);
            onQueryChange?.(event.target.value);
          }}
        />
        {query.trim().length > 0 ? (
          <div className="v2-search-results" role="listbox" aria-label="Search results">
            {!ready ? <p className="v2-search-empty">Loading the index.</p> : null}
            {ready && matches.length === 0 ? (
              <p className="v2-search-empty">No matches for “{query.trim()}”.</p>
            ) : null}
            {matches.map((row) => (
              <a key={row.href + row.title} className="v2-search-row v2-press" href={row.href}>
                <span className="v2-kicker v2-kicker--red">{row.kind}</span>
                <span className="v2-search-title">{row.title}</span>
                <span className="v2-search-line">{row.line}</span>
              </a>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <View style={{ position: "relative", flexGrow: 1, maxWidth: 420 }}>
      <TextInput
        ref={inputRef}
        value={query}
        onChangeText={(next) => {
          setQuery(next);
          onQueryChange?.(next);
        }}
        placeholder={placeholder}
        placeholderTextColor="#7A7166"
        accessibilityLabel="Search projects, papers, and tags"
        autoCapitalize="none"
        autoCorrect={false}
        className="ksm-search"
        style={{
          borderWidth: 1,
          borderColor: "var(--rule)",
          backgroundColor: "var(--card)",
          color: "var(--ink)",
          fontSize: 16,
          paddingHorizontal: 10,
          paddingVertical: 8,
          borderRadius: 0,
        }}
      />
      {query.trim().length > 0 && (
        <View
          className="ksm-palette"
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            zIndex: 60,
            backgroundColor: "var(--card)",
            borderWidth: 1,
            borderColor: "var(--rule)",
            marginTop: 4,
          }}
        >
          {!ready && (
            <Text style={{ padding: 10, color: "var(--ink)" }}>Loading the index.</Text>
          )}
          {ready && matches.length === 0 && (
            <Text style={{ padding: 10, color: "var(--ink)" }}>No matches.</Text>
          )}
          {matches.map((row) => (
            <Pressable
              key={row.href + row.title}
              onPress={() => {
                if (row.href.startsWith("http")) {
                  window.location.href = row.href;
                } else {
                  window.location.assign(row.href);
                }
              }}
              style={{ paddingHorizontal: 10, paddingVertical: 8 }}
            >
              <Text style={{ color: "var(--ink)", fontSize: 15 }}>{row.title}</Text>
              <Text style={{ color: "var(--muted)", fontSize: 13 }}>{row.line}</Text>
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
}
