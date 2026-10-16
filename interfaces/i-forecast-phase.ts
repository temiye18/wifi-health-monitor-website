export default interface IForecastPhase {
  readonly name: string;
  readonly when: string;
  readonly points: readonly string[];
  readonly accuracyLow: number;
  readonly accuracyHigh: number;
  readonly note: string;
}
