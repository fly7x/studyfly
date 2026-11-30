// Study Fly – Multi-board past paper metadata + URL builders
// Configure MIRRORS to point at the public archives you prefer.

export const MIRRORS = {
  caie: [
    "https://papers.gceguide.com",
    "https://pastpapers.co/caie",
    "https://papers.dynamicpapers.com"
  ],
  edexcel: [
    "https://papers.dynamicpapers.com",
    "https://www.physicsandmathstutor.com"
  ],
  "oxford-aqa": [
    "https://papers.dynamicpapers.com"
  ],
  ib: [
    "https://www.ibdocuments.com"
  ]
};

export const BOARDS = {
  caie: {
    name: "Cambridge International (CAIE)",
    sessions: {
      m: { label: "Feb/March", code: "m" },
      s: { label: "May/June", code: "s" },
      w: { label: "Oct/Nov", code: "w" }
    },
    qualifications: {
      igcse: {
        name: "IGCSE / O Level",
        subjects: [
          { code: "0620", name: "Chemistry", papers: ["11","12","13","21","22","23","31","32","33","41","42","43","51","52","53","61","62","63"] },
          { code: "0625", name: "Physics", papers: ["11","12","13","21","22","23","31","32","33","41","42","43","51","52","53","61","62","63"] },
          { code: "0610", name: "Biology", papers: ["11","12","13","21","22","23","31","32","33","41","42","43","51","52","53","61","62","63"] },
          { code: "0580", name: "Mathematics", papers: ["11","12","13","21","22","23","31","32","33","41","42","43"] },
          { code: "0606", name: "Additional Mathematics", papers: ["11","12","13","21","22","23"] },
          { code: "0452", name: "Accounting", papers: ["11","12","13","21","22","23"] },
          { code: "0455", name: "Economics", papers: ["11","12","13","21","22","23"] },
          { code: "0500", name: "First Language English", papers: ["11","12","13","21","22","23"] },
          { code: "0510", name: "English as a Second Language", papers: ["11","12","13","21","22","23","31","32","33"] }
        ]
      },
      "a-level": {
        name: "AS & A Level",
        subjects: [
          { code: "9701", name: "Chemistry", papers: ["11","12","13","21","22","23","31","32","33","41","42","43","51","52","53"] },
          { code: "9702", name: "Physics", papers: ["11","12","13","21","22","23","31","32","33","41","42","43","51","52","53"] },
          { code: "9700", name: "Biology", papers: ["11","12","13","21","22","23","31","32","33","41","42","43","51","52","53"] },
          { code: "9709", name: "Mathematics", papers: ["11","12","13","21","22","23","31","32","33","41","42","43","51","52","53","61","62","63"] },
          { code: "9231", name: "Further Mathematics", papers: ["11","12","13","21","22","23","31","32","33"] },
          { code: "9695", name: "Literature in English", papers: ["11","12","13","21","22","23","31","32","33","41","42","43"] },
          { code: "9706", name: "Accounting", papers: ["11","12","13","21","22","23","31","32","33"] },
          { code: "9708", name: "Economics", papers: ["11","12","13","21","22","23","31","32","33","41","42","43"] }
        ]
      }
    }
  },
  edexcel: {
    name: "Pearson Edexcel",
    sessions: {
      jan: { label: "January", code: "jan" },
      june: { label: "June", code: "june" },
      nov: { label: "November", code: "nov" }
    },
    qualifications: {
      igcse: {
        name: "International GCSE",
        subjects: [
          { code: "4CH1", name: "Chemistry", papers: ["1C","1CR","2C","2CR"] },
          { code: "4PH1", name: "Physics", papers: ["1P","1PR","2P","2PR"] },
          { code: "4BI1", name: "Biology", papers: ["1B","1BR","2B","2BR"] },
          { code: "4MA1", name: "Mathematics A", papers: ["1H","1F","2H","2F"] },
          { code: "4MB1", name: "Mathematics B", papers: ["1","2"] },
          { code: "4EA1", name: "English Language A", papers: ["01","02"] },
          { code: "4SD0", name: "Science (Double Award)", papers: ["1B","1C","1P","2B","2C","2P"] }
        ]
      },
      ial: {
        name: "International A Level (IAL)",
        subjects: [
          { code: "WCH", name: "Chemistry", units: ["WCH11","WCH12","WCH13","WCH14","WCH15","WCH16"] },
          { code: "WPH", name: "Physics", units: ["WPH11","WPH12","WPH13","WPH14","WPH15","WPH16"] },
          { code: "WBI", name: "Biology", units: ["WBI11","WBI12","WBI13","WBI14","WBI15","WBI16"] },
          { code: "WMA", name: "Mathematics", units: ["WMA11","WMA12","WMA13","WMA14","WST01","WME01"] }
        ]
      }
    }
  },
  "oxford-aqa": {
    name: "Oxford AQA",
    sessions: {
      june: { label: "June", code: "june" },
      nov: { label: "November", code: "nov" }
    },
    qualifications: {
      igcse: {
        name: "International GCSE",
        subjects: [
          { code: "9201", name: "Chemistry", papers: ["1","2"] },
          { code: "9203", name: "Physics", papers: ["1","2"] },
          { code: "9202", name: "Biology", papers: ["1","2"] },
          { code: "9260", name: "Mathematics", papers: ["1","2","3"] }
        ]
      }
    }
  }
};

