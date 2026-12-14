import * as THREE from "three";
import { anatomyVariant } from "../engine/morphology";
import type { Genome, SharedFamily } from "../engine/genome";
import { spatialLineage } from "../engine/lineages";

type Response = "withdraw" | "contract" | "strike" | "fold" | "flare" | "scatter" | "coil" | "spin" | "seal";

const responses: Record<SharedFamily, readonly Response[]> = {
  Radiolaria: ["seal", "withdraw", "spin"],
  Tentacularia: ["contract", "withdraw", "strike"],
  Amorphia: ["fold", "withdraw", "flare"],
  Mycelia: ["withdraw", "flare", "contract"],
  Colonialia: ["contract", "scatter", "withdraw"],
  Anomalia: ["coil", "withdraw", "strike"],
  Carapacea: ["seal", "withdraw", "strike"],
  Siphonophora: ["contract", "withdraw", "flare"],
  Helicozoa: ["coil", "withdraw", "seal"],
  Echinida: ["strike", "flare", "withdraw"],
  Vermis: ["withdraw", "contract", "fold"],
  Cephalid: ["strike", "withdraw", "flare"],
};

type Pose = { position: THREE.Vector3; rotation: THREE.Euler; scale: THREE.Vector3 };

/**
 * A small state machine for the public encounter. It moves anatomical roles,
 * never the complete specimen: appendages recoil, tissues seal, organs flare.
 */
export class CreatureBehaviour {
  private readonly rest = new Map<THREE.Object3D, Pose>();
  private readonly direction = new THREE.Vector3();
  private response: Response = "withdraw";
  private responseSignal = 0;
  private responseVelocity = 0;
  private contact = 0;
  private performed = 0;
  private untilNextMovement = 0.9;
  private readonly limbs: THREE.Mesh[] = [];
  private readonly ray = new THREE.Raycaster();
  private activeLimb?: THREE.Mesh;
  private bendOrigin = 0;
  private bendAge = 0;

  get reacting() { return this.responseSignal > 0.01 || Math.abs(this.responseVelocity) > 0.01; }

  constructor(private readonly organism: THREE.Group, private readonly genome: Genome) {
    organism.traverse((object) => {
      if (object instanceof THREE.Mesh && typeof object.userData.bend === "function") this.limbs.push(object);
      this.rest.set(object, {
        position: object.position.clone(),
        rotation: object.rotation.clone(),
        scale: object.scale.clone(),
      });
    });
  }

  disturb(point: THREE.Vector2, camera?: THREE.Camera) {
    if (camera && this.limbs.length) {
      this.organism.updateWorldMatrix(true, true);
      this.ray.setFromCamera(point, camera);
      const hit = this.ray.intersectObjects(this.limbs, false)[0];
      if (!(hit?.object instanceof THREE.Mesh)) return;
      this.bendLimb(hit.object, hit.uv?.x ?? 0, 10.5);
      return;
    }
    this.startResponse(this.contact++, point.x, -point.y * 0.4, 8.5);
  }

  private bendLimb(limb: THREE.Mesh, origin: number, velocity: number) {
    this.activeLimb?.userData.bend(0, 0, 0);
    this.activeLimb = limb;
    this.bendOrigin = origin;
    this.bendAge = 0;
    this.responseSignal = 0;
    this.responseVelocity = velocity;
  }

  private startResponse(index: number, x: number, y: number, velocity: number) {
    const limb = this.limbs[index % this.limbs.length];
    if (limb) {
      this.bendLimb(limb, 0.4, velocity);
      return;
    }
    const lineage = spatialLineage(this.genome.family);
    const variants = responses[this.genome.family as SharedFamily] ?? ["withdraw"];
    this.response = lineage?.[2] ?? variants[(index + anatomyVariant(this.genome)) % variants.length]!;
    // A local mass-spring impulse: quick protective onset, damped return, no looping wobble.
    this.responseSignal = 0;
    this.responseVelocity = velocity;
    this.direction.set(x, y, 0);
    if (this.direction.lengthSq() < 0.02) this.direction.set(1, 0, 0);
    this.direction.normalize();
  }

