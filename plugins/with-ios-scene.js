const { withAppDelegate, withInfoPlist } = require("expo/config-plugins");

/**
 * Adopts the UIScene life cycle, required by iOS 27 (Expo's template does not generate it yet).
 * shortcut: patches the generated AppDelegate by string, drop once the Expo template does it.
 * @type {import('expo/config-plugins').ConfigPlugin}
 */
module.exports = (config) => {
  config = withInfoPlist(config, (mod) => {
    mod.modResults.UIApplicationSceneManifest = {
      UIApplicationSupportsMultipleScenes: false,
      UISceneConfigurations: {
        UIWindowSceneSessionRoleApplication: [
          {
            UISceneConfigurationName: "Default Configuration",
            UISceneDelegateClassName: "EXExpoAppSceneDelegate",
          },
        ],
      },
    };
    return mod;
  });
  return withAppDelegate(config, (mod) => {
    let src = mod.modResults.contents;
    if (src.includes("ExpoReactNativeFactoryProvider")) return mod;
    const launch =
      /\n#if os\(iOS\) \|\| os\(tvOS\)\n\s*window = UIWindow[\s\S]*?\n#endif\n/;
    const decl = "class AppDelegate: ExpoAppDelegate {";
    if (!launch.test(src) || !src.includes(decl))
      throw new Error("with-ios-scene: unexpected AppDelegate template");
    src = src
      .replace(launch, "\n")
      .replace(
        decl,
        "class AppDelegate: ExpoAppDelegate, ExpoReactNativeFactoryProvider {",
      );
    mod.modResults.contents = src;
    return mod;
  });
};
