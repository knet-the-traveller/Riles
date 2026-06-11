import type { FreeTimeSlot } from "./analyze-types";
import type {
  HellWeekConflict,
  PriorityCounts,
  ScheduleBlock,
  Task,
  TaskPriority,
  TaskStatus,
} from "./types";

/** Demo commuter free windows for the strategy engine (limited hours → Hell Week). */
export const demoFreeTimeSlots: FreeTimeSlot[] = [
  {
    start: "2026-05-23T19:00:00+08:00",
    end: "2026-05-24T10:00:00+08:00",
  },
  {
    start: "2026-05-25T14:00:00+08:00",
    end: "2026-05-25T18:00:00+08:00",
  },
  {
    start: "2026-05-26T08:00:00+08:00",
    end: "2026-05-26T12:00:00+08:00",
  },
];

export const priorityCounts: PriorityCounts = {
  high: 3,
  med: 5,
  low: 2,
};

export const hellWeekConflicts: HellWeekConflict[] = [
  { courseCode: "im", message: "Need 2 MORE HOURS before Today" },
  { courseCode: "hci", message: "Need 1 MORE HOUR before Today" },
];

export const todaysSchedule: ScheduleBlock[] = [];

export const initialTasks = [
  {
    id: "task-nad-01",
    title: "Cisco IOS SSH Configuration & Subnetting Lab",
    subject: "NAD",
    dueDate: "2026-05-26", // Matches today's date for Today's Riles Tracker
    hours: 3,
    priority: "HIGH",
    status: "In Progress",
    description: "Configuring secure loopback interfaces and establishing SSH access rules versus Telnet protocol over IPv4/IPv6 subnet constraints."
  },
  {
    id: "task-oop-01",
    title: "Java Polymorphism & ATM Simulator Project",
    subject: "OOP",
    dueDate: "2026-05-27",
    hours: 5,
    priority: "MID",
    status: "Not Started",
    description: "Designing a robust Object-Oriented object structure handling multi-layered class inheritance and secure error boundaries for an automated wallet backend."
  },
  {
    id: "task-ps-01",
    title: "Probability Distribution & Hypothesis Testing Data Sheet",
    subject: "PS",
    dueDate: "2026-05-28",
    hours: 2,
    priority: "LOW",
    status: "In Progress",
    description: "Compiling variance distributions, Z-score datasets, and standard deviation calculations for multi-sample educational performance performance testing performance testing perform perform models."
  },
  {
    id: "task-ipt-01",
    title: "Database Relational Normalization & Schema Fix",
    subject: "IPT",
    dueDate: "2026-05-29",
    hours: 4,
    priority: "HIGH",
    status: "Not Started",
    description: "Refactoring database tables to 3NF/BCNF standards for authorized representative configurations, adjusting prefix attributes from lr_ to aut_."
  },
  {
    id: "task-pf-01",
    title: "Physical Fitness & Movement Assessment",
    subject: "PF",
    dueDate: "2026-06-05",
    hours: 1.5,
    priority: "LOW",
    status: "Not Started",
    description: "Performing physical assessment, tracking movement routines, and mapping core health metrics."
  },
  {
    id: "task-im-01",
    title: "SQL Schema Optimization & Indexing",
    subject: "IM",
    dueDate: "2026-06-12",
    hours: 6,
    priority: "HIGH",
    status: "Not Started",
    description: "Evaluating execution plans, creating dynamic indices, and refactoring slow database schema query lines."
  },
  {
    id: "task-hci-01",
    title: "Heuristic Evaluation & Wireframe Prototyping",
    subject: "HCI",
    dueDate: "2026-06-18",
    hours: 4.5,
    priority: "MID",
    status: "In Progress",
    description: "Conducting a thorough heuristic analysis of target app templates and drawing high-fidelity mobile workspace mockups."
  }
];

export const sampleTasks: Task[] = initialTasks.map((t) => ({
  id: t.id,
  title: t.title,
  subject: t.subject.toLowerCase(),
  deadline: t.dueDate.includes("-")
    ? `${t.dueDate.split("-")[1]}/${t.dueDate.split("-")[2]}/${t.dueDate.split("-")[0]}`
    : t.dueDate,
  estimatedHours: t.hours,
  priority: (t.priority === "MID" ? "MED" : t.priority) as TaskPriority,
  status: t.status as TaskStatus,
  description: t.description,
}));
