import { useState } from "react";

const initialData = [
  { id: 1, name: "Prama", subject: "Math", score: 92 },
  { id: 2, name: "Chinnu", subject: "Science", score: 78 },
  { id: 3, name: "Navya", subject: "English", score: 85 },
  { id: 4, name: "Josh", subject: "Math", score: 60 },
];

function App() {
  const [subjectFilter, setSubjectFilter] = useState("All");
  const [minScore, setMinScore] = useState("");
  const [maxScore, setMaxScore] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: "name",
    direction: "asc",
  });

  const handleSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === "asc" ? "desc" : "asc" };
      }
      return { key, direction: "asc" };
    });
  };

  const filteredData = initialData.filter((row) => {
    const subjectOk = subjectFilter === "All" || row.subject === subjectFilter;
    const minOk = minScore === "" || row.score >= Number(minScore);
    const maxOk = maxScore === "" || row.score <= Number(maxScore);
    return subjectOk && minOk && maxOk;
  });

  const sortedData = [...filteredData].sort((a, b) => {
    const { key, direction } = sortConfig;
    let x = a[key];
    let y = b[key];

    if (typeof x === "string") {
      x = x.toLowerCase();
      y = y.toLowerCase();
    }

    if (x < y) return direction === "asc" ? -1 : 1;
    if (x > y) return direction === "asc" ? 1 : -1;
    return 0;
  });

  const getSortArrow = (key) => {
    if (sortConfig.key !== key) return "";
    return sortConfig.direction === "asc" ? " ▲" : " ▼";
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Student Marks Table</h2>

      {/* Filters */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          marginBottom: "1rem",
          flexWrap: "wrap",
        }}
      >
        <div>
          <label>
            Subject:&nbsp;
            <select
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value)}
            >
              <option value="All">All</option>
              <option value="Math">Math</option>
              <option value="Science">Science</option>
              <option value="English">English</option>
            </select>
          </label>
        </div>

        <div>
          <label>
            Min Score:&nbsp;
            <input
              type="number"
              value={minScore}
              onChange={(e) => setMinScore(e.target.value)}
              placeholder="e.g. 60"
            />
          </label>
        </div>

        <div>
          <label>
            Max Score:&nbsp;
            <input
              type="number"
              value={maxScore}
              onChange={(e) => setMaxScore(e.target.value)}
              placeholder="e.g. 90"
            />
          </label>
        </div>
      </div>

      {/* Table */}
      <table
        style={{
          borderCollapse: "collapse",
          width: "100%",
          maxWidth: "600px",
        }}
      >
        <thead>
          <tr>
            <th
              onClick={() => handleSort("name")}
              style={{ border: "1px solid #ccc", padding: "8px", cursor: "pointer" }}
            >
              Name{getSortArrow("name")}
            </th>
            <th
              onClick={() => handleSort("subject")}
              style={{ border: "1px solid #ccc", padding: "8px", cursor: "pointer" }}
            >
              Subject{getSortArrow("subject")}
            </th>
            <th
              onClick={() => handleSort("score")}
              style={{ border: "1px solid #ccc", padding: "8px", cursor: "pointer" }}
            >
              Score{getSortArrow("score")}
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedData.length === 0 ? (
            <tr>
              <td
                colSpan="3"
                style={{ border: "1px solid #ccc", padding: "8px", textAlign: "center" }}
              >
                No records found
              </td>
            </tr>
          ) : (
            sortedData.map((row) => (
              <tr key={row.id}>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>{row.name}</td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  {row.subject}
                </td>
                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                  {row.score}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
