import LogCard from "../assets/LogCard";

function LogList({ logs }) {
  return (
    <div
      className="
      grid
      grid-cols-1
      sm:grid-cols-2
      xl:grid-cols-3
      gap-6
      "
    >
      {logs.map((log) => (
        <LogCard key={log.id} log={log} />
      ))}
    </div>
  );
}

export default LogList;
