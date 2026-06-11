"use client";

import React, { useState, useEffect, useRef } from "react";

interface Message {
  id: string;
  sender: "user" | "rileys";
  text: string;
}

function renderMessageText(text: string, sender: "user" | "rileys") {
  const lines = text.split("\n");
  return lines.map((line, idx) => {
    const trimmed = line.trim();
    const isBullet = trimmed.startsWith("•");
    const isSubBullet = trimmed.startsWith("-");

    // Clean bullet characters if they are rendered by the custom bullets container
    let textToParse = line;
    if (sender === "rileys") {
      if (isBullet) {
        textToParse = line.replace(/^\s*•\s*/, "");
      } else if (isSubBullet) {
        textToParse = line.replace(/^\s*-\s*/, "");
      }
    }

    const parts = textToParse.split(/(\*\*.*?\*\*|\*.*?\*)/g);
    const content = parts.map((part, pIdx) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong
            key={pIdx}
            className={`font-black ${
              sender === "user" ? "text-riles-gold-light" : "text-[#7B1113]"
            }`}
          >
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("*") && part.endsWith("*")) {
        return (
          <em
            key={pIdx}
            className={`italic ${
              sender === "user" ? "text-amber-100" : "text-gray-900 font-semibold"
            }`}
          >
            {part.slice(1, -1)}
          </em>
        );
      }
      return part;
    });

    if (sender === "rileys") {
      if (isBullet) {
        return (
          <div key={idx} className="pl-2 mt-1.5 flex items-start space-x-2 text-gray-800">
            <span className="text-[#7B1113] mt-0.5 flex-shrink-0 font-bold">•</span>
            <span className="flex-1">{content}</span>
          </div>
        );
      }
      if (isSubBullet) {
        return (
          <div key={idx} className="pl-6 mt-1 flex items-start space-x-2 text-gray-600">
            <span className="text-amber-500 mt-0.5 flex-shrink-0 font-bold">-</span>
            <span className="flex-1 text-sm">{content}</span>
          </div>
        );
      }
    }

    return (
      <p key={idx} className={idx > 0 ? "mt-1.5" : ""}>
        {content}
      </p>
    );
  });
}

