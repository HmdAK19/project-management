export type SettingsSection = "appearance" | "notifications" | "project" | "access";
export interface NotificationPreferences {
  mentions: boolean;
  assignments: boolean;
  dueDates: boolean;
  sprintActivity: boolean;
  emailDigest: "off" | "daily" | "weekly";
  quietHours: boolean;
}
