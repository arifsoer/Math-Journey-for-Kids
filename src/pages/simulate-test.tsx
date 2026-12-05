import { useEffect, useRef, useState, type FC } from "react";
import Matter from "matter-js";

const SimulateTest: FC = () => {
  const sceneRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const beamRef = useRef<Matter.Body | null>(null);
  const leftPanRef = useRef<Matter.Body | null>(null);
  const rightPanRef = useRef<Matter.Body | null>(null);
  const headLampRef = useRef<Matter.Body | null>(null);

  const [leftWeight, setLeftWeight] = useState(2);
  const [rightWeight, setRightWeight] = useState(2);

  const width = 1100;
  const height = 420;

  useEffect(() => {
    const container = sceneRef.current;
    if (!container) {
      return;
    }

    const { Engine, Render, Runner, Bodies, Composite, Constraint } = Matter;
    const engine = Engine.create();

    const render = Render.create({
      element: container,
      engine,
      options: {
        width,
        height,
        wireframes: false,
        background: "#f8fafc",
      },
    });

    const pivotX = width / 2;
    const pivotY = 180;
    const beamLength = 750;

    // 1. Centerfulcrum post (visual reference)
    const stand = Bodies.rectangle(
      pivotX,
      (pivotY + height - 20) / 2,
      16,
      height - pivotY + 20,
      {
        isStatic: true,
        collisionFilter: { mask: 0 },
        render: { fillStyle: "#64748b" },
      },
    );

    const ground = Bodies.rectangle(width / 2, height - 10, width, 20, {
      isStatic: true,
      render: { fillStyle: "#334155" },
    });

    // 2. Balance beam
    const beam = Bodies.rectangle(pivotX, pivotY, beamLength, 14, {
      density: 0.002,
      frictionAir: 0.03, // slight damping so it settles naturally instead of oscillating forever
      render: { fillStyle: "#0f172a" },
    });
    engineRef.current = engine;
    beamRef.current = beam;

    // Lock beam center to pivot point
    const pivotConstraint = Constraint.create({
      pointA: { x: pivotX, y: pivotY },
      bodyB: beam,
      stiffness: 1,
      length: 0,
      render: {
        visible: false,
      },
    });

    // 3. Left and right pans
    const leftPan = Bodies.rectangle(
      pivotX - beamLength / 2,
      pivotY + 80,
      150,
      14,
      {
        density: 0.002,
        frictionAir: 0.02,
        render: { fillStyle: "#2563eb" },
      },
    );

    const rightPan = Bodies.rectangle(
      pivotX + beamLength / 2,
      pivotY + 80,
      150,
      14,
      {
        density: 0.002,
        frictionAir: 0.02,
        render: { fillStyle: "#dc2626" },
      },
    );

    leftPanRef.current = leftPan;
    rightPanRef.current = rightPan;

    // Connect left & right beam ends to pans
    const leftHanger = Constraint.create({
      bodyA: beam,
      pointA: { x: -beamLength / 2, y: 0 },
      bodyB: leftPan,
      pointB: { x: 0, y: -7 },
      stiffness: 0.9,
      length: 120,
      render: {
        visible: false,
      },
    });

    const rightHanger = Constraint.create({
      bodyA: beam,
      pointA: { x: beamLength / 2, y: 0 },
      bodyB: rightPan,
      pointB: { x: 0, y: -7 },
      stiffness: 0.9,
      length: 120,
      render: {
        visible: false,
      },
    });

    const headLamp = Bodies.circle(pivotX, pivotY - 35, 20, {
      isStatic: true,
      render: { fillStyle: "#16a34a" },
    });
    headLampRef.current = headLamp;

    Composite.add(engine.world, [
      stand,
      headLamp,
      ground,
      beam,
      leftPan,
      rightPan,
      pivotConstraint,
      leftHanger,
      rightHanger,
    ]);

    Render.run(render);
    const runner = Runner.create();
    Runner.run(runner, engine);

    return () => {
      Runner.stop(runner);
      Render.stop(render);
      Composite.clear(engine.world, false);
      Engine.clear(engine);
      render.canvas.remove();
      render.textures = {};
      engineRef.current = null;
      beamRef.current = null;
    };
  }, []);

  // Update densities live when weight controls change
  useEffect(() => {
    if (leftPanRef.current) {
      Matter.Body.setDensity(leftPanRef.current, 0.002 * leftWeight);
      Matter.Sleeping.set(leftPanRef.current, false);
      if (beamRef.current) {
        Matter.Sleeping.set(beamRef.current, false);
      }
    }
  }, [leftWeight]);

  useEffect(() => {
    if (rightPanRef.current) {
      Matter.Body.setDensity(rightPanRef.current, 0.002 * rightWeight);
      Matter.Sleeping.set(rightPanRef.current, false);
      if (beamRef.current) {
        Matter.Sleeping.set(beamRef.current, false);
      }
    }
  }, [rightWeight]);

  useEffect(() => {
    const headLamp = headLampRef.current;
    if (!headLamp) {
      return;
    }

    headLamp.render.fillStyle =
      leftWeight === rightWeight ? "#16a34a" : "#dc2626";
  }, [leftWeight, rightWeight]);

  useEffect(() => {
    const engine = engineRef.current;
    const beam = beamRef.current;
    if (!engine || !beam || leftWeight !== rightWeight) {
      return;
    }

    const restoreLevel = () => {
      Matter.Sleeping.set(beam, false);
      const restoringTorque =
        beam.inertia * (-0.00005 * beam.angle - 0.0008 * beam.angularVelocity);
      const maxTorque = beam.inertia * 0.002;
      beam.torque = Math.max(-maxTorque, Math.min(maxTorque, restoringTorque));
    };

    Matter.Events.on(engine, "beforeUpdate", restoreLevel);
    return () => {
      Matter.Events.off(engine, "beforeUpdate", restoreLevel);
    };
  }, [leftWeight, rightWeight]);

  return (
    <div className="w-full h-dvh p-2">
      <div className="w-full">
        <div
          className="border mx-auto"
          style={{ width: width + 2, height: height + 2 }}
          ref={sceneRef}
        ></div>
      </div>
    </div>
  );
};

export default SimulateTest;
