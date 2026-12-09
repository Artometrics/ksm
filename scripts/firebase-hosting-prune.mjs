#!/usr/bin/env node
/**
 * Prune Firebase Hosting preview channels and old FINALIZED versions.
 * Keeps the live release version plus one previous FINALIZED version for rollback.
 * Project/site: ksm-510519 only.
 */
import { execSync } from "node:child_process";

const PROJECT = "ksm-510519";
const SITE = "ksm-510519";
const PROJECT_BASE = `https://firebasehosting.googleapis.com/v1beta1/projects/${PROJECT}/sites/${SITE}`;
const SITE_BASE = `https://firebasehosting.googleapis.com/v1beta1/sites/${SITE}`;

function token() {
  return execSync("gcloud auth print-access-token", { encoding: "utf8" }).trim();
}

async function api(url, { method = "GET", body } = {}) {
  const res = await fetch(url, {
    method,
    headers: {
      Authorization: `Bearer ${token()}`,
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const text = await res.text();
  let json;
  try {
    json = text ? JSON.parse(text) : {};
  } catch {
    json = { raw: text };
  }
  if (!res.ok) {
    throw new Error(`${method} ${url} → ${res.status}: ${text.slice(0, 500)}`);
  }
  return json;
}

async function listAllVersions() {
  const versions = [];
  let pageToken;
  do {
    const q = new URLSearchParams({ pageSize: "100" });
    if (pageToken) q.set("pageToken", pageToken);
    const data = await api(`${PROJECT_BASE}/versions?${q}`);
    versions.push(...(data.versions ?? []));
    pageToken = data.nextPageToken;
  } while (pageToken);
  return versions;
}

async function main() {
  const deleted = { channels: [], versions: [] };

  const channels = (await api(`${PROJECT_BASE}/channels`)).channels ?? [];
  for (const ch of channels) {
    const id = ch.name?.split("/").pop() ?? "";
    if (!id || id === "live") continue;
    await api(`${PROJECT_BASE}/channels/${id}`, { method: "DELETE" });
    deleted.channels.push(id);
    console.log("deleted channel", id);
  }

  const liveReleases =
    (await api(`${PROJECT_BASE}/channels/live/releases?pageSize=50`)).releases ?? [];
  liveReleases.sort(
    (a, b) => Date.parse(b.createTime ?? 0) - Date.parse(a.createTime ?? 0),
  );
  const liveRelease = liveReleases[0];
  const liveVersionName = liveRelease?.version?.name ?? "";
  const liveVersionId = liveVersionName.split("/").pop() ?? "";

  const versions = (await listAllVersions()).filter((v) => v.status === "FINALIZED");
  versions.sort((a, b) => {
    const ta = Date.parse(a.createTime ?? 0);
    const tb = Date.parse(b.createTime ?? 0);
    return tb - ta;
  });

  const keep = new Set();
  if (liveVersionId) keep.add(liveVersionId);
  const rollback = versions.find((v) => {
    const id = v.name?.split("/").pop();
    return id && id !== liveVersionId;
  });
  if (rollback) {
    keep.add(rollback.name.split("/").pop());
  }

  for (const v of versions) {
    const id = v.name?.split("/").pop();
    if (!id || keep.has(id)) continue;
    await api(`${PROJECT_BASE}/versions/${id}?update_mask=status`, {
      method: "PATCH",
      body: { status: "DELETED" },
    });
    deleted.versions.push(id);
    console.log("deleted version", id);
  }

  console.log(JSON.stringify({ project: PROJECT, site: SITE, keptVersions: [...keep], deleted }, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});