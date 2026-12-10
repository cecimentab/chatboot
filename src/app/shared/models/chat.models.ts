export interface Source {
  id: number;
  title: string;
  snippet: string;
  location: string;
}

export interface CannedAnswer {
  id: string;
  text: string;
  sources: Source[];
}


