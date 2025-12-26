function Home({ setPage }) {
  return (
    <div>
      <h1>React Programs</h1>
      <ul>
        <li onClick={() => setPage("text")}>Simple Text + useEffect</li>
        <li onClick={() => setPage("counter")}>Counter</li>
        <li onClick={() => setPage("input")}>Live Input</li>
        <li onClick={() => setPage("login")}>Login Form</li>
        <li onClick={() => setPage("toggle")}>Light / Dark Mode</li>
        <li onClick={() => setPage("timer")}>Timer</li>
        <li onClick={() => setPage("fetch")}>Fetch Users API</li>
      </ul>
    </div>
  );
}

export default Home;
