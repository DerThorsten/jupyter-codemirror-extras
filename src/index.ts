import {
  JupyterFrontEnd,
  JupyterFrontEndPlugin
} from '@jupyterlab/application';
import {
  EditorExtensionRegistry,
  IEditorExtensionRegistry
} from '@jupyterlab/codemirror';
import { highlightSelectionMatches } from '@codemirror/search';
import { EditorSelection, Extension } from '@codemirror/state';
import { Command, keymap } from '@codemirror/view';
import { indentationMarkers } from '@replit/codemirror-indentation-markers';
import { showMinimap } from '@replit/codemirror-minimap';

/** Add a cursor on the line above / below every existing cursor. */
const addCursor =
  (forward: boolean): Command =>
  view => {
    const selection = view.state.selection;
    const ranges = [...selection.ranges];
    for (const range of selection.ranges) {
      const moved = view.moveVertically(range, forward);
      if (moved.head !== range.head) {
        ranges.push(moved);
      }
    }
    view.dispatch({
      selection: EditorSelection.create(ranges, selection.mainIndex),
      scrollIntoView: true
    });
    return true;
  };

const multiCursorKeymap = keymap.of([
  { key: 'Mod-Alt-ArrowUp', run: addCursor(false) },
  { key: 'Mod-Alt-ArrowDown', run: addCursor(true) }
]);

export const minimap: Extension = showMinimap.compute(['doc'], () => ({
  create: () => ({ dom: document.createElement('div') }),
  displayText: 'blocks',
  showOverlay: 'mouse-over'
}));

/** A boolean on/off editor option, shown in Settings -> CodeMirror. */
function toggle(
  registry: IEditorExtensionRegistry,
  name: string,
  title: string,
  extension: Extension,
  filesOnly = false
): void {
  registry.addExtension({
    name,
    default: true,
    factory: ({ inline }) =>
      filesOnly && inline
        ? null
        : EditorExtensionRegistry.createConfigurableExtension(
            (on: boolean) => (on ? extension : [])
          ),
    schema: { type: 'boolean', title }
  });
}

const plugin: JupyterFrontEndPlugin<void> = {
  id: 'jupyter-codemirror-extras:plugin',
  description: 'Extra CodeMirror features',
  autoStart: true,
  requires: [IEditorExtensionRegistry],
  activate: (app: JupyterFrontEnd, registry: IEditorExtensionRegistry) => {
    toggle(
      registry,
      'indentationMarkers',
      'Indentation guides',
      indentationMarkers()
    );
    toggle(
      registry,
      'highlightSelectionMatches',
      'Highlight selection matches',
      highlightSelectionMatches()
    );
    toggle(
      registry,
      'multiCursorKeys',
      'Add cursor above/below with Ctrl/Cmd-Alt-Up/Down',
      multiCursorKeymap
    );
    toggle(registry, 'minimap', 'Minimap (file editor)', minimap, true);
  }
};

export default plugin;
