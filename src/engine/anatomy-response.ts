export type Contact = { x: number; y: number; strength: number };

export function contactAt(contact: Contact | undefined, x: number, y: number, radius = .43) {
  if (!contact) return 0;
  const falloff = Math.max(0, 1 - Math.hypot(contact.x - x, contact.y - y) / radius);
  return contact.strength * falloff ** 2;
}

export function contactEnvelope(age: number) {
  if (age <= 0 || age >= 1.65) return 0;
  return Math.min(1, (1 - Math.exp(-age * 22)) * (1 - age / 1.65) ** 2);
}
