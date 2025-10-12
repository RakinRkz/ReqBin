export type IngestedRequest = {
  id: string;
  timestamp: number;
  data: any;
  headers: Record<string, string>;
  ip: string;
};
