export interface RileysChatMessage {
  id: string;
  role: "ai" | "user";
  content: string;
}

export const RILEYS_OPENING_MESSAGE: RileysChatMessage = {
  id: "rileys-welcome",
  role: "ai",
  content:
    "Mabuhay, Isko! 🚂 I've analyzed your upcoming lines. You have the 'COBOL Legacy File Maintenance Code' due on June 10 requiring 8 heavy hours, and your 3-Hour Morning Pasada commute consumes a lot of your daylight availability. Given how dense this workload weight is, I highly recommend kicking off your Advanced Programming review blocks tonight during your evening transit gap to stay on track. What would you like to optimize first?",
};

export function getInitialRileysChat(): RileysChatMessage[] {
  return [RILEYS_OPENING_MESSAGE];
}
