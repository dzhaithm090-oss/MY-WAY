# Adds the MyWayWidgets WidgetKit extension target to the Capacitor-generated
# Xcode project, non-interactively, so the whole build runs on CI with no Mac
# and no manual Xcode step.
#
# Run from inside `ios/App` (where App.xcodeproj lives), AFTER the widget files
# have been copied into ios/App/MyWayWidgets/ and ios/App/App/App.entitlements.
#   gem install xcodeproj
#   ruby add_widget_target.rb
#
# NOTE: CI target injection often needs 1–2 iterations on the first run. If the
# build fails, read the Xcode error and adjust the settings below.
require "xcodeproj"

PROJECT = "App.xcodeproj"
APP_TARGET = "App"
EXT_NAME = "MyWayWidgetsExtension"
APP_BUNDLE_ID = "com.myway.app"
EXT_BUNDLE_ID = "com.myway.app.MyWayWidgets"
DEPLOYMENT = "16.0" # iPhone 12 runs iOS 16+; enables Lock Screen (accessory) widgets.

project = Xcodeproj::Project.open(PROJECT)
app = project.targets.find { |t| t.name == APP_TARGET } or abort("App target not found")

if project.targets.any? { |t| t.name == EXT_NAME }
  puts "#{EXT_NAME} already present — nothing to do."
  project.save
  exit 0
end

# 1) The extension target.
ext = project.new_target(:app_extension, EXT_NAME, :ios, DEPLOYMENT)

# 2) Source + resources.
group = project.main_group.find_subpath("MyWayWidgets", true)
group.set_source_tree("SOURCE_ROOT")
swift = group.new_file("MyWayWidgets/MyWayWidgets.swift")
ext.add_file_references([swift])

# 3) Build settings for the extension.
ext.build_configurations.each do |c|
  s = c.build_settings
  s["INFOPLIST_FILE"] = "MyWayWidgets/Info.plist"
  s["CODE_SIGN_ENTITLEMENTS"] = "MyWayWidgets/MyWayWidgets.entitlements"
  s["PRODUCT_BUNDLE_IDENTIFIER"] = EXT_BUNDLE_ID
  s["IPHONEOS_DEPLOYMENT_TARGET"] = DEPLOYMENT
  s["SWIFT_VERSION"] = "5.0"
  s["TARGETED_DEVICE_FAMILY"] = "1,2"
  s["GENERATE_INFOPLIST_FILE"] = "NO"
  s["SKIP_INSTALL"] = "YES"
  s["CODE_SIGNING_ALLOWED"] = "NO" # unsigned archive; AltStore/SideStore sign on-device
end

# 4) App groups entitlement for the HOST app target.
app.build_configurations.each do |c|
  c.build_settings["CODE_SIGN_ENTITLEMENTS"] = "App/App.entitlements"
end

# 5) Embed the extension into the app.
embed = app.new_copy_files_build_phase("Embed App Extensions")
embed.symbol_dst_subfolder_spec = :plug_ins
bf = embed.add_file_reference(ext.product_reference)
bf.settings = { "ATTRIBUTES" => ["RemoveHeadersOnCopy"] }
app.add_dependency(ext)

project.save
puts "Added #{EXT_NAME} target and embedded it into #{APP_TARGET}."
