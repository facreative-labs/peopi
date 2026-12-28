export type Replay = { person: number; step: number; playing: boolean };
export type Action =
  | { type: "start"; person: number }
  | { type: "seek"; step: number }
  | { type: "toggle" }
  | { type: "tick" };

export const initial: Replay = { person: 0, step: 0, playing: false };

export function replay(state: Replay, action: Action): Replay {
  const end = 3;
  switch (action.type) {
    case "start":
      return { person: action.person, step: 0, playing: true };
    case "seek":
      return { ...state, step: Math.max(0, Math.min(end, action.step)), playing: false };
    case "toggle":
      return { ...state, step: state.step === end ? 0 : state.step, playing: !state.playing };
    case "tick":
      if (!state.playing) return state;
      return { ...state, step: state.step + 1, playing: state.step + 1 < end };
  }
}
