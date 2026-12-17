import createClient from "openapi-fetch";
import type { paths } from "./generated/schema";

/** Klien API bertipe dari kontrak backend. Dipakai di browser (path relatif). */
export const api = createClient<paths>();
