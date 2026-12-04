import { describe, expect, it } from "vitest";
import { EVENT_COLLABORATION, eventCollaborationWaUrl } from "./event-collaboration";

describe("venue collaboration agreements", () => {
  it("offers talent fee, sharing and ticketing without a fixed rate", () => {
    expect(EVENT_COLLABORATION.models.map(model => model.id)).toEqual(["talent-fee", "sharing", "ticketing"]);
    for (const model of EVENT_COLLABORATION.models) {
      expect(Object.keys(model)).not.toContain("price");
      expect(Object.keys(model)).not.toContain("percentage");
    }
  });
  it("includes concept, talent, publication, design and crew", () => {
    expect(EVENT_COLLABORATION.support.map(item => item.id)).toEqual(["concept", "talent", "publication", "design", "crew"]);
  });
  it("carries the selected collaboration scheme into the WhatsApp consultation", () => {
    const url = new URL(eventCollaborationWaUrl("sharing"));
    expect(url.pathname).toBe("/6285724981356");
    expect(url.searchParams.get("text")).toContain("skema Sharing");
  });
});