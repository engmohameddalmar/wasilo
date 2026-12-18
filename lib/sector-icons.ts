import { BedDouble, Briefcase, GraduationCap, HeartPulse, Truck, DollarSign } from "lucide-react";
import type { NicheId } from "./data";

export const sectorIcons: Record<NicheId, typeof GraduationCap> = {
  education: GraduationCap,
  business: Briefcase,
  health: HeartPulse,
  hospitality: BedDouble,
  logistics: Truck,
  finance: DollarSign
};
