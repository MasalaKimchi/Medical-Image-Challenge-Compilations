import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createCalendarText, deriveChallengeState } from "../assets/challenge-core.js";

const data = JSON.parse(await readFile(new URL("../data/challenges.json", import.meta.url), "utf8"));
const get = (id) => data.find((challenge) => challenge.id === id);
const state = (id) => deriveChallengeState(get(id), "2026-10-25");

test("October review distinguishes new entry, restricted testing, and unconfirmed schedules", () => {
  for (const id of ["umud26", "owl27", "jrc27", "cellmapdream26", "lightmycells2", "cobra26"]) {
    assert.equal(state(id).status, "open", id);
    assert.equal(state(id).canJoinNow, true, id);
  }
  assert.equal(state("clearec26").status, "open");
  assert.equal(state("clearec26").canJoinNow, false);
  for (const id of ["fets27", "trials-report27", "bigmri26", "topbrainv2", "chimera-agent26", "learn2reg26"]) {
    assert.equal(state(id).status, "upcoming", id);
    assert.equal(state(id).canJoinNow, false, id);
  }
  for (const id of ["headline26", "selma3d26", "pengwin26", "topaneu26", "rsnaknee26", "medvidu26"]) {
    assert.equal(state(id).status, "closed", id);
  }
  for (const id of ["atm26", "rexgrounding26"]) assert.equal(state(id).status, "live", id);
  assert.equal(get("learn2reg26").lastVerifiedISO, "2026-07-31");
});

test("scored deadlines stay separate from debugging windows and unspecified dates", () => {
  assert.equal(state("owl27").finalSubmissionDeadline, "2026-11-30");
  assert.equal(get("owl27").phases.find((phase) => phase.id === "sanity").endISO, "2026-12-07");
  assert.equal(deriveChallengeState(get("owl27"), "2026-12-01").canJoinNow, false);
  assert.equal(state("jrc27").nextJoinDeadline, "2026-12-18");
  assert.equal(state("jrc27").finalSubmissionDeadline, "2027-01-29");
  assert.equal(state("fets27").finalSubmissionDeadline, "2027-07-31");
  assert.equal(state("trials-report27").finalSubmissionDeadline, "2027-09-10");
  assert.equal(state("topbrainv2").finalSubmissionDeadline, null);
  assert.equal(get("chimera-agent26").phases.find((phase) => phase.id === "round-2").startISO, "2027-01-10");
  assert.equal(get("chimera-agent26").phases.find((phase) => phase.id === "round-2").endISO, null);
  assert.equal(get("chimera-agent26").phases.find((phase) => phase.id === "round-2").startEstimated, true);
});

test("additional events preserve eligibility and resolved deadlines", () => {
  assert.equal(state("facevitals27").nextJoinDeadline, "2026-10-25");
  assert.equal(deriveChallengeState(get("facevitals27"), "2026-10-26").canJoinNow, false);
  assert.equal(state("prisma26").status, "open");
  assert.equal(state("prisma26").canJoinNow, false);
  assert.equal(state("prisma26").finalSubmissionDeadline, null);
  assert.equal(get("prisma26").dataAvailable, "evaluation-only");
  assert.equal(state("sipaimtem26").nextJoinDeadline, "2026-11-09");
  assert.equal(state("sipaimtem26").finalSubmissionDeadline, "2026-11-13");
  assert.match(get("sipaimtem26").statusNote, /Registered teams.*13 Nov/);
  for (const id of ["picai22", "cellseg22", "uls23"]) assert.equal(state(id).status, "live", id);
  for (const id of ["panther25", "trackrad25", "synthrad25", "toothfairy3"]) {
    assert.equal(state(id).status, "open", id);
    assert.notEqual(get(id).prizeType, "cash", `${id} must not advertise a new cash round`);
  }
});

test("filled metadata distinguishes withheld data, future releases and closed access", () => {
  assert.equal(get("echorisk26").dataAvailable, "registration-closed");
  for (const id of ["fets27", "trials-report27", "bigmri26", "jrc27"]) {
    assert.equal(get(id).dataAvailable, "not-yet-released", id);
  }
  assert.equal(get("doserad26").datasetSizeGB, 864);
  assert.equal(get("beetle").datasetSizeGB, 149.029);
  assert.equal(get("dalphin").datasetSizeGB, 1.175);
  assert.equal(get("synthoct26").datasetSizeGB, 0.038);
  assert.equal(state("fetus26").finalSubmissionDeadline, "2026-02-22");
  assert.equal(state("isles26").finalSubmissionDeadline, "2026-08-19");
});

