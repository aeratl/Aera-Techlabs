"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { NeonButton } from "@/components/ui/NeonButton";
import { Cpu, Bot, Compass, Code, Terminal, Layers, CheckCircle2, Microchip, Zap } from "lucide-react";

const domains = [
  {
    id: "ai",
    number: "01",
    title: "ARTIFICIAL INTELLIGENCE",
    subtitle: "Neural Perception & Reasoning Engine",
    icon: Cpu,
    desc: "Aera builds multi-modal transformer architectures optimized for low-power edge TPU/NPU devices. Our models process vision, LiDAR point clouds, acoustic wave signals, and sensor streams with sub-millisecond latency.",
    specs: [
      "Lightweight quantized weights (INT8/FP16)",
      "Zero-latency edge dispatch on FPGA/NPU",
      "Multi-agent consensus & swarm coordination",
      "Continuous on-device spatial learning",
    ],
    codeSnippet: `// Aera Neural Core Agent Initialization
import { AeraAgent, SpatialPerception } from '@aera/neural-core';

const agent = new AeraAgent({
  mode: 'AUTONOMOUS_EDGE',
  sensors: ['LIDAR_SLAM', 'STEREO_VISION', 'ACOUSTIC_BIOMETRICS'],
  precisionTarget: 0.998,
});

await agent.engageNeuralLoop({ latencyMaxMs: 1.0 });`,
  },
  {
    id: "robotics",
    number: "02",
    title: "ROBOTICS & MECHATRONICS",
    subtitle: "Physical Systems & Bio-Inspired Actuation",
    icon: Bot,
    desc: "From soft pneumatic exoskeletons to omni-directional wind harvesting dynamics, Aera mechatronics combine custom brushless motor control, precision strain-gauge sensors, and ROS2 middleware.",
    specs: [
      "Bio-mimetic pneumatic actuator design",
      "ROS2 (Robot Operating System) micro-nodes",
      "CAN bus / EtherCAT real-time telemetry",
      "Dynamic load balancing & gait optimization",
    ],
    codeSnippet: `// ROS2 Mechatronic Actuator Telemetry
#include <rclcpp/rclcpp.hpp>
#include <aera_interfaces/msg/actuator_telemetry.hpp>

class ActuatorController : public rclcpp::Node {
  void publish_torque() {
    auto msg = aera_interfaces::msg::ActuatorTelemetry();
    msg.torque_nm = 42.8;
    msg.temp_celsius = 34.2;
    publisher_->publish(msg);
  }
};`,
  },
  {
    id: "autonomy",
    number: "03",
    title: "AUTONOMOUS SYSTEMS",
    subtitle: "SLAM Mapping & Environment Pathing",
    icon: Compass,
    desc: "Our autonomous pathfinding algorithms construct dense 3D voxel occupancy maps in real time, navigating unmapped physical spaces, extreme weather conditions, and GPS-denied indoor environments.",
    specs: [
      "GPS-Denied 3D LiDAR SLAM",
      "Dynamic obstacle velocity vectoring",
      "Multi-vehicle swarm pathing optimization",
      "Sub-centimeter spatial accuracy",
    ],
    codeSnippet: `// Spatial Occupancy Map Vectoring
const voxelGrid = new VoxelMap({ resolutionMeters: 0.02 });
const path = voxelGrid.computeOptimalVector({
  start: [37.7749, -122.4194, 12.0],
  goal: [37.7752, -122.4188, 12.0],
  avoidanceThreshold: 0.95
});`,
  },
  {
    id: "software",
    number: "04",
    title: "INTELLIGENT SOFTWARE",
    subtitle: "High-Throughput Distributed Stack",
    icon: Code,
    desc: "Aera's software platform connects hardware edge nodes to enterprise user control interfaces with zero-trust encryption, reactive WebSockets, and event-driven microservices.",
    specs: [
      "gRPC & WebSockets low-latency streaming",
      "Zero-Trust AES-256 end-to-end encryption",
      "Reactive Next.js & WebGPU visualization",
      "High-concurrency Rust/Go microservices",
    ],
    codeSnippet: `// Event-Driven Hardware Sync Stream
pub async fn stream_telemetry_feed(node_id: &str) -> Result<()> {
    let mut stream = TelemetryClient::connect("grpc://aera.core:50051").await?;
    while let Some(packet) = stream.next_packet().await {
        process_edge_event(packet)?;
    }
    Ok(())
}`,
  },
];

