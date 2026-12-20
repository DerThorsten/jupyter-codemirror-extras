import {
  JupyterFrontEnd,
  JupyterFrontEndPlugin
} from '@jupyterlab/application';
import {
  EditorExtensionRegistry,
  IEditorExtensionRegistry
} from '@jupyterlab/codemirror';
import { highlightSelectionMatches } from '@codemirror/search';
import { Extension } from '@codemirror/state';
import { indentationMarkers } from '@replit/codemirror-indentation-markers';
import { showMinimap } from '@replit/codemirror-minimap';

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
    toggle(registry, 'minimap', 'Minimap (file editor)', minimap, true);
  }
};

export default plugin;
