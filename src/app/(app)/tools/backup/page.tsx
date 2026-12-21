import { BackupToolView } from "@/components/tools/BackupToolView";

/**
 * Isolated Phase 0 backup utility. Not linked in navigation and unrelated to
 * the academies — it only snapshots, verifies and (on explicit confirmation)
 * restores local data.
 */
export default function BackupToolPage() {
  return <BackupToolView />;
}
