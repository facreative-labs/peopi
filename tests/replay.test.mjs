import test from "node:test";
import assert from "node:assert/strict";
import { initial, replay } from "../lib/replay.ts";
import { personas, stages } from "../lib/example.ts";

test("every persona plays all screens, stops on the result, and can restart", () => {
  for (const [index, persona] of personas.entries()) {
    let state = replay(initial, { type: "start", person: index });
    assert.equal(persona.steps.length, stages.length + 1);
    for (let i = 0; i < persona.steps.length; i++) {
      assert.equal(state.step, i);
      assert.equal(state.playing, i < stages.length);
      state = replay(state, { type: "tick" });
    }
    assert.equal(state.step, stages.length);
    assert.deepEqual(replay(state, { type: "toggle" }), { person: index, step: 0, playing: true });
  }
});

test("pause ignores queued timers, seek stays in bounds, changing persona resets the session", () => {
  const playing = replay(initial, { type: "toggle" });
  const paused = replay(playing, { type: "toggle" });
  assert.deepEqual(replay(paused, { type: "tick" }), paused);
  assert.deepEqual(replay(playing, { type: "seek", step: -1 }), initial);
  const end = replay(playing, { type: "seek", step: 12 });
  assert.equal(end.step, 3);
  assert.equal(end.playing, false);
  assert.deepEqual(replay(end, { type: "start", person: 2 }), {
    person: 2,
    step: 0,
    playing: true,
  });
});