test("expanded discovery separates ongoing evaluation from announced shared tasks", () => {
  for (const id of ["celltracking", "drac22", "amos22"]) {
    const result = deriveChallengeState(get(id), "2026-10-26");
    assert.equal(result.status, "live", id);
    assert.equal(result.canJoinNow, true, id);
    assert.equal(result.finalSubmissionDeadline, id === "imageclefcaption27" ? "2027-04-30" : null, id);
    assert.notEqual(get(id).prizeType, "cash", id);
  }
  for (const id of ["imageclefcaption27", "imageclefgans27", "medvqagi27", "mediqa-magic27"]) {
    const challenge = get(id);
    const result = deriveChallengeState(challenge, "2026-10-26");
    assert.equal(result.status, "upcoming", id);
    assert.equal(result.canJoinNow, false, id);
    assert.equal(result.finalSubmissionDeadline, id === "imageclefcaption27" ? "2027-04-30" : null, id);
    assert.equal(challenge.dataAvailable, "not-yet-released", id);
    assert.equal(challenge.phases.find(p => p.type === "event").startISO, "2027-09-14");
  }
  assert.equal(get("celltracking").phases.find(p => p.id === "linking").startISO, "2026-10-15");
  assert.equal(get("drac22").datasetSizeGB, 2.239);
  assert.equal(get("amos22").datasetSizeGB, 24.234);
});

test("November review separates closed entry, active restricted rounds, and provisional dates", () => {
  const november = id => deriveChallengeState(get(id), "2026-11-11");
  assert.equal(november("prisma26").canJoinNow, false);
  for (const id of ["sipaimtem26", "facevitals27", "clearec26"]) {
    assert.equal(november(id).status, "open", id);
    assert.equal(november(id).canJoinNow, false, id);
  }
  assert.equal(november("sipaimtem26").finalSubmissionDeadline, "2026-11-13");
  assert.equal(deriveChallengeState(get("sipaimtem26"), "2026-11-14").status, "closed");
  assert.equal(november("owl27").currentPhases.find(p => p.id === "test").startISO, "2026-11-05");
  assert.equal(get("owl27").phases.find(p => p.id === "paper").endISO, "2026-11-13");
  for (const id of ["bigmri26", "chimera-agent26", "learn2reg26"]) {
    assert.equal(november(id).status, "upcoming", id);
    assert.equal(november(id).canJoinNow, false, id);
  }
  const calendar = createCalendarText([get("sipaimtem26"), get("chimera-agent26"), get("bigmri26")]);
  assert.match(calendar, /UID:sipaimtem26-final@/);
  assert.doesNotMatch(calendar, /UID:chimera-agent26-(round-2|validation-2)@/);
  assert.doesNotMatch(calendar, /UID:bigmri26-/);
  assert.equal(november("umud26").canJoinNow, true);
  assert.equal(november("umud26").nextSubmissionDeadline, "2026-11-14");
  assert.equal(get("foundus26").lastVerifiedISO, "2026-08-15");
});

test("repaired organizer sources do not turn conference dates into participant cutoffs", () => {
  assert.equal(get("cxrlt26").url, "https://rad-lt.github.io/CXR-LT-2026/");
  assert.equal(get("endouc").url, "https://endouc.github.io/EndoUC-CV.github.io/");
  assert.equal(get("cxrlt26").phases.find(p => p.id === "test").startISO, null);
  for (const id of ["endouc", "csv26"]) {
    assert.equal(get(id).phases.find(p => p.id === "development").endISO, null, id);
    assert.ok(get(id).phases.some(p => p.type === "event" && !p.participation), id);
    assert.equal(deriveChallengeState(get(id), "2026-11-11").status, "closed", id);
  }
});

test("STP interest form does not establish formal team entry", () => {
  const stp = get("stp26");
  const review = deriveChallengeState(stp, "2026-12-13");
  assert.equal(review.status, "upcoming");
  assert.equal(review.canJoinNow, false);
  assert.equal(stp.phases.find(p => p.type === "registration").endISO, null);
  assert.equal(stp.phases.find(p => p.type === "test").endISO, "2027-03-05");
});

test("December review separates benchmark access, team deadlines and planned launches", () => {
  const now = id => deriveChallengeState(get(id), "2026-12-13");
  assert.equal(now("doserad26").canJoinNow, true);
  assert.equal(now("thorsynth27").nextJoinDeadline, "2027-02-01");
  assert.equal(now("pankcc27").finalSubmissionDeadline, "2027-02-22");
  for (const id of ["pankcc27", "prisma26", "lightmycells2", "chimera-agent26"]) {
    assert.equal(now(id).canJoinNow, false, id);
  }
  assert.equal(now("lightmycells2").status, "open");
  assert.equal(get("chimera-agent26").phases.find(p => p.id === "validation-2").endISO, "2027-01-10");
});
