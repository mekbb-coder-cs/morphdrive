# Phase 11: Testing & Quality Assurance (Weeks 19-21)
## Unit, API, E2E, Performance & Student SUS Usability Evaluation

**Document Identifier**: `DOC-PHASE-11-TESTING-QA-V1.0`  
**Status**: Test Suites Implemented & Verified  
**Date**: December 2026  

---

## 1. Automated Testing Matrix

### 1.1 Unit Tests (Vitest — `@morphdrive/web`)
- **File**: `apps/web/src/tests/dependencyGraphAndScoring.test.ts`
- **Coverage**:
  - **DAG Validation (`checkDisassemblyRule`, `getRemovableParts`)**: Verifies all 4 curriculum machines (`single-cylinder-engine`, `gearbox`, `landing-gear-strut`, `turbine-stage`) enforce prerequisite blockers and unlock 100% of components along `optimalSequence`.
  - **Disassembly Scoring (`useDisassemblyStore`)**: Verifies `+100` pts per valid extraction, `-20` pts penalty (clamped at `0`) on blocker violations, `errorCount` increments, and `isComplete` transition.
  - **Reassembly Scoring (`useReassemblyStore`)**: Verifies reverse-DAG installation order and completion state.

### 1.2 API Integration Tests (Supertest + Vitest — `@morphdrive/api`)
- **File**: `apps/api/src/tests/api.test.ts`
- **Coverage** (12 test cases):
  - `GET /health` -> 200 OK
  - `GET /api-docs/` -> 200 Swagger UI HTML
  - `POST /api/auth/register` -> 201 + JWT + Set-Cookie; 400 on invalid payload
  - `POST /api/auth/login` -> 401 on invalid credentials
  - `POST /api/machines` & `POST /api/upload/model` -> 401 when unauthenticated
  - `GET /api/analytics/student` -> 200 student metrics & badges
  - `GET /api/analytics/instructor` -> 200 class overview & step failure stats
  - `GET /api/analytics/export/csv` -> 200 RFC 4180 CSV gradebook stream
  - `GET /api/admin/users` & `PATCH /api/admin/users/:id/role` -> 401 when unauthenticated

### 1.3 End-to-End Tests (Playwright)
- **Config**: `apps/web/playwright.config.ts`
- **Spec**: `apps/web/e2e/login-to-assembly.spec.ts`
- **Flow**: Verifies API health, opens Inspect 3D mode, switches to Disassembly Lab, navigates Learning Lab (Tutorials + Quizzes), and verifies Role-Based Dashboards (Student -> Instructor -> Admin).

---

## 2. Performance & Low-End Laptop FPS Protocol

### 2.1 Lighthouse & Bundle Benchmarks
- **Entry Bundle**: `10.67 kB` (`3.92 kB` gzipped) via `React.lazy()` route splitting and `manualChunks` in `vite.config.ts`.
- **Target Thresholds**:
  - Lighthouse Performance $\ge 85$, Accessibility $\ge 90$, Best Practices $\ge 95$.
  - Low-end laptop WebGL target (Intel Iris Xe / Apple M1 / 8GB RAM): $\ge 30\text{ FPS}$ during orbit/explode, $\le 1.5\text{ s}$ `.glb` load via idle preloading + Draco decoding.

---

## 3. Usability Testing Protocol (10+ Students — System Usability Scale / SUS)

For the academic evaluation report, conduct moderated 15-minute lab sessions with $N \ge 10$ engineering students performing:
1. Inspecting & exploding the Landing Gear Strut.
2. Completing guided Disassembly & Reassembly.
3. Taking a 3D Part Quiz and viewing the Student Dashboard.

### Standard 10-Item SUS Questionnaire (1 = Strongly Disagree, 5 = Strongly Agree)
1. I think that I would like to use MorphDrive frequently.
2. I found MorphDrive unnecessarily complex.
3. I thought MorphDrive was easy to use.
4. I think that I would need the support of a technical person to use MorphDrive.
5. I found the various functions in MorphDrive were well integrated.
6. I thought there was too much inconsistency in MorphDrive.
7. I would imagine that most engineering students would learn to use MorphDrive very quickly.
8. I found MorphDrive very cumbersome to use.
9. I felt very confident using MorphDrive.
10. I needed to learn a lot of things before I could get going with MorphDrive.

**SUS Scoring Formula**:
$$\text{SUS} = 2.5 \times \left[ \sum_{i \in \{1,3,5,7,9\}} (Q_i - 1) + \sum_{i \in \{2,4,6,8,10\}} (5 - Q_i) \right]$$
*(Target benchmark: Mean SUS $\ge 75.0$, Grade B+ / "Good–Excellent")*
