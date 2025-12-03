export function getRandomColor() {
  const code = () => Math.floor(Math.random() * 256); 
  const color = `rgb(${code()},${code()},${code()})`; 
  return color;
}