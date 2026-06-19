export interface EngineSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: string; // e.g. "$18,499.99"
  bgTextLeft: string; // e.g. "TW"
  bgTextRight: string; // e.g. "N"
  accentColor: string; // hex
  valveCoverColor: string; // hex
  hp: number;
  torque: number; // lb-ft
  displacement: string; // e.g. "1,802 cc"
  cooling: string; // e.g. "Air/Oil Cooled"
  boreStroke: string;
  rpmMax: number;
  specs: EngineSpec[];
  description: string;
}