  update(dt: number, canPerform = false) {
    if (canPerform && !this.reacting) {
      this.untilNextMovement -= dt;
      if (this.untilNextMovement <= 0) {
        this.startResponse(this.performed, this.performed % 2 ? -1 : 1, 0.15, 5);
        this.performed++;
        this.untilNextMovement = 1.65;
      }
    }
    const stiffness = 20;
    const damping = 7.8;
    this.responseVelocity += (-stiffness * this.responseSignal - damping * this.responseVelocity) * dt;
    this.responseSignal = Math.max(0, this.responseSignal + this.responseVelocity * dt);
    if (this.responseSignal === 0 && this.responseVelocity < 0) this.responseVelocity = 0;
    const strength = Math.min(1, this.responseSignal);
    if (this.limbs.length) {
      if (this.activeLimb) {
        this.bendAge += dt;
        this.activeLimb.userData.bend(strength, this.bendOrigin, this.bendAge);
        if (!this.reacting) {
          this.activeLimb.userData.bend(0, 0, 0);
          this.activeLimb = undefined;
        }
      }
      return;
    }
    this.applyRest();
    if (!strength) return;

    const tissue = this.role(0);
    const frame = this.role(1);
    const organs = this.role(2);
    const appendages = this.role(3) ?? frame;
    if (this.response === "withdraw") {
      // Retreat happens in the exposed distal anatomy, while the body stays anchored.
      if (appendages) {
        appendages.position.copy(this.direction).multiplyScalar(-0.28 * strength);
        appendages.scale.set(1 - 0.34 * strength, 1 - 0.18 * strength, 1 - 0.34 * strength);
      }
      frame?.rotation.set(0, 0, this.direction.x * 0.12 * strength);
    } else if (this.response === "contract" || this.response === "fold" || this.response === "seal") {
      const narrow = this.response === "fold" ? 0.18 : 0.12;
      tissue?.scale.set(1 - (narrow + 0.1) * strength, 1 - 0.31 * strength, 1 - (narrow + 0.1) * strength);
      if (appendages) appendages.scale.multiplyScalar(1 - 0.42 * strength);
      if (this.response === "seal" && spatialLineage(this.genome.family) && tissue && frame) frame.scale.copy(tissue.scale);
      if (this.response === "fold") tissue?.rotation.set(0, 0, this.direction.x * 0.28 * strength);
    } else if (this.response === "strike" || this.response === "flare") {
      if (appendages) appendages.scale.set(1 + 0.65 * strength, 1 + 0.4 * strength, 1 + 0.65 * strength);
      if (appendages) appendages.position.copy(this.direction).multiplyScalar(this.response === "strike" ? 0.19 * strength : -0.1 * strength);
      organs?.scale.set(1 + 0.12 * strength, 1 + 0.12 * strength, 1 + 0.12 * strength);
    } else if (this.response === "scatter") {
      organs?.scale.set(1 + 0.22 * strength, 1 + 0.08 * strength, 1 + 0.22 * strength);
      appendages?.scale.set(1 + 0.3 * strength, 1, 1 + 0.3 * strength);
    } else if (this.response === "coil") {
      frame?.rotation.set(0, this.direction.x * 0.62 * strength, 0);
      tissue?.scale.set(1 - 0.11 * strength, 1 + 0.06 * strength, 1 - 0.11 * strength);
    } else if (this.response === "spin") {
      frame?.rotation.set(0, 0, this.direction.x * Math.PI * 0.55 * strength);
    }
  }

  private applyRest() {
    for (const [object, pose] of this.rest) {
      object.position.copy(pose.position);
      object.rotation.copy(pose.rotation);
      object.scale.copy(pose.scale);
    }
  }

  private role(role: number) {
    return this.organism.children.find((child) => child.userData.anatomicalRole === role);
  }
}
