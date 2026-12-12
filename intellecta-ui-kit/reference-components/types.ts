import type React from "react";

export interface IntellectaAvatarPerson {
  name: string;
  src?: string;
  preset?: "mike" | "elena" | "marcus";
}

export interface ActivityEvent {
  id: string;
  title: string;
  subtitle: string;
  startHour: number;
  progressEndHour: number;
  endHour: number;
  variant: "lime" | "slate" | "lavender";
  extraCount?: number;
  avatars?: IntellectaAvatarPerson[];
  timeLabel: string;
  notes?: string;
  status?: string;
}

export interface TodoItem {
  id: string;
  title: string;
  subtitle: string;
  timeRange: string;
  completed: boolean;
  assignees?: IntellectaAvatarPerson[];
  priority?: "High" | "Normal";
  details?: string;
}

export interface ChatMessage {
  id: string;
  sender: "assistant" | "user";
  text: string;
  time: string;
}

export interface SummaryPoint {
  label: string;
  value: number;
  displayValue?: number | string;
  highlighted?: boolean;
}

export interface KpiMetric {
  id: string;
  label: string;
  value: string;
  onClick?: () => void;
}

export interface WorkspaceNavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  render?: () => React.ReactNode;
}
