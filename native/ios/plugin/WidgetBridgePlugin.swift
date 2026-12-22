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
    private let appGroup = "group.com.myway.app"
    private let key = "myway.widget.snapshot"

    @objc func setSnapshot(_ call: CAPPluginCall) {
        guard let json = call.getString("json") else {
            call.reject("json is required")
            return
        }
        UserDefaults(suiteName: appGroup)?.set(json, forKey: key)
        if #available(iOS 14.0, *) {
            WidgetCenter.shared.reloadAllTimelines()
        }
        call.resolve()
    }
}
