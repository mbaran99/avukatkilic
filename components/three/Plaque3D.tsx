"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, ContactShadows, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import businessData from "@/data/business-data.json";

const { isletme, hizmetler } = businessData;

function useSignTexture() {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 1400;
    canvas.height = 820;
    const ctx = canvas.getContext("2d")!;

    // brushed metal zemin
    const grad = ctx.createLinearGradient(0, 0, 1400, 820);
    grad.addColorStop(0, "#2A2F36");
    grad.addColorStop(0.5, "#3A414B");
    grad.addColorStop(1, "#23272D");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1400, 820);

    // ince fırça dokusu
    ctx.globalAlpha = 0.06;
    ctx.strokeStyle = "#F4F1E9";
    for (let y = 20; y < 820; y += 6) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1400, y + 4);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // çerçeve çizgisi
    ctx.strokeStyle = "#8C6A46";
    ctx.lineWidth = 4;
    ctx.strokeRect(36, 36, 1400 - 72, 820 - 72);
    ctx.strokeStyle = "rgba(244,241,233,0.25)";
    ctx.lineWidth = 1;
    ctx.strokeRect(52, 52, 1400 - 104, 820 - 104);

    // T.C. adalet motifi (basit terazi ikonu)
    ctx.strokeStyle = "#C9C2B2";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(700, 110);
    ctx.lineTo(700, 190);
    ctx.moveTo(620, 130);
    ctx.lineTo(780, 130);
    ctx.moveTo(620, 130);
    ctx.lineTo(590, 175);
    ctx.moveTo(620, 130);
    ctx.lineTo(650, 175);
    ctx.moveTo(780, 130);
    ctx.lineTo(750, 175);
    ctx.moveTo(780, 130);
    ctx.lineTo(810, 175);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(620, 178, 10, 0, Math.PI, false);
    ctx.arc(780, 178, 10, 0, Math.PI, false);
    ctx.stroke();

    // isim
    ctx.textAlign = "center";
    ctx.fillStyle = "#F4F1E9";
    ctx.font = "600 76px Georgia, 'Times New Roman', serif";
    ctx.fillText("AV. ERHAN KILIÇ", 700, 400);

    // ayraç
    ctx.strokeStyle = "#8C6A46";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(500, 450);
    ctx.lineTo(900, 450);
    ctx.stroke();

    // hizmet alanları
    ctx.fillStyle = "#C9C2B2";
    ctx.font = "400 34px Georgia, 'Times New Roman', serif";
    const baslik = hizmetler.map((h) => h.baslik.replace(" Hukuku", "")).join("   ·   ");
    wrapCenteredText(ctx, baslik, 700, 520, 1180, 44);

    ctx.font = "400 26px 'Courier New', monospace";
    ctx.fillStyle = "rgba(201,194,178,0.7)";
    ctx.fillText("ŞANLIURFA  ·  HALİLİYE", 700, 680);

    const texture = new THREE.CanvasTexture(canvas);
    texture.anisotropy = 8;
    texture.needsUpdate = true;
    return texture;
  }, []);
}

function wrapCenteredText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  y: number,
  maxWidth: number,
  lineHeight: number
) {
  const words = text.split("   ·   ");
  let line = "";
  const lines: string[] = [];
  words.forEach((word, i) => {
    const test = line ? `${line}   ·   ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
    if (i === words.length - 1) lines.push(line);
  });
  const startY = y - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((l, i) => ctx.fillText(l, cx, startY + i * lineHeight));
}

function Screw({ x, y }: { x: number; y: number }) {
  return (
    <mesh position={[x, y, 0.09]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.05, 0.05, 0.04, 20]} />
      <meshStandardMaterial color="#C9C2B2" metalness={0.85} roughness={0.35} />
    </mesh>
  );
}

function Sign() {
  const group = useRef<THREE.Group>(null);
  const texture = useSignTexture();

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.25) * 0.35;
    }
  });

  const w = 3.4;
  const h = 2.0;

  return (
    <group ref={group}>
      {/* koyu granit arka gövde */}
      <RoundedBox args={[w + 0.08, h + 0.08, 0.14]} radius={0.05} smoothness={4} position={[0, 0, -0.05]}>
        <meshStandardMaterial color="#1B222B" metalness={0.3} roughness={0.7} />
      </RoundedBox>

      {/* dokulu ön yüz */}
      <mesh position={[0, 0, 0.03]}>
        <planeGeometry args={[w, h]} />
        <meshStandardMaterial map={texture} metalness={0.55} roughness={0.4} />
      </mesh>

      {/* köşe vidaları */}
      <Screw x={-w / 2 + 0.16} y={h / 2 - 0.14} />
      <Screw x={w / 2 - 0.16} y={h / 2 - 0.14} />
      <Screw x={-w / 2 + 0.16} y={-h / 2 + 0.14} />
      <Screw x={w / 2 - 0.16} y={-h / 2 + 0.14} />
    </group>
  );
}

export default function Plaque3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4.4], fov: 34 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.55} />
      <spotLight position={[3, 4, 4]} intensity={140} angle={0.45} penumbra={0.6} color="#F4F1E9" />
      <pointLight position={[-3, -1, -2]} intensity={22} color="#8C6A46" />
      <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.4}>
        <Sign />
      </Float>
      <ContactShadows position={[0, -1.15, 0]} opacity={0.5} scale={6} blur={2.6} far={2} color="#000000" />
      <Environment preset="city" />
    </Canvas>
  );
}
