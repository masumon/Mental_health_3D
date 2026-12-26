import { thin, type Thin } from './thin';

const page = self as unknown as { onmessage: (e: MessageEvent<{ id: number; job: Thin }>) => void; postMessage(m: unknown, move?: Transferable[]): void };
page.onmessage = async ({ data: { id, job } }) => {
  try {
    const lists = await thin(job);
    page.postMessage({ id, lists }, lists.map((l) => l.buffer as ArrayBuffer));
  } catch (e) {
    page.postMessage({ id, error: String(e) });
  }
};
