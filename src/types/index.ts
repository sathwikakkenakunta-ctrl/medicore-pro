export type Role='Administrator'|'Doctor'|'Receptionist';
export type Status='Scheduled'|'Checked in'|'In consultation'|'Completed'|'Cancelled'|'Pending'|'Paid'|'Outstanding'|'Active'|'Low stock'|'Processing'|'Ready';
export interface User{id:string;name:string;email:string;role:Role;avatar:string}
export interface Patient{id:string;medicalId:string;name:string;age:number;gender:string;phone:string;bloodGroup:string;allergies:string;lastVisit:string}
export interface Doctor{id:string;name:string;department:string;specialization:string;phone:string;room:string;availability:string;status:Status}
export interface Appointment{id:string;patient:string;doctor:string;department:string;date:string;time:string;type:string;status:Status}
export interface Bill{id:string;patient:string;service:string;amount:number;date:string;method:string;status:Status}
export interface Medicine{id:string;name:string;category:string;stock:number;unit:string;expiry:string;price:number;status:Status}
export interface LabTest{id:string;patient:string;test:string;sampleTime:string;technician:string;status:Status}
export interface Staff{id:string;name:string;role:string;department:string;phone:string;shift:string;status:Status}
export interface ActivityLog{id:string;action:string;detail:string;actor:string;time:string;type:string}