export default function RileysAIChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      sender: "rileys",
      text: "Hello! I'm Rileys, your autonomous academic assistant. What should we track down or optimize on your schedule today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [activeTask, setActiveTask] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  useEffect(() => {
    let active = true;
    const timeouts: NodeJS.Timeout[] = [];

    if (typeof window !== "undefined") {
      localStorage.removeItem("rileys-handoff-message");
      const params = new URLSearchParams(window.location.search);
      const taskParam = params.get("task");
      if (taskParam) {
        const t1 = setTimeout(() => {
          if (active) setActiveTask(taskParam);
        }, 0);
        timeouts.push(t1);
      }
      if (taskParam === "PS") {
        const t2 = setTimeout(() => {
          if (!active) return;
          setMessages((prev) => {
            if (prev.some((m) => m.id.startsWith("rileys-ps-welcome"))) return prev;
            return [
              ...prev,
              {
                id: `rileys-ps-welcome-${Date.now()}`,
                sender: "rileys",
                text: "Welcome to the terminal runway! I see you are tackling the Probability Distribution & Hypothesis Testing Data Sheet. Given your 2-hour constraint and LOW priority tier, I have evaluated your workload vectors. What strategy line or operational breakdown would you like to deploy to handle this task today?",
              },
            ];
          });
        }, 1000); // 1-second delay
        timeouts.push(t2);
      }
      if (taskParam === "OOP") {
        // Step 1: Contextual Bot Greeting after 1000ms
        const t3 = setTimeout(() => {
          if (!active) return;
          setMessages((prev) => {
            if (prev.some((m) => m.id.startsWith("rileys-oop-welcome"))) return prev;
            return [
              ...prev,
              {
                id: `rileys-oop-welcome-${Date.now()}`,
                sender: "rileys",
                text: "Welcome to the terminal runway! I see you are tackling the Java Polymorphism & ATM Simulator Project. Given your 5-hour constraint and MED priority tier, I have evaluated your workload vectors. What strategy line or operational breakdown would you like to deploy to handle this task today?",
              },
            ];
          });

          // Step 2: Append User Message after another 1000ms (2000ms total)
          const t4 = setTimeout(() => {
            if (!active) return;
            setMessages((prev) => {
              if (prev.some((m) => m.id.startsWith("user-oop-msg"))) return prev;
              return [
                ...prev,
                {
                  id: `user-oop-msg-${Date.now()}`,
                  sender: "user",
                  text: "Study Now: Java Polymorphism & ATM Simulator Project",
                },
              ];
            });

            // Step 3: Trigger isThinking immediately
            setIsThinking(true);

            // Step 4: After 1500ms simulated thinking delay (3500ms total), append Rileys' final breakdown response
            const t5 = setTimeout(() => {
              if (!active) return;
              setIsThinking(false);
              setMessages((prev) => {
                if (prev.some((m) => m.id.startsWith("rileys-oop-breakdown"))) return prev;
                return [
                  ...prev,
                  {
                    id: `rileys-oop-breakdown-${Date.now()}`,
                    sender: "rileys",
                    text: "Operational breakdown initialized. Routing track vectors for Task OOP: Java Polymorphism & ATM Simulator Project. Given your 5-hour timeline allocation, I have partitioned your terminal runway into three distinct operational phases:\n\n• Vector 1 [90 Mins] — Object-Oriented Domain Modeling:\n  - Task: Design your core class architecture. Map out the multi-layered inheritance hierarchy, establish abstract base handlers, and override class-specific transaction behaviors using robust polymorphic method patterns.\n\n• Vector 2 [150 Mins] — Automated Wallet Backend Implementation:\n  - Task: Code the structural business logic. Construct multi-tiered logic layers for checking balances, depositing funds, and enforcing secure try-catch exception handling blocks to manage runtime error boundaries seamlessly.\n\n• Vector 3 [60 Mins] — Local Testing Suite & Validation:\n  - Task: Build a robust local execution environment. Initialize multiple instance profiles to test interface switching and run simulation scenarios to confirm method dispatch validity under varying constraints.\n\nYour countdown clock for Vector 1 is spinning up. Let's keep it on track! 🚂",
                  },
                ];
              });
            }, 1500); // 1.5 seconds simulated thinking delay
            timeouts.push(t5);
          }, 1000); // 1-second delay after greeting
          timeouts.push(t4);
        }, 1000); // 1-second initial delay
        timeouts.push(t3);
      }
    }

    return () => {
      active = false;
      timeouts.forEach((t) => clearTimeout(t));
    };
  }, []);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const query = input.trim();
    if (!query) return;

    // Append User Message
    const userMsg: Message = { id: Date.now().toString(), sender: "user", text: query };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    const normalizedQuery = query.toLowerCase();

    // OOP Track Intercept (Message 3 -> Message 4 manually)
    if (
      query === "Study Now: Java Polymorphism & ATM Simulator Project" ||
      normalizedQuery.includes("java polymorphism")
    ) {
      setIsThinking(true);
      setTimeout(() => {
        setIsThinking(false);
        const reply: Message = {
          id: `rileys-oop-breakdown-${Date.now()}`,
          sender: "rileys",
          text: "Operational breakdown initialized. Routing track vectors for Task OOP: Java Polymorphism & ATM Simulator Project. Given your 5-hour timeline allocation, I have partitioned your terminal runway into three distinct operational phases:\n\n• Vector 1 [90 Mins] — Object-Oriented Domain Modeling:\n  - Task: Design your core class architecture. Map out the multi-layered inheritance hierarchy, establish abstract base handlers, and override class-specific transaction behaviors using robust polymorphic method patterns.\n\n• Vector 2 [150 Mins] — Automated Wallet Backend Implementation:\n  - Task: Code the structural business logic. Construct multi-tiered logic layers for checking balances, depositing funds, and enforcing secure try-catch exception handling blocks to manage runtime error boundaries seamlessly.\n\n• Vector 3 [60 Mins] — Local Testing Suite & Validation:\n  - Task: Build a robust local execution environment. Initialize multiple instance profiles to test interface switching and run simulation scenarios to confirm method dispatch validity under varying constraints.\n\nYour countdown clock for Vector 1 is spinning up. Let's keep it on track! 🚂",
        };
        setMessages((prev) => [...prev, reply]);
      }, 1500);
      return;
    }

    // PS Track Intercept (Message 3 -> Message 4)
    if (
      query === "Let's deploy an operational breakdown for the Probability Distribution & Hypothesis Testing Data Sheet" ||
      normalizedQuery.includes("probability distribution & hypothesis testing")
    ) {
      setIsThinking(true);
      setTimeout(() => {
        setIsThinking(false);
        const reply: Message = {
          id: `rileys-ps-breakdown-${Date.now()}`,
          sender: "rileys",
          text: "Operational breakdown initialized. Routing track vectors for Task PS: Probability Distribution & Hypothesis Testing. Given your 120-minute timeline allocation, I have partitioned your terminal runway into two distinct operational phases:\n\n• Vector 1 [50 Mins] — Variance & Z-Score Structure Mapping:\n  - Task: Compile your variance distributions and align your multi-sample datasets. Work through the manual standard deviation calculations on your staging environment before running programmatic validations.\n\n• Vector 2 [70 Mins] — Hypothesis Testing Formulation:\n  - Task: Establish your null (H0) and alternative (H1) hypotheses. Map out critical regions, compute the test statistics, and determine the definitive P-value vectors against your significance alpha threshold.\n\nYour countdown clock for Vector 1 is spinning up. Let's keep it on track! 🚂",
        };
        setMessages((prev) => [...prev, reply]);
      }, 1500); // 1.5 seconds loading state delay
      return;
    }

    // Step 1 Intercept
    if (
      query === "Let's go with an operational breakdown. Split it into structured time blocks so I can clear the subnetting math before hitting the Cisco CLI."
    ) {
      setIsThinking(true);
      setTimeout(() => {
        setIsThinking(false);
        const reply: Message = {
          id: `rileys-step1-${Date.now()}`,
          sender: "rileys",
          text: "Operational breakdown initialized. Based on your 3-hour constraint, I have partitioned the track into three main vectors:\n\n• Vector 1 (45 mins) — Subnetting Analysis & IP Allocation Table Design:\n  - Task: Calculate host requirements and complete the IP layout design.\n• Vector 2 (75 mins) — Cisco IOS CLI Deployment:\n  - Task: Configure hostname, crypto keys, SSHv2, and Line VTY.\n• Vector 3 (60 mins) — Connectivity Verification & Troubleshooting:\n  - Task: Verify connectivity and troubleshoot the network interface lines.\n\nWould you like to deploy this schedule to your main calendar and lock in the track?",
        };
        setMessages((prev) => [...prev, reply]);
      }, 600);
      return;
    }

    // Step 2 Intercept
    if (
      query === "I will choose Option 1" ||
      query === "Perfect. Deploy the schedule and lock it in. Also, can you pull up a quick cheat sheet for enabling SSHv2 on a Cisco Catalyst switch? Just to verify my commands." ||
      normalizedQuery.includes("option 1") ||
      normalizedQuery.includes("option 2") ||
      normalizedQuery.includes("option 3")
    ) {
      setIsThinking(true);
      setTimeout(() => {
        setIsThinking(false);
        const reply: Message = {
          id: `rileys-step2-${Date.now()}`,
          sender: "rileys",
          text: `[Track Locked 🔒] Calendar vectors updated.\n\nHere is your quick-reference deployment manifest for Cisco IOS SSHv2 configuration:\n\n![Cisco Catalyst CLI](http://googleusercontent.com/immersive_entry_chip/0)\n\n\`\`\`cisco\n! Configure hostname and domain\nCatalystSwitch(config)# hostname Riles-Switch\nRiles-Switch(config)# ip domain-name riles.edu.ph\n\n! Generate secure cryptographic RSA key pair\nCatalystSwitch(config)# crypto key generate rsa\nThe name for the keys will be: Riles-Switch.riles.edu.ph\nChoose the size of the key modulus in the range of 360 to 4096: 2048\nHow many bits in the modulus [512]: 2048\n% Generating 2048 bit RSA keys, keys will be non-exportable...[OK]\n\n! Enable SSH version 2\nRiles-Switch(config)# ip ssh version 2\nRiles-Switch(config)# ip ssh time-out 60\nRiles-Switch(config)# ip ssh authentication-retries 3\n\n! Configure secure virtual terminal lines (VTY)\nRiles-Switch(config)# line vty 0 4\nRiles-Switch(config-line)# transport input ssh\nRiles-Switch(config-line)# login local\nRiles-Switch(config-line)# exit\n\n! Save active running configuration to memory\nRiles-Switch# copy running-config startup-config\nDestination filename [startup-config]? \nBuilding configuration...\n[OK]\n\`\`\``,
        };
        setMessages((prev) => [...prev, reply]);
      }, 800);
      return;
    }

    // Default options matrix or standard thinking fallback
    if (
      normalizedQuery.includes("help me to study this") ||
      normalizedQuery.includes("help me")
    ) {
      setIsThinking(true);
      setTimeout(() => {
        setIsThinking(false);
        const studyGuideReply: Message = {
          id: `rileys-guide-${Date.now()}`,
          sender: "rileys",
          text: `I've mapped out three specialized operational study tracks tailored for this Cisco lab based on your active schedule constraints:\n\n📋 **Option 1: The Commuter Pomodoro Track (Highly Recommended)**\n• *Execution*: 25 mins reviewing SSH access rules vs Telnet commands, followed by a 5-min mental recharge window.\n• *Best For*: Your upcoming 1.5-hour LRT Transit window line pauwi. Keeps your focus locked even in transit gridlocks.\n\n⚡ **Option 2: The CEA Laboratory Deep Dive**\n• *Execution*: A single 90-minute uninterrupted hyper-focus block.\n• *Best For*: Utilizing your Mid-Day Class Gap (12:00 PM - 1:30 PM) right at the CEA building terminal rooms to run actual command mockups.\n\n🧠 **Option 3: Active Recall Command Simulation**\n• *Execution*: Blind-drafting the interface loopback configurations and checking subnet ranges manually before verifying with my local engine.\n\nReply with **Option 1**, **Option 2**, or **Option 3** to launch that specific strategy runway!`,
        };
        setMessages((prev) => [...prev, studyGuideReply]);
      }, 800);
      return;
    }

    // Fallback Mock Response for general queries
    setIsThinking(true);
    setTimeout(() => {
      setIsThinking(false);
      const systemReply: Message = {
        id: (Date.now() + 1).toString(),
        sender: "rileys",
        text: "I'm on it! I am currently evaluating your workload constraints, transit blocks, and pending tracks to calculate your optimal strategy line.",
      };
      setMessages((prev) => [...prev, systemReply]);
    }, 800);
  };


  return (
    <div className="fixed inset-0 pl-64 w-[calc(100vw-16rem)] h-screen max-h-screen min-h-screen overflow-hidden bg-[#FDFBF7] flex flex-col">
      {/* Top Header Bar */}
      <div className="w-full flex items-center justify-between flex-shrink-0 bg-white border-b border-gray-200 px-8 py-4 z-20">
        <div className="flex items-center space-x-3">
          <span className="text-2xl">🚂</span>
          <div>
            <h1 className="text-xl font-bold text-[#7B1113] tracking-wide">
              Rileys — Your Autonomous Academic Dispatcher
            </h1>
            <p className="text-xs text-gray-500">System State: Online / Track Active</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 bg-green-50 px-3 py-1 rounded-full border border-green-200">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-semibold text-green-700">Operational</span>
        </div>
      </div>

      {/* Main Conversation Stream Viewport */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden w-full p-6 space-y-4 max-h-[calc(100vh-160px)] max-w-4xl mx-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start space-x-3 ${
              msg.sender === "user" ? "flex-row-reverse space-x-reverse" : "flex-row"
            }`}
          >
            {/* Avatar Bubble */}
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shadow-sm flex-shrink-0 ${
                msg.sender === "user"
                  ? "bg-[#7B1113] text-white"
                  : "bg-amber-100 text-[#7B1113] border border-amber-300"
              }`}
            >
              {msg.sender === "user" ? "ME" : "🤖"}
            </div>

            {/* Content Text Bubble */}
            <div
              className={`max-w-xl p-4 rounded-2xl shadow-sm border text-sm leading-relaxed ${
                msg.sender === "user"
                  ? "bg-[#7B1113] text-white border-[#7B1113] rounded-tr-none"
                  : "bg-white text-gray-800 border-gray-100 rounded-tl-none"
              }`}
            >
              {renderMessageText(msg.text, msg.sender)}
            </div>
          </div>
        ))}
        {isThinking && (
          <div className="flex items-start space-x-3 flex-row">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shadow-sm bg-amber-100 text-[#7B1113] border border-amber-300 flex-shrink-0">
              🤖
            </div>
            <div className="max-w-xl p-4 rounded-2xl shadow-sm border text-sm leading-relaxed bg-white text-gray-800 border-gray-100 rounded-tl-none flex flex-col space-y-2">
              <div className="flex items-center space-x-2 text-xs font-semibold text-[#7B1113] tracking-wide">
                <span className="w-2 h-2 rounded-full bg-[#7B1113] animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-2 h-2 rounded-full bg-[#7B1113] animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-2 h-2 rounded-full bg-[#7B1113] animate-bounce" style={{ animationDelay: '300ms' }}></span>
                <span className="ml-1">Rileys is evaluating tracks...</span>
              </div>
              <p className="text-gray-400 text-xs italic">Partitioning terminal runway workload vectors...</p>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Bottom Fixed Chat Input Deck */}
      <div className="w-full flex-shrink-0 bg-white border-t border-gray-200 p-4 z-20">
        {activeTask === "PS" && messages.length <= 2 && (
          <div className="max-w-4xl mx-auto mb-3 flex flex-wrap gap-2 animate-pulse">
            <button
              type="button"
              onClick={() => {
                setInput("Let's deploy an operational breakdown for the Probability Distribution & Hypothesis Testing Data Sheet");
              }}
              className="text-xs px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-[#7B1113] border border-amber-200 rounded-full font-medium transition-all shadow-sm flex items-center space-x-1"
            >
              <span>🚂</span>
              <span>Deploy PS Operational Breakdown</span>
            </button>
          </div>
        )}
        {activeTask === "OOP" && messages.length <= 2 && (
          <div className="max-w-4xl mx-auto mb-3 flex flex-wrap gap-2 animate-pulse">
            <button
              type="button"
              onClick={() => {
                setInput("Study Now: Java Polymorphism & ATM Simulator Project");
              }}
              className="text-xs px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-[#7B1113] border border-amber-200 rounded-full font-medium transition-all shadow-sm flex items-center space-x-1"
            >
              <span>🚂</span>
              <span>Study OOP ATM Project</span>
            </button>
          </div>
        )}
        <form onSubmit={handleSendMessage} className="max-w-4xl mx-auto flex items-center space-x-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Rileys to adjust your study tracks..."
            className="flex-1 px-5 py-3 border border-gray-300 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-[#7B1113] focus:border-transparent text-sm"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-[#7B1113] hover:bg-[#620d0f] text-white text-sm font-medium rounded-xl shadow-md transition-all ease-in-out duration-150"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}