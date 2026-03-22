export type WarningAction = {
  type: 'navigate';
  screen: string;
  params?: any;
} | {
  type: 'callback';
  fn: () => void;
};

export interface WarningItem {
  id: string;
  title: string;
  sub: string;
  icon: string;
  btn: string;
  color: string;
  action: WarningAction;
}
