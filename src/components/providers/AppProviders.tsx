"use client";

import { LanguageProvider } from "./LanguageProvider";
import { ExplanationLanguageProvider } from "./ExplanationLanguageProvider";
import { ThemeProvider } from "./ThemeProvider";
import { UserProfileProvider } from "./UserProfileProvider";
import { AchievementsProvider } from "./AchievementsProvider";
import { AssistantProvider } from "./AssistantProvider";
import { FocusProvider } from "./FocusProvider";
import { AuthProvider } from "./AuthProvider";
import { AuthGate } from "@/components/auth/AuthGate";
import { SplashScreen } from "@/components/brand/SplashScreen";
import { ServiceWorkerManager } from "@/components/pwa/ServiceWorkerManager";

/** Single entry point for all client-side providers. */
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
       <ExplanationLanguageProvider>
        <AuthProvider>
          <SplashScreen />
          <ServiceWorkerManager />
          <AuthGate>
            <UserProfileProvider>
              <AchievementsProvider>
                <FocusProvider>
                  <AssistantProvider>{children}</AssistantProvider>
                </FocusProvider>
              </AchievementsProvider>
            </UserProfileProvider>
          </AuthGate>
        </AuthProvider>
       </ExplanationLanguageProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
