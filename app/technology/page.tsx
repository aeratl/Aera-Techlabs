"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { NeonButton } from "@/components/ui/NeonButton";
import { Cpu, Bot, Compass, Code, Terminal, CheckCircle2 } from "lucide-react";

const domains = [
  {
    id: "ai",
    number: "01",
    title: "Artificial intelligence",
    subtitle: "Neural perception & reasoning engine",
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
    title: "Robotics & mechatronics",
    subtitle: "Physical systems & bio-inspired actuation",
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
    title: "Autonomous systems",
    subtitle: "SLAM mapping & environment pathing",
    icon: Compass,
    desc: "Our autonomous pathfinding algorithms construct dense 3D voxel occupancy maps in real time, navigating unmapped physical spaces, extreme weather conditions, and GPS-denied indoor environments.",
    specs: [
      "GPS-denied 3D LiDAR SLAM",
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
    title: "Intelligent software",
    subtitle: "High-throughput distributed stack",
    icon: Code,
    desc: "Aera's software platform connects hardware edge nodes to enterprise user control interfaces with zero-trust encryption, reactive WebSockets, and event-driven microservices.",
    specs: [
      "gRPC & WebSockets low-latency streaming",
      "Zero-trust AES-256 end-to-end encryption",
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
      <div className="max-w-7xl mx-auto space-y-16 relative z-10">

        {/* Page Header */}
        <div className="space-y-4 max-w-3xl">
          <SectionLabel number="01" title="Technology architecture" />
          <h1 className="text-5xl sm:text-7xl font-black font-fraunces tracking-tight text-white leading-tight">
            Engineering deep tech.
          </h1>
          <p className="text-stone-400 font-inter text-base sm:text-lg">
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
                  ? "bg-neutral-950 border-white/30 text-white"
                  : "bg-black border-white/10 hover:border-white/20 text-stone-400"
              }`}
            >
              <span className="text-xs font-inter text-stone-600 block mb-1">{dom.number}</span>
              <span
                className={`font-inter text-sm font-bold block ${
                  activeDomain.id === dom.id ? "text-white" : "text-stone-400"
                }`}
              >
                {dom.title}
              </span>
            </button>
          ))}
        </div>

        {/* Selected Domain Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Spec Column (6 cols) */}
          <div className="lg:col-span-6 bg-neutral-950 border border-white/10 p-8 clip-corner-tl-br space-y-6">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white/5 border border-white/10 text-stone-300">
                <activeDomain.icon className="w-8 h-8" />
              </div>
              <div>
                <span className="text-xs font-inter text-stone-500 block mb-1">
                  {activeDomain.subtitle}
                </span>
                <h2 className="text-2xl font-fraunces font-bold text-white">
                  {activeDomain.title}
                </h2>
              </div>
            </div>

            <p className="text-stone-300 font-inter text-base leading-relaxed">
              {activeDomain.desc}
            </p>

            <div className="space-y-3 pt-4 border-t border-white/10">
              <span className="text-xs font-inter text-stone-500 block">
                Specifications:
              </span>
              {activeDomain.specs.map((spec) => (
                <div key={spec} className="flex items-center gap-3 text-xs font-inter text-stone-300">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                  <span>{spec}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Code Snippet Preview (6 cols) */}
          <div className="lg:col-span-6 bg-black border border-white/10 p-6 clip-corner-tl-br space-y-4">
            <div className="flex items-center pb-3 border-b border-white/10 font-inter text-xs">
              <div className="flex items-center gap-2 text-stone-500">
                <Terminal className="w-4 h-4 text-stone-400" />
                <span>{activeDomain.id}_architecture.ts</span>
              </div>
            </div>

            <pre className="p-4 bg-neutral-950 border border-white/8 font-mono text-xs text-stone-300 overflow-x-auto leading-relaxed">
              <code>{activeDomain.codeSnippet}</code>
            </pre>

            <div className="flex items-center text-[11px] font-inter text-stone-600 pt-2">
              <span>v1.0</span>
            </div>
          </div>

        </div>

        {/* Bottom CTA Banner */}
        <div className="p-8 bg-neutral-950 border border-white/10 clip-corner-tl-br flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-fraunces font-bold text-white">
              Want to integrate our technology stack?
            </h3>
            <p className="text-sm text-stone-400 font-inter">
              Our engineering team consults and co-develops custom intelligent hardware and AI software.
            </p>
          </div>

          <NeonButton href="/contact" variant="primary" size="lg">
            Initiate technical transmission →
          </NeonButton>
        </div>

      </div>
    </div>
  );
}
