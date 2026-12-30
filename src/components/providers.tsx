import Preloader from "./preloader";
import MotionPreferences from "./motion-preferences";
import { Toaster } from "./ui/toaster";
import { TooltipProvider } from "./ui/tooltip";

export const Providers = ({ children }: { children: React.ReactNode }) => (
  <MotionPreferences>
    <Preloader>
      <TooltipProvider>{children}</TooltipProvider>
      <Toaster />
    </Preloader>
  </MotionPreferences>
);
