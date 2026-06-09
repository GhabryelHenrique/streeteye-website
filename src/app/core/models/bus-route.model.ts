export interface BusRoute {
  id: number;
  name: string;
  ref: string;
  operator: string;
  color: string;
  coordinates: [number, number][];
  visible: boolean;
}
