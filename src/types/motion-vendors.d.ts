declare module 'vanta/dist/vanta.fog.min' {
  type VantaFactory = (options: Record<string, unknown>) => {
    destroy?: () => void;
    resize?: () => void;
  };
  const vantaFog: VantaFactory;
  export default vantaFog;
}
