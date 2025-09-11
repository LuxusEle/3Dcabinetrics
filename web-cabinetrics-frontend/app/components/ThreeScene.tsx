"use client";

import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';
import { buildProject } from '../../../src/app/buildFromSpec';
import { materialLibrary } from '../../../src/materials/library';

const ThreeScene = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    mountRef.current.appendChild(renderer.domElement);

    // OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; // an animation loop is required when damping is enabled
    controls.dampingFactor = 0.25;
    controls.screenSpacePanning = false;
    controls.maxPolarAngle = Math.PI / 2;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x404040); // soft white light
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5);
    directionalLight.position.set(1, 1, 1).normalize();
    scene.add(directionalLight);

    // Sample CabinetSpec data
    const sampleCabinetSpec = {
      project: {
        name: "Sample Kitchen",
        units: "mm"
      },
      global: {
        panel_thk: 18,
        back_thk: 6,
        groove_depth: 8,
        door_gap: 3,
        edge_band_thk: 1,
        face_mat_thk: 18,
        plinth: 100,
        materials: {
          carcass: "Board_18mm_White",
          back: "HDF_6mm",
          door: "MDF_18mm_PET",
          shelf: "Board_18mm_White"
        }
      },
      boxes: [
        {
          type: "base",
          name: "Base Cabinet 1",
          origin: [0, 0, 0],
          size: { w: 600, d: 580, h: 720 },
          params: {
            typ: "door",
            shelf_count_for_doors: 1
          }
        },
        {
          type: "base",
          name: "Base Cabinet 2",
          origin: [600, 0, 0],
          size: { w: 800, d: 580, h: 720 },
          params: {
            typ: "door",
            user_drawer_count: 3,
            user_drawer_config: "equal"
          }
        }
      ]
    };

    // Convert materialLibrary to a format usable by buildProject
    const materials = Object.entries(materialLibrary).reduce((acc, [key, value]) => {
      acc[key] = value;
      return acc;
    }, {} as Record<string, THREE.Material>);

    // Build the project from the sample spec
    buildProject(scene, sampleCabinetSpec, materials);

    camera.position.z = 5;

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);
      controls.update(); // only required if controls.enableDamping is set to true
      renderer.render(scene, camera);
    };
    animate();

    // Handle window resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      controls.dispose();
      scene.clear();
    };
  }, []);

  return <div ref={mountRef} style={{ width: '100vw', height: '100vh', overflow: 'hidden' }} />;
};

export default ThreeScene;