export default function TechnologyPage() {
  const [activeDomain, setActiveDomain] = useState(domains[0]);

  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8 bg-black">
      {/* Background HUD Grid */}
      <div className="absolute inset-0 hud-grid opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Page Header */}
        <div className="space-y-4 max-w-3xl">
          <SectionLabel number="01" title="TECHNOLOGY ARCHITECTURE" statusDot />
          <h1 className="text-5xl sm:text-7xl font-black font-mono tracking-tight text-white uppercase leading-tight">
            ENGINEERING <br />
            <span className="text-[#00f0ff] glow-cyan">DEEP TECH.</span>
          </h1>
          <p className="text-zinc-400 font-sans text-base sm:text-lg">
            Explore the core technical domains, code abstractions, and hardware frameworks that power Aera TechLabs' intelligent systems.
          </p>
        </div>

        {/* Interactive Domain Switcher Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {domains.map((dom) => (
            <button
              key={dom.id}
              onClick={() => setActiveDomain(dom)}
              className={`p-5 text-left border clip-corner-tl-br transition-all duration-300 ${
                activeDomain.id === dom.id
                  ? "bg-[#05070a] border-[#00f0ff] box-glow-cyan"
                  : "bg-black border-zinc-800 hover:border-zinc-700 text-zinc-400"
              }`}
            >
              <span className="text-xs font-mono text-zinc-600 block mb-1">{dom.number}</span>
              <span
                className={`font-mono text-sm font-bold uppercase block ${
                  activeDomain.id === dom.id ? "text-[#00f0ff]" : "text-white"
                }`}
              >
                {dom.title.split("&")[0]}
              </span>
            </button>
          ))}
        </div>

        {/* Selected Domain Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Spec Column (6 cols) */}
          <div className="lg:col-span-6 bg-[#05070a] border border-zinc-800 p-8 clip-corner-tl-br space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-[#00f0ff]/10 border border-[#00f0ff]/30 text-[#00f0ff]">
                <activeDomain.icon className="w-8 h-8" />
              </div>
              <div>
                <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest block">
                  {activeDomain.subtitle}
                </span>
                <h2 className="text-2xl font-mono font-bold text-white uppercase">
                  {activeDomain.title}
                </h2>
              </div>
            </div>

            <p className="text-zinc-300 font-sans text-base leading-relaxed">
              {activeDomain.desc}
            </p>

            <div className="space-y-3 pt-4 border-t border-zinc-900">
              <span className="text-xs font-mono text-[#00f0ff] uppercase tracking-wider block">
                TECHNICAL BENCHMARKS & ARCHITECTURE:
              </span>
              {activeDomain.specs.map((spec) => (
                <div key={spec} className="flex items-center gap-3 text-xs font-mono text-zinc-300">
                  <CheckCircle2 className="w-4 h-4 text-[#00f0ff] shrink-0" />
                  <span>{spec}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Code/Circuit Snippet Preview (6 cols) */}
          <div className="lg:col-span-6 bg-black border border-zinc-800 p-6 clip-corner-tl-br space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-900 font-mono text-xs">
              <div className="flex items-center gap-2 text-zinc-400">
                <Terminal className="w-4 h-4 text-[#00f0ff]" />
                <span>SPEC_FILE: {activeDomain.id}_architecture.ts</span>
              </div>
              <span className="text-[#00f0ff]">READ_ONLY</span>
            </div>

            <pre className="p-4 bg-zinc-950 border border-zinc-900 font-mono text-xs text-zinc-300 overflow-x-auto leading-relaxed">
              <code>{activeDomain.codeSnippet}</code>
            </pre>

            <div className="flex items-center justify-between text-[11px] font-mono text-zinc-600 pt-2">
              <span>COMPILATION: PASSED</span>
              <span>SYNAPSE LATENCY: &lt;1ms</span>
            </div>
          </div>

        </div>

        {/* Bottom CTA Banner */}
        <div className="p-8 bg-[#05070a] border border-zinc-800 clip-corner-tl-br flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-mono font-bold text-white uppercase">
              WANT TO INTEGRATE OUR TECHNOLOGY STACK?
            </h3>
            <p className="text-sm text-zinc-400 font-sans">
              Our engineering team consults and co-develops custom intelligent hardware and AI software.
            </p>
          </div>

          <NeonButton href="/contact" variant="primary" size="lg">
            INITIATE TECHNICAL TRANSMISSION →
          </NeonButton>
        </div>

      </div>
    </div>
  );
}
