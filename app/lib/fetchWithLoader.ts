// app/lib/fetchWithLoader.ts
import { startGlobalLoading, stopGlobalLoading } from "./loadingStore";

export async function fetchWithLoader(
  input: RequestInfo,
  init?: RequestInit
) {
  try {
    startGlobalLoading();

    const res = await fetch(input, init);

    return res;
  } catch (error) {
    throw error;
  } finally {
    stopGlobalLoading();
  }
}