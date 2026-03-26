import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import SessionDashboard from "./components/SessionDashboard";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div
        style={{
          fontFamily: "sans-serif",
          maxWidth: 800,
          margin: "0 auto",
          padding: "2rem",
        }}
      >
        <h1>Relay Simulator &mdash; Session Tracker</h1>
        <SessionDashboard />
      </div>
    </QueryClientProvider>
  );
}
