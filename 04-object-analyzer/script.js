// Starter data
const settings = {
  darkMode: true,
  notifications: false,
  autoSave: true,
  spellCheck: false,
  grammarCheck: true
};

// Start coding here...
// 1 & 2: Filter enabled settings and count
const enabled = Object.entries(settings).filter(([key, val]) => val);
const count = enabled.length;
const lines = enabled.map(([key, val]) => `${key}: ${val}`);

// 3 & 4: Rebuild filtered object
const filteredSettings = Object.fromEntries(enabled);

// Build display string for rebuilt object
let rebuiltLines = "";
for (const [key, val] of Object.entries(filteredSettings)) {
  rebuiltLines += `${key}: ${val}<br>`;
}

// Output
document.getElementById("output").innerHTML = `
  <h2>Enabled Settings</h2>
  ${lines.join("<br>")}

  <h2>Total Enabled</h2>
  Total Enabled Count: ${count}

  <h2>Rebuilt Object</h2>
  Filtered Object:<br><br>
  ${rebuiltLines}
`;
