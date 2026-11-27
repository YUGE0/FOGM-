import { useParams } from "react-router-dom";

export const OPTION_IDS = ["public", "phantom", "polygon", "paxos", "classic"];

export function useOption() {
  const { option } = useParams();
  const to = (path = "") => `/options/${option}${path.startsWith("/") ? path : path ? `/${path}` : ""}`;
  return { option, to };
}
