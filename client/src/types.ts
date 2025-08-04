export interface AnalysisResult {
  chords: Array<{
    chord: string;
    start: number;
    end: number;
    confidence: number;
  }>;
  key: string;
  tempo: number;
  time_signature: string;
}