// ---------- URL Builders ----------

export function buildCaieUrls({ syllabus, year, session, component }) {
  const yy = String(year).slice(-2);
  const sess = session.toLowerCase();
  const baseName = `${syllabus}_${sess}${yy}`;
  const mirror = MIRRORS.caie[0];

  return {
    qp: `${mirror}/${syllabus}/${baseName}_qp_${component}.pdf`,
    ms: `${mirror}/${syllabus}/${baseName}_ms_${component}.pdf`,
    er: `${mirror}/${syllabus}/${baseName}_er.pdf`,
    gt: `${mirror}/${syllabus}/${baseName}_gt.pdf`
  };
}

export function buildEdexcelUrls({ subjectCode, year, session, paper }) {
  const mirror = MIRRORS.edexcel[0];
  return {
    qp: `${mirror}/Edexcel/${subjectCode}/${subjectCode}_${paper}_que_${year}${session}.pdf`,
    ms: `${mirror}/Edexcel/${subjectCode}/${subjectCode}_${paper}_rms_${year}${session}.pdf`,
    er: null,
    gt: null
  };
}

export function buildOxfordAqaUrls({ subjectCode, year, session, paper }) {
  const mirror = MIRRORS["oxford-aqa"][0];
  return {
    qp: `${mirror}/OxfordAQA/${subjectCode}/${subjectCode}-${paper}-${year}-${session}-qp.pdf`,
    ms: `${mirror}/OxfordAQA/${subjectCode}/${subjectCode}-${paper}-${year}-${session}-ms.pdf`,
    er: null,
    gt: null
  };
}

/**
 * Unified resolver
 */
export function getPastPapers({ board, subjectCode, year, session, components = null }) {
  const results = [];

  if (board === "caie") {
    let paperList = components;
    if (!paperList) {
      for (const qual of Object.values(BOARDS.caie.qualifications)) {
        const sub = qual.subjects.find(s => s.code === subjectCode);
        if (sub) { paperList = sub.papers; break; }
      }
    }
    paperList = paperList || ["11","12","13","21","22","23","41","42","43"];

    const sessLabel = BOARDS.caie.sessions[session]?.label || session;

    paperList.forEach(comp => {
      const urls = buildCaieUrls({ syllabus: subjectCode, year, session, component: comp });
      results.push({
        title: `Paper ${comp}`,
        paperCode: `${subjectCode}/${comp}`,
        sessionLabel: `${sessLabel} ${year}`,
        year,
        session,
        qpUrl: urls.qp,
        msUrl: urls.ms,
        gtUrl: urls.gt,
        erUrl: urls.er
      });
    });
  }

  if (board === "edexcel") {
    let paperList = components;
    if (!paperList) {
      for (const qual of Object.values(BOARDS.edexcel.qualifications)) {
        const sub = qual.subjects.find(s => s.code === subjectCode);
        if (sub) { paperList = sub.papers || sub.units; break; }
      }
    }
    paperList = paperList || ["1C","2C"];

    paperList.forEach(p => {
      const urls = buildEdexcelUrls({ subjectCode, year, session, paper: p });
      results.push({
        title: `Paper ${p}`,
        paperCode: `${subjectCode}/${p}`,
        sessionLabel: `${session} ${year}`,
        year,
        session,
        qpUrl: urls.qp,
        msUrl: urls.ms,
        gtUrl: urls.gt,
        erUrl: urls.er
      });
    });
  }

  if (board === "oxford-aqa") {
    let paperList = components || ["1","2"];
    paperList.forEach(p => {
      const urls = buildOxfordAqaUrls({ subjectCode, year, session, paper: p });
      results.push({
        title: `Paper ${p}`,
        paperCode: `${subjectCode}/${p}`,
        sessionLabel: `${session} ${year}`,
        year,
        session,
        qpUrl: urls.qp,
        msUrl: urls.ms,
        gtUrl: null,
        erUrl: null
      });
    });
  }

  return results;
}

export function getRecentYears(count = 8) {
  const current = new Date().getFullYear();
  return Array.from({ length: count }, (_, i) => current - i);
}
