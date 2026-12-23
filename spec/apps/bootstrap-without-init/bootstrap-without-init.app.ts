export const calls: string[] = [];

export async function bootstrap() {
  calls.push("bootstrap");
}
export async function mount() {
  calls.push("mount");
}
export async function unmount() {
  calls.push("unmount");
}
