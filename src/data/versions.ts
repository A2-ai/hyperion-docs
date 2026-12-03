export interface Version {
  tag: string;
  label: string;
  default?: boolean;
}

export const VERSIONS: Version[] = [
  {
    tag: "0.7.0",
    label: "v0.7.0",
    default: true,
  },
  {
    tag: "0.6.0",
    label: "v0.6.0",
  },
  {
    tag: "0.5.0",
    label: "v0.5.0",
  },
  {
    tag: "0.4.2",
    label: "v0.4.2",
  },
  {
    tag: "0.4.1",
    label: "v0.4.1",
  },
  {
    tag: "0.3.2",
    label: "v0.3.2",
  },
  {
    tag: "0.3.1",
    label: "v0.3.1",
  },
  {
    tag: "0.3.0",
    label: "v0.3.0",
  },
  {
    tag: "0.2.0",
    label: "v0.2.0",
  },
  {
    tag: "0.1.1",
    label: "v0.1.1",
  },
];

export const CURRENT_VERSION = "dev";
