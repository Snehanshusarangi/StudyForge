export interface GenerateNotesRequest {
  text: string;
}

export interface GenerateNotesResponse {
  success: boolean;
  notes?: string;
  truncated?: boolean;
  modelUsed?: string;
  error?: string;
}
