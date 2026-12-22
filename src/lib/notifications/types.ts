/**
 * Shared types for the centralized system-notification layer. "System" means a
 * real OS notification (iOS Notification Center, Android, desktop), as opposed
 * to the in-app reminder list in the bell menu (useNotifications).
 */
import type { NotifSection } from "@/hooks/useNotificationSettings";

export type { NotifSection };

/** Which delivery path is active at runtime. */
export type NotifChannelName = "native" | "web" | "none";

export type PermissionState = "default" | "granted" | "denied" | "unsupported";

/** Section id used by scheduled notifications (reuses the toggle sections). */
export type NotifScope = NotifSection;

export interface SystemNotification {
  /** Stable string id so a notification can be replaced/cancelled, not duplicated. */
  id: string;
  scope: NotifScope;
  title: string;
  body: string;
  /** Epoch ms of the intended fire time (for repeatDaily, any date with the right HH:MM). */
  at: number;
  /** In-app path to open when tapped (e.g. "/habits"). */
  href?: string;
  /** Fire every day at the at-time's HH:MM. */
  repeatDaily?: boolean;
}
