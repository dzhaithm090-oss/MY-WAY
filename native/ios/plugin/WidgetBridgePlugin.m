// Capacitor registration for WidgetBridgePlugin. Exposes it to JS as
// `WidgetBridge` with a single `setSnapshot({ json })` promise method.
#import <Foundation/Foundation.h>
#import <Capacitor/Capacitor.h>

CAP_PLUGIN(WidgetBridgePlugin, "WidgetBridge",
    CAP_PLUGIN_METHOD(setSnapshot, CAPPluginReturnPromise);
)
