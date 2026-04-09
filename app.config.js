import 'dotenv/config';

export default {
  expo: {
    name: "healiary-frontend",
    slug: "healiary-frontend",
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/images/logo.png",
    userInterfaceStyle: "light",
    scheme: "healiaryapp",
    newArchEnabled: true,
    ios: {
      supportsTablet: true,
      bundleIdentifier: "com.imchaeri.healiaryfrontend",
      infoPlist: {
        CFBundleURLTypes: [
          {
            CFBundleURLSchemes: [
              "com.googleusercontent.apps.984001228893-hojiqlq3vg4c7oavbr76dao2t6r4qr0c"
            ]
          }
        ]
      },
      "entitlements": {
        "com.apple.developer.aps-environment": "development"
      }
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/images/logo.png",
        backgroundColor: "#FEFDF6",
      },
      edgeToEdgeEnabled: true,
      package: "com.imchaeri.healiaryfrontend",
    },
    web: {
      favicon: "./assets/images/logo.png",
    },
    plugins: [
      "expo-router",
      "expo-font",
      [
        "@react-native-seoul/kakao-login",
        
        {
          kakaoAppKey: process.env.KAKAO_APP_KEY,
          overrideKakaoSDKVersion: "2.11.2",
        }
      ],
      [
        "expo-build-properties",
        {
          android: {
            package: "com.imchaeri.healiaryfrontend",
            googleServicesFile: "./android/app/google-services.json",
            useNextNotificationsApi: true,
            
            extraMavenRepos: [
              "https://devrepo.kakao.com/nexus/content/groups/public/"
            ],
             kotlinVersion: "1.8.0", 
            newArchEnable: true,
          },
          ios: {
            newArchEnable: true,
          }
        }
      ],
      [
        "@react-native-google-signin/google-signin",
        {
          iosUrlScheme: "com.googleusercontent.apps.984001228893-hojiqlq3vg4c7oavbr76dao2t6r4qr0c"
        }
      ]
    ]
  }
};
