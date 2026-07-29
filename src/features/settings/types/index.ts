export type SettingsSection =
  "appearance" | "notifications" | "project" | "access";
export interface NotificationPreferences {
  mentions: boolean;
  assignments: boolean;
  dueDates: boolean;
  sprintActivity: boolean;
  emailDigest: "off" | "daily" | "weekly";
  quietHours: boolean;
}

export interface ProjectSettingsForm {
  name: string;
  category: string;
  description: string;
  rgb: string;
}
