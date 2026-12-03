import { describe, it, expect, beforeEach } from "vitest";
import {
  MACHINE_DAGS,
  checkDisassemblyRule,
  getRemovableParts,
} from "../data/dependencyGraph";
import { useDisassemblyStore } from "../stores/useDisassemblyStore";
import { useReassemblyStore } from "../stores/useReassemblyStore";

describe("MorphDrive Dependency Graph (DAG) Engine", () => {
  it("defines valid DAGs for all 4 curriculum machines", () => {
    expect(Object.keys(MACHINE_DAGS)).toEqual(
      expect.arrayContaining([
        "single-cylinder-engine",
        "gearbox",
        "landing-gear-strut",
        "turbine-stage",
      ])
    );
  });

  it("blocks dependent parts until their blockers are disassembled", () => {
    const res = checkDisassemblyRule("single-cylinder-engine", "CylinderHead", []);
    expect(res.allowed).toBe(false);
    expect(res.unresolvedBlockers).toEqual(
      expect.arrayContaining(["SparkPlug", "IntakeValve", "ExhaustValve"])
    );
  });

  it("unlocks dependent parts once all blockers are removed", () => {
    const res = checkDisassemblyRule("single-cylinder-engine", "CylinderHead", [
      "SparkPlug",
      "IntakeValve",
      "ExhaustValve",
    ]);
    expect(res.allowed).toBe(true);
    expect(res.unresolvedBlockers).toHaveLength(0);
  });

  it("allows every machine to be 100% disassembled following its optimalSequence", () => {
    for (const [machineId, dag] of Object.entries(MACHINE_DAGS)) {
      const removed: string[] = [];
      for (const meshName of dag.optimalSequence) {
        const check = checkDisassemblyRule(machineId, meshName, removed);
        expect(check.allowed, `${machineId}:${meshName} should be unlocked`).toBe(true);
        removed.push(meshName);
      }
      expect(getRemovableParts(machineId, removed)).toHaveLength(0);
    }
  });
});

describe("Disassembly & Reassembly Scoring Engine", () => {
  beforeEach(() => {
    useDisassemblyStore.getState().setMachineId("single-cylinder-engine");
    useReassemblyStore.getState().setMachineId("single-cylinder-engine");
  });

  it("awards +100 points for valid disassembly and deducts -20 (clamped at 0) on blocker violation", () => {
    const store = useDisassemblyStore.getState();

    // Attempt blocked part first -> penalty clamped at 0, errorCount = 1
    const blockedOk = store.attemptDisassemblePart("CylinderHead");
    expect(blockedOk).toBe(false);
    expect(useDisassemblyStore.getState().score).toBe(0);
    expect(useDisassemblyStore.getState().errorCount).toBe(1);
    expect(useDisassemblyStore.getState().errorNotice).not.toBeNull();

    // Valid part -> +100
    const validOk = useDisassemblyStore.getState().attemptDisassemblePart("SparkPlug");
    expect(validOk).toBe(true);
    expect(useDisassemblyStore.getState().score).toBe(100);

    // Another blocked attempt -> 100 - 20 = 80
    const blockedAgain = useDisassemblyStore.getState().attemptDisassemblePart("Piston");
    expect(blockedAgain).toBe(false);
    expect(useDisassemblyStore.getState().score).toBe(80);
    expect(useDisassemblyStore.getState().errorCount).toBe(2);
  });

  it("marks disassembly complete when all parts in optimalSequence are removed", () => {
    const seq = MACHINE_DAGS["turbine-stage"].optimalSequence;
    useDisassemblyStore.getState().setMachineId("turbine-stage");

    for (const part of seq) {
      const ok = useDisassemblyStore.getState().attemptDisassemblePart(part);
      expect(ok).toBe(true);
    }

    const finalState = useDisassemblyStore.getState();
    expect(finalState.isComplete).toBe(true);
    expect(finalState.score).toBe(seq.length * 100);
  });

  it("tracks reverse-DAG reassembly progress and completion", () => {
    const seq = [...MACHINE_DAGS["turbine-stage"].optimalSequence].reverse();
    useReassemblyStore.getState().setMachineId("turbine-stage");

    for (const part of seq) {
      const ok = useReassemblyStore.getState().attemptInstallPart(part);
      expect(ok).toBe(true);
    }

    const finalState = useReassemblyStore.getState();
    expect(finalState.isComplete).toBe(true);
    expect(finalState.score).toBeGreaterThan(0);
  });
});
