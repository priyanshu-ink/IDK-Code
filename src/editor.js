import { EditorView, basicSetup } from "codemirror";
import { EditorState, Compartment } from "@codemirror/state";
import { keymap } from "@codemirror/view";
import {
  snippetCompletion,
  acceptCompletion,
  nextSnippetField,
  prevSnippetField
} from "@codemirror/autocomplete";
import { indentWithTab } from "@codemirror/commands";
import { html } from "@codemirror/lang-html";
import { css } from "@codemirror/lang-css";
import { javascript, javascriptLanguage } from "@codemirror/lang-javascript";
import { json } from "@codemirror/lang-json";
import { markdown } from "@codemirror/lang-markdown";
import { python } from "@codemirror/lang-python";

const langConf = new Compartment();
const wrapConf = new Compartment();

const jsSnippets = [
  snippetCompletion("function ${1:name}(${2:params}) {\n  ${3}\n}", {
    label: "function",
    detail: "function block",
    type: "keyword",
    boost: 99
  }),
  snippetCompletion("const ${1:name} = (${2}) => {\n  ${3}\n};", {
    label: "afn",
    detail: "arrow function",
    type: "snippet"
  }),
  snippetCompletion("console.log(${1});", {
    label: "clg",
    detail: "console.log",
    type: "snippet"
  }),
  snippetCompletion("if (${1:condition}) {\n  ${2}\n}", {
    label: "if",
    detail: "if block",
    type: "keyword"
  }),
  snippetCompletion("for (let ${1:i} = 0; ${1:i} < ${2:arr}.length; ${1:i}++) {\n  ${3}\n}", {
    label: "for",
    detail: "for loop",
    type: "keyword"
  }),
  snippetCompletion("try {\n  ${1}\n} catch (${2:err}) {\n  console.error(${2:err});\n}", {
    label: "try",
    detail: "try/catch",
    type: "keyword"
  })
];

const jsSnippetSource = javascriptLanguage.data.of({
  autocomplete: (ctx) => {
    const word = ctx.matchBefore(/\w+/);
    if (!word) return null;
    return { from: word.from, options: jsSnippets };
  }
});

function getLangExt(lang) {
  switch (lang) {
    case "html": return html();
    case "css": return css();
    case "javascript": return [javascript({ jsx: true, typescript: true }), jsSnippetSource];
    case "json": return json();
    case "markdown": return markdown();
    case "python": return python();
    default: return [];
  }
}

window.createIdkEditor = ({ parent, doc = "", lang = "html", wordWrap = false, onChange = () => {} }) => {
  const view = new EditorView({
    parent,
    state: EditorState.create({
      doc,
      extensions: [
        basicSetup,
        langConf.of(getLangExt(lang)),
        wrapConf.of(wordWrap ? EditorView.lineWrapping : []),
        keymap.of([
          { key: "Tab", run: acceptCompletion },
          { key: "Tab", run: nextSnippetField },
          { key: "Shift-Tab", run: prevSnippetField },
          indentWithTab
        ]),
        EditorView.updateListener.of((u) => {
          if (u.docChanged) onChange(u.state.doc.toString());
        })
      ]
    })
  });

  return {
    view,
    getValue: () => view.state.doc.toString(),
    setValue: (text) => {
      view.dispatch({
        changes: { from: 0, to: view.state.doc.length, insert: text }
      });
    },
    setLanguage: (nextLang) => {
      view.dispatch({ effects: langConf.reconfigure(getLangExt(nextLang)) });
    },
    setWordWrap: (enabled) => {
      view.dispatch({
        effects: wrapConf.reconfigure(enabled ? EditorView.lineWrapping : [])
      });
    },
    focus: () => view.focus()
  };
};
