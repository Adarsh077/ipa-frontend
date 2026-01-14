export interface Insurance {
  id: string;
  policy: string;
  name: string;
  renewDate: string;
  type: "monthly" | "yearly";
  status: "Created" | "Processing" | "Ready";
}