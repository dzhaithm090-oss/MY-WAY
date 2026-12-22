// Optional: register the WidgetBridge plugin with @capacitor/core once the
// native shell exists. The web app's src/lib/widgets/bridge.ts already detects
// window.Capacitor.Plugins.WidgetBridge at runtime, so importing this file is
// not strictly required — registerPlugin populates that same proxy. Keep it if
// you prefer a typed import in app code.
import { registerPlugin } from "@capacitor/core";

export interface WidgetBridgePlugin {
  setSnapshot(options: { json: string }): Promise<void>;
}

export const WidgetBridge = registerPlugin<WidgetBridgePlugin>("WidgetBridge");
