import { useEffect, useRef } from "react";
import { Renderer, Camera, Transform, Program, Mesh, Geometry } from "ogl";
import "./Aurora.css";

const Aurora = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const renderer = new Renderer({ dpr: 2, canvas: canvasRef.current });
    const gl = renderer.gl;
    gl.clearColor(0, 0, 0, 1);

    const camera = new Camera(gl);
    camera.position.z = 1;
    const scene = new Transform();

    // ✅ Proper full-screen quad geometry (two triangles)
    const positions = new Float32Array([
      -1, -1, 0,
      3, -1, 0,
      -1, 3, 0,
    ]);
    const uvs = new Float32Array([
      0, 0,
      2, 0,
      0, 2,
    ]);
    const geometry = new Geometry(gl, {
      position: { size: 3, data: positions },
      uv: { size: 2, data: uvs },
    });

    const program = new Program(gl, {
      vertex: `
        attribute vec3 position;
        attribute vec2 uv;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragment: `
        precision highp float;
        varying vec2 vUv;
        uniform float uTime;

        void main() {
          vec2 uv = vUv;
          float r = 0.5 + 0.5 * sin(uTime + uv.x * 5.0);
          float g = 0.5 + 0.5 * sin(uTime + uv.x * 7.0);
          float b = 0.5 + 0.5 * sin(uTime + uv.x * 9.0);
          gl_FragColor = vec4(r * 0.3, g * 0.7, b, 1.0);
        }
      `,
      uniforms: {
        uTime: { value: 0 },
      },
    });

    const mesh = new Mesh(gl, { geometry, program });
    mesh.setParent(scene);

    let time = 0;
    let raf;
    const update = () => {
      raf = requestAnimationFrame(update);
      time += 0.02;
      program.uniforms.uTime.value = time;
      renderer.render({ scene, camera });
    };
    update();

    return () => {
      cancelAnimationFrame(raf);
      renderer.gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <canvas ref={canvasRef} className="aurora-canvas" />;
};

export default Aurora;
