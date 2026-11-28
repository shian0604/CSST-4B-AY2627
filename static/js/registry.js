/**
 * Central Portfolio Registry
 * Pre-populates Laboratory Activities 01–07 and allows individual lab scripts
 * to self-register without modifying core UI files.
 */
window.CVPortfolio = (() => {
  const TOTAL_LABS = 7;
  const registry = new Map();

  // Initialize default placeholder slots for Lab 01 through Lab 07
  for (let i = 1; i <= TOTAL_LABS; i++) {
    const code = String(i).padStart(2, "0");
    registry.set(i, {
      id: i,
      code,
      short_label: `LAB ACTIVITY ${i}`,
      course_info: "CSST106 • Perception and Computer Vision",
      title: `LAB ACTIVITY ${code}`,
      stagger: i % 2 === 1 ? "up" : "down",
      objective: `Awaiting Laboratory Exercise No. ${i} specification.`,
      concepts_summary: "Module initialized in the portfolio navigation and ready for implementation.",
      conclusion: `Awaiting completion of Laboratory Exercise No. ${i}.`,
      tabs: [
        {
          id: "tab-1",
          label: "Active Tab",
          left_label: "INPUT",
          right_label: "OUTPUT",
          description: `Awaiting Lab Activity ${i} instructions.`,
          controls: []
        }
      ],
      python_source: `# Awaiting Laboratory Exercise No. ${i} specification.\n`,
      run: null
    });
  }

  return {
    registerLab(config) {
      const existing = registry.get(config.id) || {};
      registry.set(config.id, {
        ...existing,
        ...config,
        stagger: config.stagger || existing.stagger || (config.id % 2 === 1 ? "up" : "down")
      });
    },
    getLabs() {
      return Array.from(registry.values()).sort((a, b) => a.id - b.id);
    },
    getLabById(id) {
      return registry.get(Number(id)) || registry.get(1);
    }
  };
})();