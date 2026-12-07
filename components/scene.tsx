'use client';

import { Canvas, useThree } from '@react-three/fiber';
import { Component, useEffect, useMemo, type CSSProperties, type ReactNode } from 'react';
import { CatmullRomCurve3, Vector3 } from 'three';
import { content } from '../app/content';
import { AdPanel, ChatPanel, CrmPanel, Notice, Report, SitePanel } from './panels';

type Pose = [x: number, y: number, depth: number, yaw: number, scale: number, opacity: number];

const poses: Pose[][] = [
  [[19, 23, 12, 4, .94, 1], [70, 18, -140, -16, .7, .22], [15, 23, -100, 8, .69, .16], [14, 21, 0, 0, .66, 1]],
  [[58, 53, 38, -7, 1, 1], [25, 55, -130, 13, .92, .57], [29, 48, -180, 14, .72, .24], [37, 22, 0, 0, .49, 1]],
  [[78, 70, -160, -15, .76, 0], [60, 49, 60, -5, 1.07, 1], [22, 47, -38, 12, .87, .55], [63, 22, 0, 0, .58, 1]],
  [[82, 65, -170, -12, .75, 0], [84, 70, -135, -10, .72, 0], [59, 44, 88, -5, 1.13, 1], [87, 22, 0, 0, .58, 1]],
  [[88, 83, 40, 4, .91, 0], [88, 83, 40, 4, .91, 0], [68, 78, 40, 4, .91, 1], [90, 43, -30, -4, .64, 0]],
  [[54, 77, -160, 0, .75, 0], [54, 77, -160, 0, .75, 0], [54, 77, -160, 0, .75, 0], [53, 72, 20, 0, 1, 1]],
];

const panels = [AdPanel, SitePanel, ChatPanel, CrmPanel, Notice, Report];
const points = [[25, 23], [43, 70], [68, 61], [75, 33], [78, 76], [66, 73]];
const overview = [[14, 37], [37, 37], [63, 37], [87, 37], [87, 49], [68, 57]];

function blend(from: number, to: number, t: number) {
  return from + (to - from) * t;
}

function layerStyle(frames: Pose[], progress: number): CSSProperties {
  const index = Math.min(2, Math.floor(progress));
  const t = progress - index;
  const [x, y, depth, yaw, scale, opacity] = frames[index].map((value, dimension) => blend(value, frames[index + 1][dimension], t));
  return {
    left: `${x}%`, top: `${y}%`, opacity,
    transform: `translate(-50%, -50%) translateZ(${depth}px) rotateY(${yaw}deg) rotateX(${yaw * .42}deg) scale(${scale})`,
  };
}

function SignalPath({ progress, onReady, onFailure }: SceneProps) {
  const { viewport, gl } = useThree();
  useEffect(() => {
    const canvas = gl.domElement;
    const lost = () => onFailure();
    canvas.addEventListener('webglcontextlost', lost);
    onReady();
    return () => canvas.removeEventListener('webglcontextlost', lost);
  }, [gl, onReady, onFailure]);

  const t = Math.max(0, progress - 2);
  const curve = useMemo(() => new CatmullRomCurve3(points.map(([x, y], i) => new Vector3(
    (blend(x, overview[i][0], t) / 100 - .5) * viewport.width,
    (.5 - blend(y, overview[i][1], t) / 100) * viewport.height,
    0,
  ))), [t, viewport.width, viewport.height]);

  const waypoints = [.006, .2, .4, .6, .8, 1];
  const timing = [0, .28, 1, 2, 2.37, 3];
  const segment = timing.findIndex((value, i) => i > 0 && progress <= value) - 1;
  const end = blend(waypoints[segment], waypoints[segment + 1], (progress - timing[segment]) / (timing[segment + 1] - timing[segment]));
  const position = curve.getPoint(end);
  const trail = useMemo(() => new CatmullRomCurve3(Array.from({ length: 31 }, (_, i) => curve.getPoint(end * i / 30))), [curve, end]);
  const click = Math.max(0, 1 - Math.abs(progress - .28) / .12);


  return <>
    <mesh><tubeGeometry args={[trail, 56, 1.15, 6, false]} /><meshBasicMaterial color="#2145ff" transparent opacity={.42} /></mesh>
    <mesh position={position}><sphereGeometry args={[5, 16, 16]} /><meshBasicMaterial color="#2047ff" /></mesh>
    <mesh position={position} scale={1 + click * 1.1}><sphereGeometry args={[11, 16, 16]} /><meshBasicMaterial color="#2047ff" transparent opacity={.15} depthWrite={false} /></mesh>
  </>;
}

type SceneProps = { progress: number; onReady: () => void; onFailure: () => void };

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFailure(); }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function Scene(props: SceneProps) {
  const active = Math.round(props.progress);
  const phase = props.progress % 1;
  const index = Math.floor(props.progress);
  const transition = Math.max(0, Math.min(1, (phase - .29) / .42));
  const poseProgress = index + transition * transition * (3 - 2 * transition);
  const assembly = Math.max(0, 1 - props.progress * 5);
  const conversation = Math.max(0, Math.min(1, (props.progress - .55) / .43));
  const noticeEntrance = Math.max(0, Math.min(1, (props.progress - 1.59) / .32));
  const noticeProgress = index === 1 ? 2 - (1 - noticeEntrance) ** 3 : poseProgress;
  const visible = [[0, 1], [2], [3, 4], [5]][active];

  return <div className="scene-visual" style={{ "--assembly": assembly, "--conversation": conversation } as CSSProperties}>
    <div className="visual-top" aria-hidden="true"><span><i /> {content.demo.stageLabel}</span><span>0{active + 1} — 04</span></div>
    <div className="scene-layers">
      {panels.map((Panel, index) => <div key={index} className={`scene-layer layer-${index}`} style={layerStyle(poses[index], Panel === Notice ? noticeProgress : poseProgress)} aria-hidden={!visible.includes(index)}><Panel /></div>)}
    </div>
    <div className="scene-canvas" aria-hidden="true">
      <SceneBoundary onFailure={props.onFailure}>
        <Canvas orthographic camera={{ position: [0, 0, 100], zoom: 1 }} dpr={[1, 1.5]} frameloop="demand">
          <SignalPath {...props} />
        </Canvas>
      </SceneBoundary>
    </div>
  </div>;
}
