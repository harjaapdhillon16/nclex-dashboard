import type { Brief } from "../index";
import { BRIEFS_01 } from "./b01";
import { BRIEFS_02 } from "./b02";
import { BRIEFS_03 } from "./b03";
import { BRIEFS_04 } from "./b04";
import { BRIEFS_05 } from "./b05";
import { BRIEFS_06 } from "./b06";
import { BRIEFS_07 } from "./b07";
import { BRIEFS_08 } from "./b08";
import { BRIEFS_09 } from "./b09";
import { BRIEFS_10 } from "./b10";
import { BRIEFS_11 } from "./b11";
import { BRIEFS_12 } from "./b12";
import { BRIEFS_13 } from "./b13";

/** Study briefs keyed by Topic ID. Each file covers one slice of the master list. */
export const BRIEFS: Record<string, Brief> = {
  ...BRIEFS_01,
  ...BRIEFS_02,
  ...BRIEFS_03,
  ...BRIEFS_04,
  ...BRIEFS_05,
  ...BRIEFS_06,
  ...BRIEFS_07,
  ...BRIEFS_08,
  ...BRIEFS_09,
  ...BRIEFS_10,
  ...BRIEFS_11,
  ...BRIEFS_12,
  ...BRIEFS_13,
};
