import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderToString } from "react-dom/server";
import App from "./App";

export function render(url: string) {
  const queryClient = new QueryClient();
  return renderToString(
    <QueryClientProvider client={queryClient}>
      <App ssrPath={url} />
    </QueryClientProvider>,
  );
}
