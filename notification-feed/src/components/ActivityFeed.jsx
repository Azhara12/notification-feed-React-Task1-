import React, { useState, useEffect, useMemo } from "react";

function ActivityFeed() {
  const [logs, setLogs] = useState([]);
  const [paused, setPaused] = useState(false);
  const [pendingLogs, setPendingLogs] = useState([]);
  const [filterType, setFilterType] = useState("all");
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    const messages = [
      "User logged in successfully",
      "Payment completed successfully",
      "Profile updated successfully",
      "Database connection failed",
      "Login failed due to invalid credentials",
      "Payment processing error"
    ];

    const sources = [
      "Auth Service",
      "Payment Gateway",
      "Database Service"
    ];

    const interval = setInterval(() => {
      const randomType = Math.random() > 0.5 ? "success" : "error";

      const newLog = {
        id: Date.now() + Math.random(),
        timestamp: new Date().toLocaleTimeString(),
        type: randomType,
        message: messages[Math.floor(Math.random() * messages.length)],
        source: sources[Math.floor(Math.random() * sources.length)]
      };

      if (paused) {
        setPendingLogs((prev) => [...prev, newLog]);
      } else {
        setLogs((prev) => [newLog, ...prev].slice(0, 30));
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [paused]);

  const handlePauseResume = () => {
    if (paused) {
      setLogs((prev) => [...pendingLogs, ...prev].slice(0, 30));
      setPendingLogs([]);
    }

    setPaused(!paused);
  };

  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const typeMatch =
        filterType === "all" || log.type === filterType;

      const searchMatch = log.message
        .toLowerCase()
        .includes(searchText.toLowerCase());

      return typeMatch && searchMatch;
    });
  }, [logs, filterType, searchText]);

  const getTypeStyle = (type) => {
    return type === "success"
      ? { backgroundColor: "#d4edda", color: "#155724" }
      : { backgroundColor: "#f8d7da", color: "#721c24" };
  };

  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "20px auto",
        fontFamily: "Arial"
      }}
    >
      <h2>Real Time Activity Feed</h2>

      <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
        <button onClick={handlePauseResume}>
          {paused ? "Resume Feed" : "Pause Feed"}
        </button>

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
        >
          <option value="all">Show All</option>
          <option value="success">Success Only</option>
          <option value="error">Errors Only</option>
        </select>

        <input
          type="text"
          placeholder="Search messages..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      {paused && pendingLogs.length > 0 && (
        <p>{pendingLogs.length} new updates waiting...</p>
      )}

      <div
        style={{
          height: "500px",
          overflowY: "auto",
          border: "1px solid #ccc",
          padding: "10px"
        }}
      >
        {filteredLogs.length === 0 ? (
          <p>No logs found.</p>
        ) : (
          filteredLogs.map((log) => (
            <div
              key={log.id}
              style={{
                ...getTypeStyle(log.type),
                padding: "10px",
                marginBottom: "10px",
                borderRadius: "5px"
              }}
            >
              <h4>{log.type.toUpperCase()}</h4>
              <p>{log.message}</p>
              <small>Source: {log.source}</small>
              <br />
              <small>Time: {log.timestamp}</small>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ActivityFeed;