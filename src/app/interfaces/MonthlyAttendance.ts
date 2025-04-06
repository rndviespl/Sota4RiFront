import { IWorkShift } from "./work-shift";


export interface MonthlyAttendance {
  monthYear: string;
  shifts: IWorkShift[];
}
