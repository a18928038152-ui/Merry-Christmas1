import * as THREE from 'three';
import React from 'react';

export enum TreeMorphState {
  SCATTERED = 'SCATTERED',
  TREE_SHAPE = 'TREE_SHAPE'
}

export interface DualPosition {
  tree: THREE.Vector3;
  scatter: THREE.Vector3;
  scale: number;
  rotation: THREE.Euler;
  color: THREE.Color;
  speed: number; // For individual twinkling or movement variation
}

export interface TreeConfig {
  height: number;
  radius: number;
  needleCount: number;
  ornamentCount: number;
}

// Augment JSX.IntrinsicElements to include React Three Fiber elements
declare global {
  namespace JSX {
    interface IntrinsicElements {
      group: any;
      mesh: any;
      instancedMesh: any;
      primitive: any;
      coneGeometry: any;
      sphereGeometry: any;
      octahedronGeometry: any;
      dodecahedronGeometry: any;
      boxGeometry: any;
      meshStandardMaterial: any;
      meshBasicMaterial: any;
      pointLight: any;
      spotLight: any;
      ambientLight: any;
      fog: any;
      color: any;
    }
  }
  // Augment React.JSX for newer TypeScript/React versions
  namespace React {
    namespace JSX {
        interface IntrinsicElements {
            group: any;
            mesh: any;
            instancedMesh: any;
            primitive: any;
            coneGeometry: any;
            sphereGeometry: any;
            octahedronGeometry: any;
            dodecahedronGeometry: any;
            boxGeometry: any;
            meshStandardMaterial: any;
            meshBasicMaterial: any;
            pointLight: any;
            spotLight: any;
            ambientLight: any;
            fog: any;
            color: any;
        }
    }
  }
}