import { keymap } from "@codemirror/view";
import type { StateCommand } from "@codemirror/state";
const run1: StateCommand = ({ state, dispatch }) => {
  console.log("Using Mod-K");
  return true;
};
const run2: StateCommand = ({ state, dispatch }) => {
  console.log("Using Mod-alt-K");
  return true;
};
export function getExtensions() {
  return [
    keymap.of([
      {
        key: "Mod-k",
        run: run1,
      },
      {
        key: "Mod-Alt-k",
        run: run2,
      },
    ]),
  ];
}
