/**
 * StudyFly – Paper Metadata & Resource Registry (Stage 5)
 *
 * Principles:
 * - Never invent papers or claim availability without evidence
 * - Separate metadata from URL generation
 * - Support board-specific formats
 * - Mark resources as available | external | unavailable | unverified
 *
 * Official Cambridge past papers are primarily behind the School Support Hub
 * (registered schools only). Public official sources are limited to specimens.
 * Third-party mirrors are treated as external/unverified.
 */

export const RESOURCE_TYPES = {
  qp: { id: "qp", label: "Question Paper", short: "QP" },
  ms: { id: "ms", label: "Mark Scheme", short: "MS" },
  er: { id: "er", label: "Examiner Report", short: "ER" },
  gt: { id: "gt", label: "Grade Thresholds", short: "GT" },
  in: { id: "in", label: "Insert", short: "IN" }
};

export const AVAILABILITY = {
  available: "available",
  external: "external",
  unavailable: "unavailable",
  unverified: "unverified"
};

export const SESSIONS = {
  caie: {
    m: { code: "m", label: "Feb/March", short: "F/M" },
    s: { code: "s", label: "May/June", short: "M/J" },
    w: { code: "w", label: "Oct/Nov", short: "O/N" }
  },
  edexcel: {
    jan: { code: "jan", label: "January", short: "Jan" },
    june: { code: "june", label: "June", short: "June" },
    nov: { code: "nov", label: "November", short: "Nov" }
  },
  "oxford-aqa": {
    june: { code: "june", label: "June", short: "June" },
    nov: { code: "nov", label: "November", short: "Nov" }
  }
};

export function buildPaperTitle({ subjectCode, component, year, session, resourceType, board }) {
  const sess = SESSIONS[board]?.[session]?.short || session;
  const type = RESOURCE_TYPES[resourceType]?.short || resourceType.toUpperCase();
  return `${subjectCode}/${component} ${sess} ${String(year).slice(-2)} · ${type}`;
}

function caiePatternUrl(subjectCode, year, session, component, resourceType) {
  const yy = String(year).slice(-2);
  const sess = session.toLowerCase();
  const base = "https://papers.gceguide.com";
  const filename = `${subjectCode}_${sess}${yy}_${resourceType}_${component}.pdf`;
  return `${base}/${subjectCode}/${filename}`;
}

export function createResources({
  board,
  qualification,
  subjectCode,
  subjectName,
  year,
  session,
  component,
  resourceTypes = ["qp", "ms"]
}) {
  const isFuture =
    year > 2026 ||
    (year === 2026 && (session === "w" || session === "nov"));

  return resourceTypes.map(rt => {
    let availability = AVAILABILITY.unverified;
    let url = null;

    if (isFuture) {
      availability = AVAILABILITY.unavailable;
    } else if (board === "caie") {
      url = caiePatternUrl(subjectCode, year, session, component, rt);
      availability = AVAILABILITY.external;
    } else {
      availability = AVAILABILITY.unverified;
      url = null;
    }

    return {
      board,
      qualification,
      subjectCode,
      subjectName,
      year,
      session,
      component,
      resourceType: rt,
      availability,
      url,
      title: buildPaperTitle({
        subjectCode,
        component,
        year,
        session,
        resourceType: rt,
        board
      })
    };
  });
}

export function listComponentsForSubject(board, subjectCode, boardsData) {
  if (!boardsData?.[board]) return { qualification: "", subjectName: subjectCode, components: [] };
  for (const qual of Object.values(boardsData[board].qualifications)) {
    const sub = qual.subjects.find(s => s.code === subjectCode);
    if (sub) {
      return {
        qualification: qual.name,
        subjectName: sub.name,
        components: sub.papers || sub.units || []
      };
    }
  }
  return { qualification: "", subjectName: subjectCode, components: [] };
}

export function getPaperResources({
  board,
  subjectCode,
  year,
  session,
  boardsData,
  resourceTypes = ["qp", "ms"]
}) {
  const meta = listComponentsForSubject(board, subjectCode, boardsData);
  if (!meta.components.length) return [];

  const results = [];
  meta.components.forEach(component => {
    const resources = createResources({
      board,
      qualification: meta.qualification,
      subjectCode,
      subjectName: meta.subjectName,
      year,
      session,
      component,
      resourceTypes
    });
    results.push(...resources);
  });
  return results;
}

export function groupByComponent(resources) {
  const map = new Map();
  resources.forEach(r => {
    if (!map.has(r.component)) {
      map.set(r.component, {
        component: r.component,
        subjectCode: r.subjectCode,
        year: r.year,
        session: r.session,
        items: []
      });
    }
    map.get(r.component).items.push(r);
  });
  return Array.from(map.values());
}
