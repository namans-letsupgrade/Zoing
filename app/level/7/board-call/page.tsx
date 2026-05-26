"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, Mic, Keyboard, Shield, Send, RefreshCw, Star } from "lucide-react";
import GameHeader from "@/components/GameHeader";
import MissionProgress from "@/components/MissionProgress";
import CharacterAvatar from "@/components/CharacterAvatar";
import CTAButton from "@/components/CTAButton";
import WaveformVisualizer from "@/components/three/WaveformVisualizer";
import { useGame } from "@/lib/store";
import { screenTransition } from "@/lib/animations";

type CallStateType = "incoming" | "recording" | "typing" | "evaluating" | "passed" | "failed";

export default function BoardCallPage() {
  const router = useRouter();
  const currentRP = useGame((state) => state.currentRP);
  const [callState, setCallState] = useState<CallStateType>("incoming");
  const [textAnswer, setTextAnswer] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const startVoiceRecording = () => {
    setCallState("recording");
  };

  const startTextTyping = () => {
    setCallState("typing");
  };

  const stopRecordingAndSubmit = async () => {
    const voiceTranscript = `We built a robust waitlist system integrated with Supabase database pipelines and a real-time interactive tracker with micro-interactions, proving Zoing is ready to launch.`;
    await submitAnswer(voiceTranscript);
  };

  const submitTextAnswer = async () => {
    if (!textAnswer.trim()) return;
    await submitAnswer(textAnswer);
  };

  const submitAnswer = async (answer: string) => {
    if (answer.trim().length < 15) {
      setErrorMsg("Your pitch is too short! Keep it professional and detail your work (at least 15 characters).");
      setCallState("failed");
      return;
    }

    setCallState("evaluating");
    
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 2500));

    try {
      const response = await fetch("/api/evaluate-answer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          answer,
          character: "panel",
          context: "Student delivering final executive pitch to the board",
        }),
      });

      const data = await response.json();

      if (data.success) {
        setCallState("passed");
      } else {
        setCallState("failed");
      }
    } catch {
      // Fallback pass if API fails but answer is long enough
      setCallState("passed");
    }
  };

  const handleEndingRedirect = () => {
    screenTransition(() => {
      if (currentRP >= 800) {
        router.push("/ending/ppo");
      } else if (currentRP >= 600) {
        router.push("/ending/extended");
      } else {
        router.push("/ending/rejected");
      }
    });
  };

  const handleRetryCall = () => {
    setCallState("incoming");
    setTextAnswer("");
    setErrorMsg("");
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
      <MissionProgress label="BOARD HUDDLE" current={7} total={7} />

      {/* Title */}
      <div className="px-4 pt-4 flex flex-col select-none">
        <span className="font-body font-bold text-[16px] text-zpurple leading-none uppercase tracking-wider">
          Final Evaluation
        </span>
        <h1 className="font-display font-black text-[32px] text-zdark leading-none mt-2 uppercase">
          Board Review Call 💼
        </h1>
      </div>

      {/* Three Panelists Video Grid */}
      <div className="mx-4 mt-4 grid grid-cols-3 gap-2 select-none">
        {/* Deepinder Card */}
        <div className="bg-[#1A1A1A] rounded-[16px] border border-zred/40 p-3 flex flex-col items-center justify-center text-center relative aspect-[3/4] shadow-md">
          <div className="absolute top-2 left-2 bg-zred text-white text-[8px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider font-mono">
            CEO
          </div>
          <CharacterAvatar character="deepinder" size={56} />
          <span className="text-[11px] text-white font-bold mt-2 truncate max-w-full">
            Deepinder Goyal
          </span>
          <span className="text-[9px] text-[#888888] font-bold uppercase mt-0.5 tracking-wider">
            Listening
          </span>
        </div>

        {/* Nidhi Card */}
        <div className="bg-[#1A1A1A] rounded-[16px] border border-[#5B4FCF]/40 p-3 flex flex-col items-center justify-center text-center relative aspect-[3/4] shadow-md">
          <div className="absolute top-2 left-2 bg-zpurple text-white text-[8px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider font-mono">
            PRODUCT
          </div>
          <CharacterAvatar character="nidhi" size={56} />
          <span className="text-[11px] text-white font-bold mt-2 truncate max-w-full">
            Nidhi Sharma
          </span>
          <span className="text-[9px] text-[#888888] font-bold uppercase mt-0.5 tracking-wider">
            Listening
          </span>
        </div>

        {/* Sanjeev Card */}
        <div className="bg-[#1A1A1A] rounded-[16px] border border-zblue/40 p-3 flex flex-col items-center justify-center text-center relative aspect-[3/4] shadow-md">
          <div className="absolute top-2 left-2 bg-zblue text-white text-[8px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider font-mono">
            GROWTH
          </div>
          <CharacterAvatar character="sanjeev" size={56} />
          <span className="text-[11px] text-white font-bold mt-2 truncate max-w-full">
            Sanjeev Malhotra
          </span>
          <span className="text-[9px] text-[#888888] font-bold uppercase mt-0.5 tracking-wider">
            Listening
          </span>
        </div>
      </div>

      {/* BOARD HUDDLE DIALOG */}
      <motion.div
        {...slideUp(0.1)}
        className="mx-4 mt-3 bg-white border border-zborder rounded-[16px] overflow-hidden shadow-sm"
      >
        <div className="bg-white border-b border-zborder px-4 py-3 flex items-center gap-3 select-none">
          <div className="w-8 h-8 bg-[#FFFBEE] border border-[#FFE8C0] text-[#D4900A] rounded-full flex items-center justify-center shrink-0">
            <Star className="w-4 h-4 fill-[#D4900A]" />
          </div>
          <span className="font-body font-bold text-[13px] text-zdark uppercase tracking-wider flex-1">
            EXECUTIVE REVIEW PANEL
          </span>
          <span className="bg-[#E8F8EE] text-zgreen border border-[#D0FFDF] text-[10px] font-bold rounded-full px-2.5 py-1 uppercase tracking-wider leading-none">
            Active Session
          </span>
        </div>

        {/* Message area */}
        <div className="px-4 py-5 select-none">
          <p className="font-body text-[14.5px] leading-[1.8] text-zdark font-medium pl-1 pr-2">
            &ldquo;We have reviewed your waitlist configuration, deployment, copywriting, and interactive demo. Give us your final pitch: <strong className="text-zred">What did you build, why should we take Zoing live, and what would you do differently with a full team?</strong>&rdquo;
          </p>
        </div>

        {/* Response Action Zone */}
        <div className="px-4 pb-5 border-t border-zborder pt-4">
          <AnimatePresence mode="wait">
            {/* INCOMING MODE */}
            {callState === "incoming" && (
              <motion.div
                key="incoming-actions"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <div className="select-none">
                  <h4 className="font-bold text-[14.5px] text-zdark leading-none">
                    Deliver your final pitch:
                  </h4>
                  <p className="text-[12.5px] text-zgray font-medium mt-1 leading-none">
                    Summarize your week-long engineering achievements.
                  </p>
                </div>

                <div className="flex gap-3 mt-3">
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

                  <button
                    onClick={startTextTyping}
                    className="flex-1 bg-white border-[1.5px] border-zdark text-zdark h-14 rounded-[12px] flex items-center justify-center gap-3 hover:bg-zred-light active:scale-95 transition-all focus:outline-none shadow-sm cursor-pointer"
                  >
                    <Keyboard className="w-5 h-5 shrink-0" />
                    <div className="flex flex-col items-start select-none">
                      <span className="font-bold text-[14px] leading-tight text-zdark">Answer by Text</span>
                      <span className="text-[11px] text-zgray leading-none mt-0.5">Type your pitch</span>
                    </div>
                  </button>
                </div>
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
                      Recording Pitch Live...
                    </span>
                  </div>
                </div>

                <div className="w-full">
                  <CTAButton
                    label="Stop & Submit Pitch"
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
                  placeholder="Type your final executive huddle pitch here..."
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
                      label="Submit Pitch"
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
                  Evaluating Huddle Pitch
                </span>
                <span className="text-[13px] text-zgray font-semibold">
                  The Board of Directors is discussing your score...
                </span>
              </motion.div>
            )}

            {/* PASSED MODE */}
            {callState === "passed" && (
              <motion.div
                key="passed-actions"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-[#F0FFF4] border border-zgreen rounded-[14px] p-4 flex flex-col items-start gap-1 select-none animate-fadeIn"
              >
                <div className="flex items-center gap-3 w-full">
                  <CheckCircle className="w-10 h-10 text-zgreen shrink-0 fill-[#E8F8EE]" />
                  <div className="flex-col flex-1">
                    <span className="font-body font-bold text-[16px] text-zgreen leading-none">
                      Pitch Evaluated!
                    </span>
                    <span className="block text-[13.5px] text-zgray font-medium mt-1.5 leading-snug">
                      Your presentation huddle is complete. The board has computed your final rating.
                    </span>
                  </div>
                </div>

                <div className="w-full border-t border-zgreen/20 pt-3 flex justify-between items-center mt-3">
                  <div className="flex items-center gap-1.5 text-zgreen">
                    <Shield className="w-4 h-4 fill-zgreen/10" />
                    <span className="font-body font-bold text-[12px] tracking-wider uppercase leading-none mt-0.5">
                      FINAL BOARD SCORE
                    </span>
                  </div>
                  <span className="font-display font-black text-[22px] text-zgreen leading-none">
                    RP: {currentRP}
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
                      Pitch Rejected!
                    </span>
                    <span className="block text-[13px] text-zgray font-medium mt-1.5 leading-snug">
                      {errorMsg || "The panel found your answer too short to evaluate. Explain what you built in detail."}
                    </span>
                  </div>
                </div>

                <div className="w-full border-t border-[#FFD0C8] pt-3 flex justify-between items-center mt-3">
                  <span className="text-[12px] text-zgray font-semibold">
                    Explain in more detail (at least 15 letters).
                  </span>
                  <button
                    onClick={handleRetryCall}
                    className="flex items-center gap-1 px-3 py-1.5 border border-zdark text-zdark font-bold text-[12px] rounded-full hover:bg-zred-light active:scale-95 transition-all focus:outline-none"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Retry Pitch</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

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
                label="See Board Decision & Outcomes"
                onClick={handleEndingRedirect}
              />
            </motion.div>
          ) : callState === "failed" ? (
            <motion.div
              key="retry-cta"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <CTAButton
                label="Retry Pitch"
                onClick={handleRetryCall}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
