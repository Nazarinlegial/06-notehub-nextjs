import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { fetchNotes } from "@/lib/serverApi";
import NotesClient from "./Notes.client";
export const dynamic = "force-dynamic";

export default async function Notes() {
  const client = new QueryClient();
  const key = ["notes", "", 1];
  await client.prefetchQuery({
    queryKey: key,
    queryFn: () => fetchNotes({ page: 1, perPage: 12 }),
  });
  if (client.getQueryState(key)?.status === "error")
    throw new Error("Unable to load notes.");
  return (
    <HydrationBoundary state={dehydrate(client)}>
      <NotesClient />
    </HydrationBoundary>
  );
}
