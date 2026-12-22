// WidgetBridgePlugin.swift — Capacitor plugin that bridges the web app's widget
// snapshot into the shared App Group so the WidgetKit extension can read it.
//
// NOT built or tested here (requires macOS + Xcode + Capacitor iOS project).
// The App Group id MUST match the one in the widget extension (SnapshotStore).
import Foundation
import Capacitor
import WidgetKit

@objc(WidgetBridgePlugin)
public class WidgetBridgePlugin: CAPPlugin {
    private let key = "myway.widget.snapshot"

    /// Same resolution as the widget extension's AppGroup.resolve(): the declared
    /// id on a paid account, or the AltStore/SideStore-rewritten id (from the
    /// Info.plist `ALTAppGroups` key) on a free, sideloaded install.
    private func appGroup() -> String {
        if let groups = Bundle.main.object(forInfoDictionaryKey: "ALTAppGroups") as? [String],
           let first = groups.first, !first.isEmpty {
            return first
        }
        return "group.com.myway.app"
    }

    @objc func setSnapshot(_ call: CAPPluginCall) {
        guard let json = call.getString("json") else {
            call.reject("json is required")
            return
        }
        UserDefaults(suiteName: appGroup())?.set(json, forKey: key)
        if #available(iOS 14.0, *) {
            WidgetCenter.shared.reloadAllTimelines()
        }
        call.resolve()
    }
}
