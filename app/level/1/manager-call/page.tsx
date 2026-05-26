"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, Phone, Mic, Keyboard, Lightbulb, Shield, Send, RefreshCw } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import CharacterAvatar from "@/components/CharacterAvatar";
import RPUpdateCard from "@/components/RPUpdateCard";
import CTAButton from "@/components/CTAButton";
import WaveformVisualizer from "@/components/three/WaveformVisualizer";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

type CallStateType = "incoming" | "recording" | "typing" | "evaluating" | "passed" | "failed";

export default function ManagerCallPage() {
  const router = useRouter();
  const playerName = useGame((state) => state.playerName);
  const weaponChoice = useGame((state) => state.weaponChoice);
  const currentRP = useGame((state) => state.currentRP);
  const addRP = useGame((state) => state.addRP);
  const deductRP = useGame((state) => state.deductRP);

  const [callState, setCallState] = useState<CallStateType>("incoming");
  const [textAnswer, setTextAnswer] = useState("");
  const [lastRPUpdate, setLastRPUpdate] = useState<{ from: number; to: number } | null>(null);

  const startVoiceRecording = () => {
    setCallState("recording");
  };

  const startTextTyping = () => {
    setCallState("typing");
  };

  const stopRecordingAndSubmit = async () => {
    // Generate a realistic mock transcript based on weapon
    const weaponName = weaponChoice === "cursor" ? "Cursor IDE" : "Bolt.new app builder";
    const voiceTranscript = `I used the AI capabilities in ${weaponName} to prompt a custom green button for ZOING. I fed it clean padding instructions and made sure it matched our brand guidelines.`;
    await submitAnswer(voiceTranscript);
  };

  const submitTextAnswer = async () => {
    if (!textAnswer.trim()) return;
    await submitAnswer(textAnswer);
  };

  const submitAnswer = async (answer: string) => {
    setCallState("evaluating");
    
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 2200));

    // Determine pass/fail based on length (must be at least 15 chars to pass)
    const isAnswerLongEnough = answer.trim().length >= 15;

    try {
      const response = await fetch("/api/evaluate-answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answer,
          character: "nidhi",
          context: `Student just built a ZOING button using ${weaponChoice || "AI tools"}`,
        }),
      });

      const data = await response.json();

      if (data.success && isAnswerLongEnough) {
        const fromVal = currentRP;
        const toVal = currentRP + 75;
        addRP(75, "Manager call passed");
        setLastRPUpdate({ from: fromVal, to: toVal });
        setCallState("passed");
      } else {
        const fromVal = currentRP;
        const toVal = Math.max(0, currentRP - 50);
        deductRP(50, "Manager call failed");
        setLastRPUpdate({ from: fromVal, to: toVal });
        setCallState("failed");
      }
    } catch {
      // Fallback
      const fromVal = currentRP;
      const toVal = Math.max(0, currentRP - 50);
      deductRP(50, "Manager call failed");
      setLastRPUpdate({ from: fromVal, to: toVal });
      setCallState("failed");
    }
  };

  const handleRetryCall = () => {
    setCallState("incoming");
    setTextAnswer("");
    setLastRPUpdate(null);
  };

  const handleDevSkip = () => {
    const fromVal = currentRP;
    const toVal = currentRP + 75;
    addRP(75, "DEV: Manager call auto-passed");
    setLastRPUpdate({ from: fromVal, to: toVal });
    setCallState("passed");
  };

  const handleContinue = () => {
    screenTransition(() => {
      router.push("/level/1/complete");
    });
  };

  const slideUp = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.5, ease: "easeOut" as const },
  });

  return (
    <div className="relative min-h-screen bg-zred-bg text-zdark overflow-x-hidden font-body pb-32">
      {/* Header */}
      <GameHeader showRP={true} />

      {/* Progress */}
      <MissionProgress label="CHECK-IN CALL" current={1} total={7} />

      {/* Approved Recap Card */}
      <div className="px-4 pt-4 select-none">
        <div className="bg-[#F0FFF4] border border-zgreen rounded-[14px] p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-10 h-10 text-zgreen shrink-0 fill-[#E8F8EE]" />
            <div className="flex flex-col">
              <span className="font-body font-bold text-[14px] text-zgreen leading-none">
                Screenshot approved!
              </span>
              <span className="text-[13px] text-zgray font-medium mt-1 leading-none">
                Nice work! The tool is alive.
              </span>
            </div>
          </div>
          <span className="font-display font-black text-[20px] text-zgreen leading-none shrink-0">
            +50 RP
          </span>
        </div>
      </div>

      {/* MANAGER CALL CARD */}
      <motion.div
        {...slideUp(0.1)}
        className="mx-4 mt-3 bg-white border border-zborder rounded-[16px] overflow-hidden shadow-sm"
      >
        {/* Header bar */}
        <div className="bg-white border-b border-zborder px-4 py-3.5 flex items-center gap-3 select-none">
          <div className="w-9 h-9 bg-[#FFF8CC] text-[#BA7517] rounded-full flex items-center justify-center shrink-0">
            <Phone className="w-4 h-4 fill-[#BA7517]" />
          </div>
          <span className="font-body font-bold text-[14px] text-zdark uppercase tracking-wider flex-1">
            MANAGER CALL
          </span>
          <span className="bg-[#FFFBEE] text-[#D4900A] border border-[#FFE8C0] text-[11px] font-bold rounded-full px-3 py-1.5 uppercase tracking-wider leading-none">
            Incoming Call
          </span>
        </div>

        {/* Message area */}
        <div className="px-4 py-5 select-none">
          <div className="flex gap-3 items-center">
            <CharacterAvatar character="nidhi" size={52} />
            <div className="flex flex-col">
              <span className="font-body font-bold text-[15px] text-zdark leading-none">
                Ms. Nidhi Sharma
              </span>
              <span className="font-body text-[12px] text-zgray mt-1 leading-none font-medium">
                9:55 AM &bull; Head of Product
              </span>
            </div>
          </div>
          
          <p className="font-body text-[15px] leading-[1.8] text-zdark mt-4 font-medium pl-1 pr-2">
            &ldquo;Hey {playerName || "Agent"}, quick check &mdash; walk me through what you just did. How did you build that button?&rdquo;
          </p>
        </div>

        {/* Response Action Zone */}
        <div className="px-4 pb-5 border-t border-zborder pt-4">
          <AnimatePresence mode="wait">
            {/* INCOMING MODE: Response buttons */}
            {callState === "incoming" && (
              <motion.div
                key="incoming-actions"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <div className="select-none">
                  <h4 className="font-bold text-[15px] text-zdark leading-none">
                    How will you respond?
                  </h4>
                  <p className="text-[13px] text-zgray font-medium mt-1 leading-none">
                    You can speak or type your answer.
                  </p>
                </div>

                <div className="flex gap-3 mt-3">
                  {/* Answer by Voice */}
                  <button
                    onClick={startVoiceRecording}
                    className="flex-1 bg-zred text-white h-14 rounded-[12px] flex items-center justify-center gap-3 hover:bg-[#E02500] active:scale-95 transition-all focus:outline-none shadow-sm cursor-pointer"
                  >
                    <Mic className="w-5 h-5 shrink-0" />
                    <div className="flex flex-col items-start select-none">
                      <span className="font-bold text-[14px] leading-tight text-white">Answer by Voice</span>
                      <span className="text-[11px] opacity-80 leading-none mt-0.5">Tap to speak</span>
                    </div>
                  </button>

                  {/* Answer by Text */}
                  <button
                    onClick={startTextTyping}
                    className="flex-1 bg-white border-[1.5px] border-zdark text-zdark h-14 rounded-[12px] flex items-center justify-center gap-3 hover:bg-zred-light active:scale-95 transition-all focus:outline-none shadow-sm cursor-pointer"
                  >
                    <Keyboard className="w-5 h-5 shrink-0" />
                    <div className="flex flex-col items-start select-none">
                      <span className="font-bold text-[14px] leading-tight text-zdark">Answer by Text</span>
                      <span className="text-[11px] text-zgray leading-none mt-0.5">Type your answer</span>
                    </div>
                  </button>
                </div>

                <div className="text-[12px] text-zmuted text-center leading-none mt-3 select-none font-semibold">
                  🔒 Your answer will be shared only with Ms. Nidhi.
                </div>

                {process.env.NODE_ENV === "development" && (
                  <div className="mt-3 border border-dashed border-yellow-400 bg-yellow-50 rounded-[12px] px-4 py-3 flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="font-mono text-[11px] font-bold text-yellow-700 uppercase tracking-wider">
                        🛠 DEV MODE
                      </span>
                      <span className="font-body text-[12px] text-yellow-600 mt-0.5">
                        Skip manager call
                      </span>
                    </div>
                    <button
                      onClick={handleDevSkip}
                      className="bg-yellow-400 text-yellow-900 rounded-[8px] px-4 py-2 text-[12px] font-bold hover:bg-yellow-500 transition-all active:scale-95 focus:outline-none"
                    >
                      Auto-pass →
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {/* RECORDING MODE */}
            {callState === "recording" && (
              <motion.div
                key="recording-actions"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center py-2 space-y-4"
              >
                <div className="w-full border border-zborder bg-[#FAF9FF] rounded-[12px] p-4 shadow-inner flex flex-col justify-center">
                  <WaveformVisualizer isLive={true} height={52} />
                  
                  <div className="flex items-center justify-center gap-2 mt-4 select-none">
                    <span className="w-2 h-2 bg-zred rounded-full animate-ping" />
                    <span className="text-[12px] text-zred font-bold uppercase tracking-wider leading-none">
                      Recording Live...
                    </span>
                  </div>
                </div>

                <div className="w-full">
                  <CTAButton
                    label="Stop & Submit Voice Answer"
                    onClick={stopRecordingAndSubmit}
                  />
                </div>
              </motion.div>
            )}

            {/* TYPING MODE */}
            {callState === "typing" && (
              <motion.div
                key="typing-actions"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex flex-col space-y-3"
              >
                <textarea
                  value={textAnswer}
                  onChange={(e) => setTextAnswer(e.target.value)}
                  placeholder="Explain how you built the ZOING button..."
                  className="min-h-[120px] border border-zborder rounded-[12px] p-4 font-body text-[15px] w-full focus:outline-none focus:border-zpurple text-zdark font-medium shadow-inner placeholder-zmuted"
                />

                <div className="flex gap-2">
                  <button
                    onClick={handleRetryCall}
                    className="px-4 border border-zdark text-zdark font-bold text-[14px] rounded-[14px] hover:bg-zred-light transition-all active:scale-95 focus:outline-none"
                  >
                    Cancel
                  </button>
                  <div className="flex-1">
                    <CTAButton
                      disabled={!textAnswer.trim()}
                      label="Send Answer"
                      icon={<Send className="w-4 h-4 text-white" />}
                      onClick={submitTextAnswer}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {/* EVALUATING MODE */}
            {callState === "evaluating" && (
              <motion.div
                key="evaluating-actions"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center py-4 space-y-3 select-none"
              >
                <RefreshCw className="w-8 h-8 text-zpurple animate-spin" />
                <span className="font-body font-bold text-[14px] text-zdark">
                  AI Evaluation
                </span>
                <span className="text-[13px] text-zgray font-semibold">
                  Ms. Nidhi is reading your answer...
                </span>
              </motion.div>
            )}

            {/* PASSED MODE */}
            {callState === "passed" && (
              <motion.div
                key="passed-actions"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#F0FFF4] border border-zgreen rounded-[14px] p-4 flex flex-col items-start gap-1 select-none"
              >
                <div className="flex items-center gap-3 w-full">
                  <CheckCircle className="w-10 h-10 text-zgreen shrink-0 fill-[#E8F8EE]" />
                  <div className="flex-col flex-1">
                    <span className="font-body font-bold text-[16px] text-zgreen leading-none">
                      Great answer!
                    </span>
                    <span className="block text-[13px] text-zgray font-medium mt-1.5 leading-snug">
                      Nice. That&apos;s exactly the mindset. Keep going.
                    </span>
                  </div>
                  <span className="font-display font-black text-[22px] text-zgreen leading-none shrink-0 pr-1">
                    +75 RP
                  </span>
                </div>

                <div className="w-full border-t border-zgreen/20 pt-3 flex justify-between items-center mt-3">
                  <div className="flex items-center gap-1.5 text-zgreen">
                    <Shield className="w-4 h-4 fill-zgreen/10" />
                    <span className="font-body font-bold text-[12px] tracking-wider uppercase leading-none mt-0.5">
                      LEVEL 1 COMPLETE
                    </span>
                  </div>
                  <span className="font-display font-black text-[18px] text-zgreen leading-none">
                    Total RP: {currentRP}
                  </span>
                </div>
              </motion.div>
            )}

            {/* FAILED MODE */}
            {callState === "failed" && (
              <motion.div
                key="failed-actions"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#FFF8F5] border border-[#FFD0C8] rounded-[14px] p-4 flex flex-col items-start gap-1 select-none"
              >
                <div className="flex items-center gap-3 w-full">
                  <XCircle className="w-10 h-10 text-zred shrink-0 fill-[#FFF0EE]" />
                  <div className="flex-col flex-1">
                    <span className="font-body font-bold text-[16px] text-zred leading-none">
                      Hmm, I think you need to revisit this.
                    </span>
                    <span className="block text-[13px] text-zgray font-medium mt-1.5 leading-snug">
                      I want you to understand what happened, not just copy-paste.
                    </span>
                  </div>
                  <span className="font-display font-black text-[22px] text-zred leading-none shrink-0 pr-1">
                    -50 RP
                  </span>
                </div>

                <div className="w-full border-t border-[#FFD0C8] pt-3 flex justify-between items-center mt-3">
                  <span className="text-[13px] text-zgray font-semibold">
                    Explain in more detail (at least 15 letters).
                  </span>
                  <button
                    onClick={handleRetryCall}
                    className="flex items-center gap-1 px-3 py-1.5 border border-zdark text-zdark font-bold text-[12px] rounded-full hover:bg-zred-light transition-all active:scale-95 focus:outline-none"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Retry Call</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* RP Updates Log */}
      {lastRPUpdate && (
        <div className="mt-4 select-none">
          <RPUpdateCard from={lastRPUpdate.from} to={lastRPUpdate.to} label="STANDUP FEEDBACK" />
        </div>
      )}

      {/* TIPS CARD */}
      {callState !== "passed" && (
        <motion.div
          {...slideUp(0.2)}
          className="mx-4 mt-3 bg-[#EEF3FF] border border-[#D0DDFF] rounded-[14px] p-4 select-none shadow-sm"
        >
          <div className="flex gap-2 items-center">
            <Lightbulb className="w-5 h-5 text-zblue shrink-0" />
            <span className="font-body font-bold text-[11px] text-zblue tracking-wider uppercase leading-none">
              TIPS
            </span>
          </div>
          <ul className="mt-2.5 space-y-1.5 pl-1.5 font-body text-[13px] text-zgray font-medium list-none">
            <li className="flex items-start gap-1">
              <span>&bull;</span>
              <span>Explain your thought process.</span>
            </li>
            <li className="flex items-start gap-1">
              <span>&bull;</span>
              <span>Mention the tool and the prompt you used.</span>
            </li>
            <li className="flex items-start gap-1">
              <span>&bull;</span>
              <span>Keep it clear and concise.</span>
            </li>
          </ul>
        </motion.div>
      )}

      {/* STICKY BOTTOM BAR */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[430px] mx-auto bg-white border-t border-zborder p-4 z-30 shadow-[0_-4px_16px_rgba(0,0,0,0.03)]">
        <AnimatePresence mode="wait">
          {callState === "passed" ? (
            <motion.div
              key="continue-cta"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <CTAButton
                label="Continue to Level 1 Complete"
                onClick={handleContinue}
              />
            </motion.div>
          ) : callState === "failed" ? (
            <motion.div
              key="retry-cta"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <CTAButton
                label="Retry Answer"
                onClick={handleRetryCall}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
