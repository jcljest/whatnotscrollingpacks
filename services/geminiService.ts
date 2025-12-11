const hooks = [
  "Fresh pull straight from the box!",
  "Perfect for a chase-card hunt.",
  "Low print run, high excitement.",
  "Loaded with foils and mythics.",
  "Sealed and spicy—only the bold rip this one.",
  "Stacked with hits; someone is due for a monster pull.",
];

/**
 * Lightweight local generator to avoid external APIs.
 * Returns a short hype line using the selected pack name.
 */
export const generateSalesPitch = async (_file: File | undefined, packName: string): Promise<string> => {
  const hook = hooks[Math.floor(Math.random() * hooks.length)];
  return `${hook} This ${packName} is ready to rip—let's see what hits we pull!`;
};
